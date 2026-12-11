---
title: Compare and sync
description: Compare the schema or rows of two databases and generate the SQL that brings the target in line with the source.
sidebar:
  order: 5
---

Compare & Sync compares a source and a target database and builds the SQL to make the target match.

Open it with `Ctrl+Shift+Y` (`Cmd+Shift+Y` on macOS), **Compare & Sync…** in a database's menu, **Compare & Sync** in the **+** menu, or **Compare & Sync Databases…** in the command palette.

## Schema mode

**Schema** compares tables, views and routines. Each object is marked **Only Source**, **Different**, **Only Target** or **Identical**. Filter by **All**, **Tables**, **Views** or **Routines**, and select objects one by one or with **Safe**, **All** or **None**.

Manta orders the generated statements so foreign keys are created after the tables they reference.

Automatic schema sync works between databases of the same engine family:

- PostgreSQL and PostgreSQL
- SQLite and SQLite
- MySQL or MariaDB and MySQL or MariaDB

Other pairs can be compared, but schema sync is disabled.

## Rows mode

**Rows** compares the data of a table on both sides by the key columns you choose, with an optional `WHERE` filter. Up to 50,000 rows per side are compared. Values are converted between engines when needed.

## Review and apply

The **Live SQL** pane shows the generated SQL as you select objects.

- **Copy SQL** copies it.
- **Open in Query** opens it in a query tab on the target, so you can edit and run it yourself.
- **Apply Sync…** runs it after a confirmation. For a target tagged `prod`, you must type the database name.

Apply is blocked when the target connection is read-only, when the engines differ for a schema sync, or when the row comparison was truncated. On PostgreSQL and SQLite the sync runs in a transaction. MySQL and MariaDB commit DDL statements implicitly, so a failed schema sync can leave earlier statements applied.

:::note
Compare & Sync is a tool for you, not for agents. **Apply Sync** runs directly after your confirmation and does not go through the approval drawer.
:::

Comparison presets can be saved and reused.
