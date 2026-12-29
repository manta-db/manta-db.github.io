---
title: MCP server
description: How to run the built-in manta mcp stdio server, how it authenticates, and the tools and resources it exposes.
sidebar:
  order: 2
---

`manta mcp` is a Model Context Protocol server that speaks JSON-RPC over stdio. It forwards every call to the running Manta app over the same local IPC bridge as the [agent CLI](../agent-cli/), so the same classification and approval rules apply. It supports MCP protocol versions `2025-03-26` and `2024-11-05`.

The Manta desktop app must be running. If the bridge cannot be reached, tool calls fail with `Make sure the Manta desktop app is running and MCP Server is enabled.`

## Two scopes

The server exposes a different tool set depending on the token it runs with.

| Scope | Token comes from | What the agent sees |
|---|---|---|
| Worktree | An agent launched from a database workspace in Manta | One connection and one database. Tools take no `connection` or `database` argument. |
| Workspace | Settings → MCP, for external MCP clients | Every connection you allow on the MCP page. Tools take a `connection` argument and an optional `database`. |

When you launch Claude Code, Codex or OpenCode from Manta, Manta registers `manta mcp` with a worktree token for that session. Other agents get the path of a ready MCP config in `MANTA_MCP_CONFIG`. See [Agents](../../guides/agents/). The rest of this section covers external clients.

## Enable it for external clients

1. Open Settings → MCP, or choose **MCP Server…** in the command palette, or click **MCP** in the sidebar.
2. Turn on **Enable local MCP bridge**. Manta generates a token and shows the bridge endpoint.
3. Under **Clients**, pick your client and click **Copy config**.
4. Paste the snippet where the client expects it.
5. Under **Allowed connections**, switch off any connection the external clients must not see.

Manta has config snippets for these clients:

| Client | Where the snippet goes |
|---|---|
| Claude Desktop | `claude_desktop_config.json` |
| Cursor | `~/.cursor/mcp.json` or `.cursor/mcp.json` |
| Claude Code | A `claude mcp add` command to run in a terminal |
| Codex | `~/.codex/config.toml` |
| Antigravity | An `agy mcp add` command to run in a terminal |
| Windsurf | `~/.codeium/windsurf/mcp_config.json` |
| VS Code | `.vscode/mcp.json` (GitHub Copilot / VS Code) |
| Gemini CLI | `~/.gemini/settings.json` |
| OpenCode | `opencode.json` |
| Zed | Zed `settings.json` |

A JSON snippet looks like this (the path is where `manta` is installed on your machine):

```json
{
  "mcpServers": {
    "manta": {
      "command": "/path/to/manta",
      "args": ["mcp"],
      "env": {
        "MANTA_TOKEN": "<token>"
      }
    }
  }
}
```

The token is always passed as an environment variable, never as a command-line argument.

:::caution
The workspace token gives an MCP client access to every allowed connection. Keep the config file private. The token is stored in a file named `mcp_token` in Manta's data directory with owner-only permissions on Linux and macOS. Click **Regenerate token** to revoke the old token; clients using it stop working until you paste the new config.
:::

## Running it by hand

```bash
manta mcp [--socket <path>] [--token <token>]
```

| Option | Default |
|---|---|
| `--socket <path>` | `MANTA_SOCKET`, then Manta's default endpoint (below). |
| `--token <token>` | `MANTA_TOKEN`. Required. |

Default endpoint when neither `--socket` nor `MANTA_SOCKET` is set:

| OS | Path |
|---|---|
| Linux | `$XDG_RUNTIME_DIR/manta/bridge.sock`, else `~/.local/share/manta/run/bridge.sock` (or under `$XDG_DATA_HOME`) |
| macOS | `$XDG_RUNTIME_DIR/manta/bridge.sock` if set, else `~/Library/Application Support/manta/run/bridge.sock` |
| Windows | A Named Pipe derived from `%APPDATA%\manta\run\bridge.sock` |

`MANTA_WAIT_SECS` sets the default wait for `mutate` and `wait_approval`. The MCP server defaults to 30 seconds and caps waits at 60 seconds.

## Tools in the workspace scope

| Tool | Arguments | What it does |
|---|---|---|
| `list_connections` | none | Lists allowed connections: id, name, engine, env tag, access mode, default database. Never returns secrets. |
| `list_databases` | `connection` | Lists databases on a connection. |
| `get_schema` | `connection`, `database`?, `object`? | Tables, views, columns, primary keys, indexes and foreign keys, plus functions, procedures, triggers, sequences, events and macros. Pass one as `object` to get its DDL. |
| `query` | `connection`, `sql`, `database`?, `limit`?, `open_tab`? | Runs a read-only query. Default limit 1000. `open_tab` also opens the result in Manta. |
| `mutate` | `connection`, `statement`, `reason`, `database`?, `preview`?, `wait_secs`? | Submits a write or DDL statement through the connection's policy and the approval drawer. |
| `wait_approval` | `approval_id`, `wait_secs`? | Keeps waiting on a pending or executing approval. |
| `open_object` | `connection`, `object`, `database`? | Opens a table or view tab in Manta. |

`connection` is a connection id or a unique connection name. `database` can be left out when the connection has a default database or the engine has one (for example `main` for SQLite and DuckDB, `postgres` for PostgreSQL).

## Tools in the worktree scope

| Tool | Arguments |
|---|---|
| `status` | none. Returns connection name, engine, database, environment tag and access mode. |
| `get_schema` | `object`? |
| `query` | `sql`, `limit`?, `open_tab`? |
| `mutate` | `statement`, `reason`, `preview`?, `wait_secs`? |
| `wait_approval` | `approval_id`, `wait_secs`? |
| `open_object` | `object` |

Under protocol `2025-03-26`, tools carry `readOnlyHint` and `destructiveHint` annotations. `mutate` is marked destructive.

## Query languages

- SQL engines: SQL. Reads are `SELECT`, `WITH`, `EXPLAIN`, `SHOW`, and `SUMMARIZE` on DuckDB.
- MongoDB: MQL in the form `db.<collection>.<op>(...)`. Reads include `find`, `aggregate`, `countDocuments` and `distinct`; writes include `insertOne`, `updateOne` and `deleteOne`.
- Redis, Valkey, KeyDB, Dragonfly: Redis CLI commands. Reads include `GET`, `SCAN` and `HGETALL`; writes include `SET`, `HSET` and `DEL`.

## Mutate results

| `status` | Meaning |
|---|---|
| `executed` | The statement ran. Includes `rows_affected` and `execution_time_ms`. |
| `pending` | Waiting in the approval drawer. Call `wait_approval` with the `approval_id`. |
| `executing` | Approved and running. Call `wait_approval` for the result. Includes the statement that runs and whether the reviewer edited it. |

Rejection, execution failure, expiry and cancellation come back as tool errors, for example `Mutation rejected by reviewer: <note>`.

## Resources

Worktree scope:

- `manta://status`: connection status and access mode.
- `manta://schema`: schema of the active database.

Workspace scope:

- `manta://connections`: allowed connections, without secrets.
- `manta://connection/{connection}/{database}/schema`: schema of any allowed connection and database. Percent-encode segments that contain `/` or spaces. Manta also lists this resource for each connection that has a default database.
