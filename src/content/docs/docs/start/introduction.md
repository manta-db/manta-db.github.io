---
title: Introduction
description: What Manta is, how you and your coding agent work on the same database, and how writes stay under your control.
sidebar:
  order: 1
---

Manta is a native desktop database workspace for Linux, macOS and Windows. You and your coding agent work on the same database in one window: the agent's terminal sits beside your tables, and every write it wants to make waits for you.

Manta is written in Rust with GPUI. It is GPU-rendered and does not use Electron.

## How co-working with an agent works

1. You open a database in Manta.
2. You launch the agent CLI you already use beside it: Claude Code, Codex, Gemini CLI, OpenCode, Antigravity (`agy`), Cursor Agent, Aider, Goose, Devin, Pi, or a custom CLI profile.
3. Manta gives that session a `manta` CLI and MCP server bound to the database, plus instructions written for its engine.
4. The agent reads the schema and runs queries. You see the same data, and the agent can open tables and results as tabs for you.
5. When the agent wants to change something, it files the statement with a reason. You review it and decide.

Manta does not write session files into your Git repository. It keeps them in its own data directory and deletes them when the session ends.

## Safety model in brief

- **One way in.** Agents reach the database only through the `manta` CLI or the `manta mcp` stdio server. Both talk to the running app over local IPC: Unix domain sockets on Linux and macOS, owner-restricted Named Pipes on Windows. Each session has its own token, bound to one connection and one database.
- **Every statement is classified** before it reaches the driver: read, write, DDL, session switch or unrecognized. SQL, MongoDB MQL and Redis CLI commands are all classified.
- **Reads run, writes wait.** Reads execute immediately. Writes pause in the approval drawer with the agent's reason and an optional preview until you click **Approve & Run**, **Edit & Run** or **Reject**.
- **One policy per connection**: read-only, approval required (the default), or auto-approve.

See [Approvals and access policy](../../guides/approvals/) for details.

## The workspace

Each database gets a workspace with a schema explorer, a SQL editor, an editable data grid with foreign-key peeking, a structure editor with a DDL preview, an `EXPLAIN` viewer, an ER diagram, schema and data compare, and export. A command palette and keyboard shortcuts cover the app. See [Workspace](../../guides/workspace/).

## Engines

24 engines. Relational: PostgreSQL, MySQL, MariaDB, SQL Server and SQLite. Analytics: DuckDB, ClickHouse, Amazon Redshift, Apache Doris, StarRocks, QuestDB, Trino, Presto, Apache Druid, Apache Pinot, Snowflake, Google BigQuery, Databricks SQL and Amazon Athena. Document and key-value: MongoDB, Redis, Valkey, KeyDB and Dragonfly. Connections support SSH tunnels, TLS, and secrets stored in the system keyring. See [Connections](../../guides/connections/).

## License

Manta is free and open-source software under the GNU Affero General Public License v3.0 or later. The name "Manta" and its logo are covered separately by the project's trademark policy.

## Next

[Install Manta](../install/).
