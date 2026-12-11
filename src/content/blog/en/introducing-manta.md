---
title: Introducing Manta, a database workspace for you and your coding agent
description: Manta puts your coding agent's terminal beside your tables, lets the agent read freely, and holds every write until you approve it.
date: 2026-12-11
---

Coding agents can do real database work: read a schema, write a migration, find the rows behind a bug report. The hard part is access. Give an agent a connection string and it can run anything, and you find out what it ran after the fact. Keep it away from the database and you end up copying query results into a chat window.

Manta is a native desktop app built around a third option: the agent works on the same database you do, in the same window, and every write it makes waits for you.

## Why a workspace and not a plugin

Most database clients either have no agent integration or add a chat panel to a client. Manta goes the other way. It launches the agent CLI you already use in a terminal tab next to your tables, and wires that terminal to the connection you have open.

That matters for two reasons. First, you see what the agent sees: `manta open orders` opens the table in a pane beside its terminal, and `manta query --open-tab` shows a result as a tab. Second, the agent stays your agent. Manta does not ship a model or a chat UI of its own; it runs Claude Code, Codex or whichever CLI you prefer, with that tool's own login and settings.

## How co-working works

When you start an agent from a workspace, Manta sets up three things.

The agent gets a `manta` CLI scoped to that connection and database. The process receives a socket path and a session token, not the database password. The CLI talks to Manta over local IPC: Unix domain sockets on Linux and macOS, owner-restricted Named Pipes on Windows.

```text
manta status
manta schema [object]
manta query <sql> [--limit N] [--open-tab]
manta mutate <statement> --reason <why> [--preview <read query>]
manta wait <approval-id>
manta open <object>
```

The agent also gets instructions tailored to the engine, so it knows to use `manta query` for reads and `manta mutate` for writes, and what each exit code means. For agents that prefer tools over shell commands, `manta mcp` serves the same operations as a stdio MCP server.

Finally, you stay in the loop. `manta query` accepts read statements only, and they run at once. `manta mutate` files the write in the approval drawer with the agent's stated reason and, if the agent passed `--preview`, the result of a read query showing the rows the write would touch. You approve it, edit it and run the edited statement, or reject it with a note the agent can read. The agent's tab shows Needs you while a decision is pending, so you do not have to watch the terminal.

## One policy per connection

Each connection has one of three policies:

- **Read-only**: `manta mutate` is refused. The agent can read and explain, nothing more.
- **Approval required**: the default. Every write and schema change waits in the approval drawer.
- **Auto-approve**: writes run without a prompt. Useful on a local scratch database, and Manta warns you when you set it on a connection marked as production.

The policy is checked again when an approved write actually runs, so if you switch a connection to read-only while an approval is pending, the write does not go through.

## Agents and engines

Manta has launchers for ten agent CLIs: Claude Code, Codex, Gemini CLI, OpenCode, Antigravity (`agy`), Cursor Agent, Aider, Goose, Devin and Pi. Anything else can be added as a Custom CLI profile in Settings.

On the database side, the code defines nine engines: PostgreSQL, MySQL, MariaDB, SQLite, Microsoft SQL Server, ClickHouse, DuckDB, MongoDB and Redis. SQL engines are classified with sqlparser, MongoDB with an MQL classifier and Redis with a CLI command classifier, so the read and write rule holds on all nine. Connections support SSH tunnels, TLS and secrets in the system keyring. A separate post walks through [how Manta classifies statements](../how-manta-classifies-statements/).

## Also a database client

Manta is also a full client: schema explorer, SQL editor with autocomplete, history and saved queries, editable data grid with foreign key navigation, a structure editor that previews its DDL, an `EXPLAIN` viewer, ER diagrams, import, export and backup.

## Native, not Electron

Manta is written in Rust on GPUI, a GPU-rendered UI framework. There is no browser engine and no HTML in the app. It runs on Linux, macOS and Windows with one design on each, and only the window chrome and shortcut conventions follow the OS.

## Open source under the AGPL

The code is licensed under the GNU Affero General Public License v3.0 or later. The Manta name and logo are covered separately by the trademark policy in the repository, so forks and modified builds need a different name and icon.

## Try it

Manta is in development toward 0.1.0, and no version has been tagged yet. The repository has a release workflow that builds installers for Linux, macOS and Windows when a version is tagged; those builds will appear on the [releases page](https://github.com/manta-db/manta/releases). Until then, build from source. On Linux, install the system libraries listed in the README first, then:

```bash
git clone https://github.com/manta-db/manta
cd manta
cargo build -p manta-app -p manta-cli
target/debug/manta-app
```

Build the app and the CLI together. Agents look for the `manta` binary next to `manta-app`, and without it the agent tab shows a warning and the agent cannot reach the database.

Then add a connection, open an agent tab and ask it about your schema. When it wants to change something, the request waits in the approval drawer.
