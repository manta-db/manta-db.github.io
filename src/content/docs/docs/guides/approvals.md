---
title: Approvals and access policy
description: How Manta classifies agent statements, applies each connection's policy, and lets you approve, edit or reject writes.
sidebar:
  order: 3
---

Agents reach the database only through the `manta` CLI or the `manta mcp` server. Before any statement reaches the driver, Manta classifies it and applies the connection's policy. Reads run. Writes wait for you, unless you chose otherwise for that connection.

## Access policy per connection

Each connection has one of three modes. Set it on the **Safety** tab of the connection form.

| Mode | Form control | Agent reads | Agent writes and DDL |
|---|---|---|---|
| Read-only | **Read-only** switch on | Run | Blocked |
| Approval required | Both switches off (default) | Run | Wait for your decision |
| Auto-approve | **Auto-approve AI writes** switch on | Run | Run immediately |

The two switches are exclusive. Turning either one off returns the connection to approval required.

When a connection is tagged `prod` and set to auto-approve, the form shows a warning: `Warning: this is a prod connection. AI agents will be able to write to it without asking for approval.`

:::caution
Auto-approve runs every statement that is not a read, including statements the classifier does not recognise. Use it only on databases you can rebuild.
:::

### Agent query timeout

**Agent query timeout (seconds)** on the same tab limits how long an agent read may run. The default is 30 seconds, and `0` means no limit. The limit applies to `manta query` and to the `--preview` query of a write request. It does not apply to the write itself.

### Changes reach running agents

Changes to the mode, name, environment tag and agent query timeout apply to running agent sessions on their next request. Manta also checks the policy again just before it runs an approved statement, so a connection switched to read-only after you approve still blocks the write.

### Your own queries

Your own writes in the SQL editor and data grid do not go through approvals. They run when you run them. The policy still applies in two ways:

- A read-only connection blocks your writes too, on every engine.
- On SQL engines, session switches such as `USE` and `SET` are blocked for you as well as for agents.

## How statements are classified

Manta parses each statement in the dialect of the connection's engine. Every statement gets one of five kinds:

| Kind | Shown as | Examples | Treatment |
|---|---|---|---|
| read | `read` | `SELECT`, `SHOW`, `DESCRIBE`, `EXPLAIN SELECT` | Runs through `manta query` |
| write | `write` | `INSERT`, `UPDATE`, `DELETE`, `MERGE`, `SELECT ... INTO`, `COPY`, `CALL`, `BEGIN`/`COMMIT`, writable CTEs | Must go through `manta mutate` |
| DDL | `DDL` | `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `GRANT`, `REVOKE`, `COMMENT`, `VACUUM`, `ANALYZE` | Must go through `manta mutate` |
| session switch | `session switch` | `USE`, `SET`, `RESET`, `ATTACH`, `DETACH`, `DISCARD`, `LISTEN`, `PREPARE`, cursors | Always blocked |
| unrecognized | `unrecognized statement` | Empty input, parse errors, `LOCK`, `KILL`, procedural blocks | Treated as not read-only |

A statement sent to the wrong command is refused:

- A non-read sent to `manta query` fails with `statement is not read-only (...); use `manta mutate` for writes`.
- A read sent to `manta mutate` fails with `statement is read-only; use `manta query` for reads`.

### Batches and nested statements

A batch takes the most restrictive kind of any statement in it, in this order: read, write, DDL, unrecognized, session switch. So a batch is a read only if every statement and every nested subquery or CTE is a read, and a batch that contains `USE` is blocked as a whole.

The classifier looks inside statements:

- A data-modifying CTE makes the whole query a write, even when it is hidden in a `UNION` or an `EXISTS` subquery.
- `EXPLAIN` takes the kind of the statement it explains. `EXPLAIN ANALYZE SELECT` is a read. `EXPLAIN ANALYZE UPDATE` is a write.
- Session switches are blocked because each agent run uses a pooled connection, so session state would not persist.

### Functions with side effects

Some function calls change the kind of an otherwise read-only query:

| Engine | Counts as a write | Counts as a session switch (blocked) |
|---|---|---|
| PostgreSQL | `nextval`, `setval`, `pg_terminate_backend`, `pg_cancel_backend`, `pg_reload_conf`, `pg_rotate_logfile`, `pg_switch_wal`, `pg_promote`, `pg_notify`, `dblink*`, `lo_*`, `pg_file_*`, WAL replay, replication and backup functions, `pg_stat_reset*`, `query_to_xml*`, `cursor_to_xml*` | `set_config`, `pg_advisory_*`, `pg_try_advisory_*` |
| MySQL, MariaDB | `load_file` | `get_lock`, `release_lock`, `release_all_locks` |
| SQLite | `load_extension`, `writefile` | none |
| DuckDB | `copy*`, `write_*`, `postgres_execute`, `sqlite_execute`, `mysql_execute`, `http_*` | none |
| ClickHouse | table functions `url`, `remote`, `remoteSecure`, `jdbc`, `odbc`, `s3`, `s3Cluster`, `hdfs`, `file`, `mysql`, `postgresql`, `mongodb`, `redis`, `executable`, `executablePool` | none |
| Amazon Redshift | the PostgreSQL list, `unload`, `copy` | the PostgreSQL list |
| Doris, StarRocks | `load_file`, `export`, `outfile`, `s3`, `hdfs`, `broker_load`, `local`, `files`, `file` | `get_lock`, `release_lock`, `release_all_locks` |
| QuestDB | the PostgreSQL list, `backup`, `copy` | `set_config`, `pg_advisory_*`, `pg_try_advisory_*` |
| Trino, Presto, Athena | `kill_query`, `flush_metadata_cache`, `register_table`, `unregister_table`, `drop_extended_stats`, `unload` | none |
| Snowflake | `system$*`, `call`, `copy`, `put`, `get`, `remove`, `create_task`, `execute` | none |
| BigQuery | `external_query`, `export`, `load`, `execute`, `call`, `assert` | none |
| Databricks SQL | `copy`, `optimize`, `vacuum`, `restore`, `fsck`, `call`, `execute` | none |
| Druid | `extern` | none |
| SQL Server | `openrowset`, `opendatasource`, `openquery`, `xp_*`, `sp_oacreate`, `sp_oamethod` | none |

### Engine-specific rules

- **PostgreSQL**: `SET LOCAL`, `SET TRANSACTION` and other transaction-scoped `SET` forms count as writes, not session switches.
- **SQLite**: read-only `PRAGMA`s without `=` are reads: `table_info`, `table_xinfo`, `index_list`, `index_info`, `index_xinfo`, `foreign_key_list`, `database_list`, `collation_list`, `compile_options`, `function_list`, `module_list` and `pragma_list`. A `PRAGMA` with `=` is a session switch. Any other `PRAGMA` is unrecognized.
- **DuckDB**: `SUMMARIZE <table>` is a read.
- **ClickHouse**: `INTO OUTFILE` counts as a write because it writes to the local filesystem.

### MongoDB

MongoDB input is one MQL call: `db.<collection>.<op>(...)`, `db.getCollection("name").<op>(...)` `db.runCommand({...})`, `db.adminCommand({...})` or `db.createCollection(...)`. Arguments are JSON, or the relaxed shell form with unquoted keys and single quotes. A read can end in `.sort()`, `.skip()`, `.limit()`, `.projection()`, `.maxTimeMS()` or `.explain()`. Anything else, including several calls in one input, is unrecognized.

| Kind | Operations |
|---|---|
| read | `find`, `findOne`, `count`, `countDocuments`, `estimatedDocumentCount`, `distinct`, `aggregate` without `$out` or `$merge`, `getIndexes`, `listIndexes`, `stats`, `validate` without `repair` |
| write | `insertOne`, `insertMany`, `insert`, `updateOne`, `updateMany`, `update`, `replaceOne`, `deleteOne`, `deleteMany`, `remove`, `findOneAndUpdate`, `findOneAndReplace`, `findOneAndDelete`, `bulkWrite`, `aggregate` with `$out` or `$merge` |
| DDL | `createIndex`, `createIndexes`, `dropIndex`, `dropIndexes`, `drop`, `renameCollection`, `createCollection` |
| session switch | `use <db>` |

Filters and projections must be valid JSON objects, and an `aggregate` pipeline must be a JSON array. Otherwise the call is unrecognized.

`db.runCommand` is a read for `ping`, `hello`, `isMaster`, `serverStatus`, `dbStats`, `collStats`, `listCollections`, `listDatabases`, `buildInfo`, `explain`, `connectionStatus`, `usersInfo`, `rolesInfo`, `listIndexes` and `validate` without `repair`. `db.adminCommand` is a read for `ping`, `hello`, `isMaster`, `serverStatus`, `buildInfo`, `hostInfo`, `listDatabases`, `currentOp`, `connectionStatus`, `usersInfo` and `rolesInfo`. Every other command counts as a write.

### Redis

These rules also apply to Valkey, KeyDB and Dragonfly. Redis input is one command line. Single quotes, double quotes and backslash escapes work as in `redis-cli`. An unquoted line break or an unclosed quote makes the input unrecognized, so one input cannot carry several commands.

| Kind | Examples |
|---|---|
| read | `GET`, `MGET`, `EXISTS`, `TYPE`, `TTL`, `KEYS`, `SCAN`, `HGETALL`, `LRANGE`, `SMEMBERS`, `ZRANGE`, `XRANGE`, `XREAD`, `GEOSEARCH`, `JSON.GET`, `INFO`, `DBSIZE`, `CONFIG GET`, `SLOWLOG GET`, `CLIENT LIST`, `ACL WHOAMI`, `MEMORY USAGE` |
| write | `SET`, `DEL`, `UNLINK`, `EXPIRE`, `INCR`, `HSET`, `LPUSH`, `SADD`, `ZADD`, `XADD`, `RENAME`, `COPY`, `RESTORE`, `PUBLISH`, `EVAL`, `EVALSHA`, `FCALL` |
| DDL | `FLUSHDB`, `FLUSHALL`, `SWAPDB`, `SAVE`, `BGSAVE`, `SHUTDOWN`, `REPLICAOF`, `CLUSTER`, `MODULE`, `CONFIG SET`, `ACL SETUSER`, `FUNCTION LOAD`, `SCRIPT FLUSH`, `SLOWLOG RESET` |
| session switch | `SELECT`, `AUTH`, `HELLO`, `READONLY`, `READWRITE`, `SUBSCRIBE`, `PSUBSCRIBE`, `SSUBSCRIBE`, `MONITOR`, `QUIT`, `RESET`, `CLIENT SETNAME` and other `CLIENT` subcommands that change the connection |
| unrecognized | Any command or subcommand not in Manta's lists |

Passwords and password hashes in the replies to `CONFIG GET` and `ACL` commands are hidden, for agents and in query results.

## What the agent does

```bash
manta mutate "DELETE FROM sessions WHERE expires_at < now()" \
  --reason "clear expired sessions before the migration" \
  --preview "SELECT count(*) FROM sessions WHERE expires_at < now()"
```

- `--reason` is required and shown on the card.
- `--preview` is an optional query that shows you what the write will touch.

Through MCP, the `mutate` tool takes the same `statement`, `reason` and `preview`. See [MCP server](/docs/reference/mcp/).

### Preview query

- The preview must classify as a read. Otherwise the request fails and no card is filed.
- Manta runs it once, when the request arrives, before the card appears. It does not run it again later.
- It returns at most 50 rows and is subject to the agent query timeout.
- If the preview fails, the whole request fails and no card is filed.

### Waiting for a decision

The agent blocks while it waits. `manta mutate` waits 90 seconds by default. `MANTA_WAIT_SECS` changes this, from 1 to 600 seconds. Through MCP the default is 30 seconds and the maximum is 60.

If you have not decided when the wait ends, the agent stops waiting but the request stays open. The CLI prints `still waiting for human approval; run: manta wait <id>` and exits with `3`. You can still approve or reject the card. Manta runs an approved statement either way, and the agent gets the result the next time it runs `manta wait <approval-id>` (`wait_approval` in MCP).

### What the agent receives

| Outcome | Exit code | Message |
|---|---|---|
| Executed | `0` | `executed (<n> rows affected)` |
| Blocked by policy, or the statement failed | `1` | The error, for example `execution failed: <error>` |
| Rejected | `2` | `rejected by reviewer: <note>`, or `rejected by reviewer` without a note |
| Still pending, or approved and still running | `3` | `still waiting for human approval; run: manta wait <id>` |
| Expired | `4` | `approval expired` |
| Cancelled | `4` | `approval cancelled` |

On an auto-approve connection, `manta mutate` runs the statement and returns `0` or `1` straight away. See [Agent CLI](/docs/reference/agent-cli/) for every exit code.

## Where requests appear

### The Approvals panel

Write requests are reviewed in the **Approvals** panel on the right of the workspace. Open it with:

- the **Approvals** toggle at the right of the tab row,
- **Approvals** in the **+** menu,
- **Open Approvals** in the command palette,
- `Ctrl+Shift+A` (on macOS too). See [Keyboard shortcuts](/docs/reference/shortcuts/).

The **Approvals** toggle shows the number of requests waiting, even when the panel is closed. The panel header shows `<n> waiting`. With nothing to review, it shows `No approvals waiting`.

The panel lists pending requests from every open database, the active database first. Close it with the × button in its header (**Close Right Panel**), with `Ctrl+Shift+B`, or with `Esc` while the panel has focus.

### Other signals

- **Under the agent's pane**: when the agent that sent the request is on screen, its card is docked across the bottom of the agent's terminal, and you decide it there. With several requests from that agent, `‹ 1 / N ›` steps between them. **Collapse** shrinks the card to a one-line `Approval waiting` bar with `<n> waiting` and **Expand**. After a decision, a one-line bar shows the outcome, such as `✓ Approved & executed · 3 rows affected`. An expired request shows `Approval expired` until you click **Dismiss**. While a card is docked, the Approvals panel shows it as a row reading `Shown below agent chat`; click the row to go to the card.
- **Toast**: when a request is waiting on a tab you are not looking at, or comes from an external MCP client, a toast appears at the lower right of the workspace. It shows the agent, the statement's verb, a **PROD** pill on a production connection, the first line of the statement, and `+<n>` when more are waiting. **Review** takes you to the card, and × dismisses the toast. The toast is hidden while the Approvals panel is open.
- **Agent status**: an agent with a pending request shows **Needs you** in the sidebar and in its pane header. See [Agents](/docs/guides/agents/#agent-status).
- **Status bar**: `<n> needs you` counts agents that need you, plus external MCP clients with a pending request. Click it to open the Approvals panel. If no write is waiting, the click goes to the first agent that needs you instead.
- **Sidebar**: connections and databases that are not active show a count of their pending requests.
- **OS notification**: when a new request arrives while the Manta window is not focused, Manta shows a notification titled `Manta: write approval needed`. It names the agent, the connection and database, and the statement kind. It never contains the SQL, the reason or preview values, because notifications can show on a lock screen.

## Reviewing a write

Each request is an approval card. It shows:

| Part | Content |
|---|---|
| Header | The title, a pill with the statement's verb (such as `UPDATE` or `DROP`), a **PROD** pill on a production connection, the agent's icon and name, and `connection/database` |
| Time left | While pending, minutes and seconds until the request expires |
| Reason | The agent's `--reason` |
| Statement | The statement, highlighted, selectable and copyable. Long statements scroll. |
| Preview | `Preview: <query>` and its rows in a small grid, if the agent sent one |
| Status line | Whether the agent is still waiting and for how many more seconds, or that it has stopped waiting and will get the result when it comes back; after a decision, the outcome |

Requests from an external MCP client show the client's name as the agent.

The title shows the risk. A statement is destructive when it is DDL, or its verb is `DELETE`, `DROP` or `TRUNCATE` (on Redis, `DEL`, `UNLINK`, `FLUSHDB` or `FLUSHALL`). A connection is production when its environment tag is **Production**.

| Title | When |
|---|---|
| **Approval required** | Any other write |
| **Destructive write approval** | A destructive statement |
| **Write approval on Production** | A write on a production connection |
| **Destructive write on Production** | A destructive statement on a production connection |

A destructive or production request has a red **Approve & Run** button. On a production connection it reads **Approve & Run on PROD**.

### Actions

| Button | Effect |
|---|---|
| **Approve & Run** | Runs the statement as submitted. |
| **Edit & Run** (**Edit** on a docked card) | Makes the statement editable. **Run edited statement** runs your version instead. **Cancel** restores the original. |
| **Reject** | Opens the field `Note for the agent (optional)`. The second **Reject** confirms, and **Cancel** goes back. |

`Esc` leaves edit or reject mode without deciding.

A card accepts one decision. Once you click, all its buttons are disabled. If sending the decision fails, the card shows the error and the buttons work again. If the request was already decided elsewhere, or its agent session closed, the card says `This approval was already decided or its agent session closed`.

### Edit & Run checks

Before your edited statement is sent, Manta checks it against the connection's policy. It refuses:

- an empty statement (`The statement is empty`),
- a read (`statement is read-only; use `manta query` for reads`),
- a session switch,
- any write when the connection is now read-only.

The error appears on the card and you can keep editing. The edited statement is the one recorded in the session history.

### Rejecting

The agent receives your note as `rejected by reviewer: <note>` and exits with `2`. Without a note, it receives `rejected by reviewer`.

### After a decision

The card shows the outcome for about 3 seconds, for example the number of rows affected or the error, and then leaves the panel. The session history keeps the result. Expired cards stay in the panel, dimmed, until you close them with **Dismiss** (×).

## Expiry and cancellation

A pending request ends without your decision in these cases:

| Trigger | Result | Note the agent receives |
|---|---|---|
| 30 minutes pass after the request was filed | Expired, exit `4` | `approval expired` |
| You close the agent's tab, or the agent session ends | Cancelled, exit `4` | `approval cancelled` |
| You delete the connection | Rejected, exit `2` | `Connection deleted` |
| You switch the connection to read-only | Rejected, exit `2` | `Connection changed to read-only` |
| You change how the connection is made: host, port, user, default database, file path, SSH, tunnel command, TLS, SOCKS5 proxy, AWS IAM, credential source, credential or SSH profile, or a stored secret | Rejected, exit `2` | `Connection settings changed — please resubmit` |

If one edit both switches the connection to read-only and changes its details, only the read-only note is sent.

For external MCP clients:

- Turning off a connection for MCP rejects that client's pending requests on it with `Connection disabled for MCP`.
- Turning off the MCP server or regenerating its token cancels all of that client's pending requests.

Requests that are already approved and running are not affected by any of these.

## Session history

The **History** panel, next to **Approvals** on the right, lists what agents wrote to the active database, newest first. With no database active, it lists every database. Each entry shows the statement that ran and its outcome:

- rows affected,
- the error, for a failed statement,
- rejected, with your note if you wrote one,
- expired or cancelled.

Writes run under auto-approve are listed too. After **Edit & Run**, the entry shows your edited statement. With no entries, the panel shows `No agent activity yet`.

:::note
Compare & Sync, structure edits and grid edits are your own actions. They do not create approval cards. See [Compare and sync](/docs/guides/compare-sync/).
:::
