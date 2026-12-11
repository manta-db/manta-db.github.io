---
title: Approvals and access policy
description: How Manta classifies agent statements, applies each connection's policy, and lets you approve, edit or reject writes.
sidebar:
  order: 3
---

Agents reach the database only through the `manta` CLI or the `manta mcp` server. Before any statement reaches the driver, Manta classifies it and applies the connection's policy. Reads run. Writes wait for you, unless you chose otherwise for that connection.

## Access policy per connection

Each connection has one of three modes. Set it in the connection form.

| Mode | Form control | Agent reads | Agent writes |
|---|---|---|---|
| Read-only | **Read-only** switch on | Run | Blocked |
| Approval required | Both switches off (default) | Run | Wait in the approval drawer |
| Auto-approve | **Auto-approve AI writes** switch on | Run | Run immediately |

The two switches are exclusive. Turning one off returns the connection to approval required.

When a connection is tagged `prod` and set to auto-approve, the form shows a warning: agents will be able to write to it without asking for approval.

Changes to the mode, environment tag and agent query timeout apply to running agent sessions on their next request.

:::note
Your own writes in the SQL editor and data grid do not go through the approval drawer; they run when you run them. A read-only connection blocks them too, and session switches such as `USE` are blocked for everyone.
:::

## How statements are classified

Manta parses each statement with a dialect for the connection's engine. SQL engines use a SQL parser; MongoDB MQL and Redis CLI commands have their own classifiers. Every statement gets one of these kinds:

| Kind | Examples | Treatment |
|---|---|---|
| read | `SELECT`, `SHOW`, `DESCRIBE`, `EXPLAIN SELECT` | Allowed through `manta query` |
| write | `INSERT`, `UPDATE`, `DELETE`, `MERGE`, `SELECT ... INTO`, `COPY`, writable CTEs | Must go through `manta mutate` |
| DDL | `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `GRANT`, `REVOKE` | Must go through `manta mutate` |
| session switch | `USE`, `SET`, `RESET`, `ATTACH` | Always blocked |
| unrecognized | Empty input, parse errors, unknown statements | Treated as not read-only |

The classifier is conservative. A batch is only a read if every statement and every nested subquery or CTE is a read. A mixed batch, a parse failure, a writable CTE or a mutating `EXPLAIN ANALYZE` is not a read. On ClickHouse, `INTO OUTFILE` counts as a write because it writes to the local filesystem.

Session switches are blocked because each agent run uses a pooled connection, so session state would not persist.

## What the agent does

```bash
manta mutate "DELETE FROM sessions WHERE expires_at < now()" \
  --reason "clear expired sessions before the migration" \
  --preview "SELECT count(*) FROM sessions WHERE expires_at < now()"
```

- `--reason` is required and shown on the card.
- `--preview` is an optional read query. Manta runs it when the request arrives and shows up to 50 rows on the card.

The agent then waits for your decision. If it gives up waiting, it can resume with `manta wait <approval-id>`. See [Agent CLI](../../reference/agent-cli/).

## Reviewing a write

Each request appears as a **Write approval** card. When the requesting agent's pane is visible, the card docks under it. Otherwise it sits in the approval drawer on the right of the workspace. Open the drawer with **Open Approvals** in the command palette, **Approvals** in the **+** menu, or the keyboard shortcut listed in [Keyboard shortcuts](../../reference/shortcuts/).

A card shows:

- the statement kind (write, DDL, unrecognized statement),
- the agent and its connection and database,
- the statement, highlighted and selectable,
- the agent's reason,
- the preview query and its rows, if the agent sent one,
- whether the agent is still waiting, and the time left before the request expires.

Actions:

| Button | Effect |
|---|---|
| **Approve & Run** | Runs the statement as submitted. |
| **Edit & Run** | Makes the statement editable. **Run edited statement** runs your version instead. Manta checks the edited statement against the policy first and refuses one the policy would block. |
| **Reject** | Opens a field for an optional note to the agent, then **Reject** confirms. The agent receives `rejected by reviewer: <note>`. |

A card accepts one decision. Once you click, all its buttons are disabled.

If the Manta window is not focused when a new request arrives, Manta shows an OS notification titled `Manta: write approval needed`. The notification names the agent, connection, database and statement kind, never the SQL, reason or preview values.

## Expiry and cancellation

- A pending request expires 30 minutes after it was filed. The agent then gets exit code `4` (`approval expired`).
- Closing an agent's session cancels its pending requests.
- Deleting a connection rejects its pending requests.
- Switching a connection to read-only rejects its pending requests with the note `Connection changed to read-only`.
- Changing a connection's details (host, port, user, credentials, SSH, TLS and similar) rejects its pending requests with `Connection settings changed — please resubmit`.

## Session history

Below the cards, the drawer keeps a history of what each agent ran and how it ended: rows affected, error, rejected, expired or cancelled. Writes run under auto-approve are listed too.
