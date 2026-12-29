---
title: First connection
description: Add a connection, open a database, and launch an agent beside it.
sidebar:
  order: 3
---

## Add a connection

1. Click **New Connection** in the Connection Hub, or the **+** button in the sidebar, or run **New Connection…** from the command palette (`Ctrl+K`).
2. Pick an engine. Type in **Search engines…** to filter, then click **Next ›**.
3. Fill in the **General** tab.
4. Click **Test connection**. A working connection shows `✓ Connected` with the round-trip time.
5. Click **Save**.

### Engines

| Group | Engines |
|---|---|
| Relational | SQLite, PostgreSQL, MySQL, MariaDB, SQL Server |
| Analytics | DuckDB, ClickHouse, Amazon Redshift, Apache Doris, StarRocks, QuestDB, Trino, Presto, Apache Druid, Apache Pinot, Snowflake, Google BigQuery, Databricks SQL, Amazon Athena |
| Document and key-value | MongoDB, Redis, Valkey, KeyDB, Dragonfly |

### Server engines

Enter **Host**, **Port**, **Database** (optional), **Username** and **Password**. Switch **Connect by** to **URL** to paste a connection string such as:

```text
postgres://app@db.internal:5432/orders?sslmode=require
```

Default ports:

| Engine | Port |
|---|---|
| PostgreSQL | 5432 |
| MySQL, MariaDB | 3306 |
| SQL Server | 1433 |
| ClickHouse | 8123 |
| Amazon Redshift | 5439 |
| Apache Doris, StarRocks | 9030 |
| QuestDB | 8812 |
| Trino, Presto | 8080 |
| Apache Druid | 8888 |
| Apache Pinot | 8099 |
| MongoDB | 27017 |
| Redis, Valkey, KeyDB, Dragonfly | 6379 |

### Cloud engines

Snowflake, BigQuery, Databricks SQL and Athena ask for your account or project instead of a host. Pick a sign-in mode, such as a browser sign-in or an access token. See [Cloud engines](/docs/guides/connections/#cloud-engines).

### File engines

For SQLite and DuckDB, choose the **Database file** with **Browse…**. If the file does not exist, Manta creates it on first connect.

### Environment and safety

Set **Environment** to `local`, `staging` or `prod`. The tag colours the connection in the sidebar.

On the **Safety** tab, choose how agent writes are handled. The default, approval required, sends every agent write to you for review. See [Approvals and access policy](../../guides/approvals/).

Passwords and other secrets go to your system keyring, not to a config file. SSH tunnels and TLS are on the **Tunnel** and **TLS** tabs. See [Connections](../../guides/connections/).

## Open a database

Click the connection in the sidebar to connect. Its databases appear under it. Click a database to open it. Each open database gets its own workspace with tabs for tables, queries and agents.

From the database's **⋯** menu you can start a **New Query**, open the **View ER Diagram**, and reach the other tools described in [Workspace](../../guides/workspace/).

## Open an agent beside it

1. Install an agent CLI, for example Claude Code (`claude`) or Codex (`codex`), so it is on your `PATH`.
2. With the database open, click **+** in the tab row and choose the agent.

The agent starts in a terminal tab next to your tables. Manta gives it a `manta` CLI and MCP server bound to this database, plus instructions for the engine. Try asking it:

```text
Look at the schema and tell me which tables reference users.
```

The agent's reads run immediately. When it wants to change data, a **Write approval** card appears with the statement and the agent's reason. Click **Approve & Run**, **Edit & Run** or **Reject**.

Next: [Agents](../../guides/agents/) and [Approvals and access policy](../../guides/approvals/).
