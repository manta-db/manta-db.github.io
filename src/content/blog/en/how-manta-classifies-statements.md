---
title: How Manta classifies statements before they reach the driver
description: A walkthrough of the classifier, the execution policy and the approval lifecycle that decide whether an agent's statement runs, waits or is refused.
date: 2026-12-10
---

Manta's rule is short: reads run, writes wait. An agent reaches the database only through the `manta` CLI or `manta mcp`, and every statement it sends passes through one function, `check_execution`, before a driver sees it. This post follows a statement down that path.

## Five kinds of statement

The classifier in `manta-core` returns one of five kinds, each with a human-readable reason:

- `Read`: a query or metadata inspection, such as `SELECT`, `SHOW`, `DESCRIBE` or `EXPLAIN` of a read.
- `Write`: a data change, such as `INSERT`, `UPDATE`, `DELETE`, `MERGE`, `COPY`, `SELECT ... INTO` or a call to a procedure.
- `Ddl`: a schema or privilege change, such as `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `GRANT` or `REVOKE`.
- `SessionSwitch`: a change to session state, such as `USE`, `SET`, `RESET`, `ATTACH`, `PRAGMA x = y` or `LISTEN`.
- `Unknown`: empty input, a parse error, or a statement the classifier does not recognise.

The kinds are ranked, and a batch takes the highest rank found inside it, so `SELECT 1; DROP TABLE users` is `Ddl`. Input is read-only only if every statement and nested subquery is a read.

## SQL: parse, then walk the tree

For PostgreSQL, MySQL, MariaDB, SQLite, Microsoft SQL Server, ClickHouse and DuckDB, the classifier parses the input with `sqlparser` in that engine's dialect. A parse failure is `Unknown`, never `Read`.

It then walks the syntax tree with a visitor rather than looking at the first keyword. That catches writes that hide inside reads:

- A data-modifying CTE, such as `WITH d AS (DELETE FROM users RETURNING 1) SELECT * FROM d`, is a write, even when it sits inside a `UNION`.
- `EXPLAIN` takes the kind of the statement it wraps. `EXPLAIN ANALYZE UPDATE ...` actually runs the update, so it is a write; `EXPLAIN ANALYZE SELECT ...` stays a read.
- Function calls are checked against a per-engine list. On PostgreSQL, `nextval`, `setval`, `pg_terminate_backend`, `dblink*` and `lo_*` are writes, and `set_config` and advisory locks are session changes. `query_to_xml` is a write because it runs SQL text the classifier cannot see. ClickHouse table functions such as `url`, `s3` and `remote`, SQL Server's `openrowset` and `xp_*`, and SQLite's `load_extension` are treated the same way.

Some dialect cases are handled by hand: ClickHouse `INTO OUTFILE` is a write, DuckDB `SUMMARIZE <table>` is a read, and on SQLite only introspection pragmas such as `table_info` are reads.

## MongoDB and Redis

MongoDB input is shell-style MQL: `db.<collection>.<op>(...)`, `db.getCollection(...).<op>(...)` or `db.runCommand({...})`. The classifier finds the outer call and rejects anything after its closing parenthesis, so `db.a.find({}); db.b.drop()` is `Unknown`. `find`, `findOne`, the count operations and `distinct` are reads when their filters are valid JSON objects. `aggregate` is a read unless a stage uses `$out` or `$merge`. Insert, update, replace, delete, `findOneAnd*` and `bulkWrite` are writes; index and collection changes are `Ddl`. `runCommand` is a read only for a short allowlist such as `ping`, `listCollections` and `explain`.

Redis input is one CLI command line. The tokenizer respects quotes and escapes and refuses unquoted newlines, so a second command cannot ride along. Commands are looked up in explicit lists: `GET`, `HGETALL`, `SCAN` and similar are reads, `SET`, `DEL`, `EXPIRE` and `EVAL` are writes, `FLUSHALL` and `CONFIG SET` are `Ddl`, `SELECT` and `AUTH` are session changes. Subcommands matter: `CONFIG GET` is a read, `CONFIG SET` is not. Anything unlisted is `Unknown`.

## The policy decision

`check_execution` combines the classification with the entry point and the connection's policy:

- A `SessionSwitch` is refused everywhere. Each run may use a different pooled connection, so a `USE` or `SET` would not persist.
- `manta query` runs only `Read`. Anything else is refused with a pointer to `manta mutate`.
- `manta mutate` refuses a read and sends it back to `manta query`. For anything else, including `Unknown`, the connection policy decides: read-only refuses it, auto-approve runs it at once, approval required (the default) creates an approval.

The drivers add a second layer for reads. PostgreSQL and MySQL run them in a read-only transaction that is rolled back, and SQLite turns on `query_only` with an authorizer.

## What happens to a mutation

With approval required, the bridge first runs the optional `--preview` query. It goes through the same check as a `manta query` read and returns at most 50 rows. The bridge then files an approval with a UUID, the statement, its kind, the agent's `--reason` and the preview, and the card appears in the approval drawer.

The CLI waits for a decision for 90 seconds by default. `MANTA_WAIT_SECS` changes that, between 1 and 600 seconds. If the wait ends first, the CLI prints the approval id and exits 3. The agent calls `manta wait <id>`; it should not resend the mutation, which would file a duplicate.

You can approve the statement, edit it and run the edited version, or reject it with a note. Before the write runs, Manta checks it again against the connection's current policy, so an edited statement or a policy change made while the card was pending is enforced. A pending approval expires after 30 minutes. Closing the agent cancels its pending approvals.

The exit codes tell the agent what happened:

| Exit code | Meaning |
|---|---|
| `0` | executed |
| `1` | error, blocked by policy, or the write failed |
| `2` | rejected; the reviewer's note is printed |
| `3` | still pending; run `manta wait <id>` |
| `4` | expired or cancelled |

## An example

An agent cleaning up stale orders on a PostgreSQL connection might run:

```bash
manta mutate "UPDATE orders SET status = 'cancelled' WHERE status = 'pending' AND created_at < now() - interval '30 days'" \
  --reason "cancel pending orders older than 30 days, per the cleanup task" \
  --preview "SELECT id, status, created_at FROM orders WHERE status = 'pending' AND created_at < now() - interval '30 days'"
```

If nobody decides within the wait, the CLI prints:

```text
still waiting for human approval; run: manta wait <approval-id>
```

and exits 3. The agent then runs `manta wait <approval-id>`, repeating it while it exits 3. With `--json`, stdout carries only JSON and the hint moves to stderr.

The design fails closed: anything the classifier cannot prove is a read is handled as a write, and a write runs only after a person or an explicit policy allows it.
