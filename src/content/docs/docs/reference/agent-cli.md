---
title: Agent CLI
description: Every command, flag, environment variable and exit code of the manta CLI that agents use to reach the database.
sidebar:
  order: 1
---

The `manta` CLI is the only way an agent reaches a database. It talks to the running Manta app over local IPC (a Unix domain socket on Linux and macOS, an owner-restricted Named Pipe on Windows) and authenticates with a token. When you launch an agent from a workspace, Manta sets this up for you. See [Agents](../../guides/agents/).

## Usage

```text
manta <command> [options]

commands:
  status
  schema [object]
  query <sql> [--limit N] [--open-tab]
  mutate <statement> --reason <why> [--preview <read query>]
  wait <approval-id>
  open <object>
  mcp [--socket <path>] [--token <token>]
```

`manta`, `manta help`, `manta -h` and `manta --help` print this usage. Running `manta` with no command prints it to stderr and exits with `1`.

Each command takes at most one positional argument. Quote the whole statement as one argument:

```bash
manta query "SELECT id, email FROM users WHERE active"
```

An unknown option (anything starting with `--` that the command does not know) is an error.

## Environment

| Variable | Meaning |
|---|---|
| `MANTA_SOCKET` | Path of the bridge endpoint. Required by every command except `mcp`. |
| `MANTA_TOKEN` | Session token. Required by every command. |
| `MANTA_WAIT_SECS` | How long `mutate` and `wait` block for a decision, in whole seconds. |

Agents launched from Manta get these variables already set. Without `MANTA_SOCKET` or `MANTA_TOKEN` the command fails with `MANTA_SOCKET is not set` or `MANTA_TOKEN is not set`.

If `MANTA_WAIT_SECS` is not set, the bridge waits 90 seconds. Values are capped at 600 seconds and raised to at least 1 second.

## Commands

### status

```bash
manta status
```

Prints the connection the session is bound to:

```text
connection: <name>
engine: <engine>
database: <database>
access_mode: <ReadOnly | ApprovalRequired | AutoApprove>
env: <Local | Staging | Prod>
```

### schema

```bash
manta schema            # every table and view with its columns
manta schema orders     # one object
```

Prints each table or view with its columns, data types, `PK` and `NOT NULL` markers. Functions, procedures, triggers, sequences, events and macros are listed under `routines:`. Pass a routine name as the object to get its DDL.

### query

```bash
manta query "SELECT * FROM orders WHERE status = 'open'" --limit 50
manta query "SELECT count(*) FROM orders" --open-tab
```

| Flag | Meaning |
|---|---|
| `--limit N` | Maximum rows to return. Default 1000. |
| `--open-tab` | Also open the result in a tab in Manta, so you can see it. |

`query` accepts read statements only. A statement that the classifier does not mark as a read is rejected with `statement is not read-only (...); use manta mutate for writes`. Output is an aligned text table followed by a footer such as `(12 rows, 4 ms)`; `truncated` is added when the limit cut the result.

The connection's agent query timeout applies (default 30 seconds, `0` means no limit). See [Connections](../../guides/connections/).

### mutate

```bash
manta mutate "UPDATE orders SET status = 'closed' WHERE id = 42" \
  --reason "close the order the customer cancelled" \
  --preview "SELECT * FROM orders WHERE id = 42"
```

| Flag | Meaning |
|---|---|
| `--reason <why>` | Required. Shown to the reviewer on the approval card. |
| `--preview <read query>` | Optional read query. Manta runs it and shows up to 50 rows next to the statement. |

What happens depends on the connection's policy:

- **Read-only**: the statement is blocked and the command exits with `1`.
- **Approval required** (default): the statement is filed in the approval drawer. The command waits for a decision up to the wait time. If the reviewer has not decided yet, it prints `still waiting for human approval; run: manta wait <id>` and exits with `3`.
- **Auto-approve**: the statement runs immediately.

`mutate` rejects read statements with `statement is read-only; use manta query for reads`.

On success it prints `executed (<n> rows affected)`.

### wait

```bash
manta wait 6f1c2d3e-...
```

Keeps waiting on an approval returned by `mutate`. It exits with the same codes as `mutate`.

### open

```bash
manta open orders
```

Opens a table or view in a tab in Manta, so you can look at the same data as the agent.

### mcp

```bash
manta mcp [--socket <path>] [--token <token>]
```

Runs the built-in MCP server over stdio. See [MCP server](../mcp/).

## Session statements are blocked

`USE`, `SET`, `RESET` and `ATTACH` are classified as session switches and rejected by both `query` and `mutate`. Each run uses a pooled connection, so session state would not persist. Open a workspace on the other database instead.

## JSON output

Every command accepts `--json`. Stdout then carries only the JSON document returned by the app. For `mutate` and `wait` with exit code `3`, the `manta wait <id>` hint goes to stderr so stdout stays valid JSON.

```bash
manta query "SELECT id FROM users" --limit 5 --json
```

## Exit codes

| Code | Meaning |
|---|---|
| `0` | OK, or the write was executed. |
| `1` | Error, blocked by policy, or the approved write failed. |
| `2` | Rejected by the reviewer. The reviewer's note, if any, is printed as `rejected by reviewer: <note>`. |
| `3` | Still pending. Run `manta wait <id>`. |
| `4` | The approval expired or was cancelled. |

Errors go to stderr prefixed with `manta:`.

## SSH host key errors

If the connection uses an SSH tunnel and the host key is unknown or has changed, the CLI adds a hint:

- Unknown key: `open Manta and trust the host key for this connection`.
- Mismatch: `the server's host key does not match the recorded one — verify it with your administrator`.

## Internal commands

`manta agent-status` and `manta claude-statusline` exist for Manta's own agent integrations (status hooks and the Claude Code status line). You do not need to call them.
