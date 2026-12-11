---
title: Workspace
description: The SQL editor, data grid, structure editor, ER diagram, charts, export and import, and the command palette.
sidebar:
  order: 4
---

Each open database has its own workspace. Tabs hold tables, queries, agents and tools, and you can split them into panes. Open new tabs from the **+** menu in the tab row.

## SQL editor

Open one with **New Query** (`Ctrl+N`).

- **Highlighting** with Tree-sitter.
- **Autocomplete** for tables, views, columns, schemas, CTEs, aliases, keywords and functions. It opens as you type or after `.`.
- **Format** (`Ctrl+Shift+L`, `Cmd+Shift+L` on macOS) formats the selection, or the whole editor: uppercase keywords and two-space indents. Comments and `:param` placeholders are kept.
- **Vim mode**: optional, from the **…** menu. See [Keyboard shortcuts](../../reference/shortcuts/#vim-mode).

### Running queries

- **Run** (`Ctrl+Enter`, `Cmd+Enter` on macOS) runs the selection, or the statement at the cursor.
- **Run all** (`Ctrl+Shift+Enter`, `Cmd+Shift+Enter` on macOS) runs every statement in the editor.
- A script that contains writes runs in one transaction, unless it has its own `BEGIN`/`COMMIT`. SQL Server, ClickHouse, MongoDB and Redis run one statement at a time.
- The **Limit** picker caps returned rows: 1K (default), 10K, 50K, 100K or 500K.

Results appear in the bottom panel with the tabs **Results**, **Charts**, **Map**, **Explain** and **History**.

### Parameters

Write named parameters as `:name`:

```sql
SELECT * FROM orders WHERE customer_id = :customer AND status = :status;
```

A **Parameters** strip shows one field per name. Numbers are used as they are, `null` becomes `NULL`, and anything else is quoted as a string. An empty field stops the run with `Set a value for :name`. `$1` and `?` are not treated as parameters.

### Run history

Every run is recorded with its connection, database, SQL, time, duration and outcome. Open the history with `Ctrl+Shift+H` (`Cmd+Y` on macOS).

- Filter by scope (this database, this connection, all), by result, and by time.
- **Insights** ranks queries by slowest (P95), total time, most errors and most frequent.
- Each run can be loaded, run in a new tab, copied, saved or deleted.
- **Pause recording** stops recording until you resume it.

History is kept for 30, 90 (default) or 365 days, up to 10,000 runs, in Manta's data directory.

### Saved queries

**Save** (`Ctrl+S`, `Cmd+S` on macOS) names the query and saves it for this connection and database. Saved queries appear in the sidebar under **Saved queries** and in the command palette. The save menu also has **Save to File…** and **Open SQL File…**.

**Link SQL Folder…** in a database's menu links a folder of `.sql` files and shows their Git status.

### Explain

**Explain** (`Ctrl+E`, `Cmd+E` on macOS) shows the plan of one read statement. **Explain Analyze** (`Ctrl+Shift+E`, `Cmd+Shift+E` on macOS) runs it and is available on PostgreSQL and MySQL.

| Engine | Statement Manta runs |
|---|---|
| PostgreSQL | `EXPLAIN (FORMAT JSON)`, or `EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)` |
| MySQL | `EXPLAIN FORMAT=TREE`, or `EXPLAIN ANALYZE` |
| MariaDB | `EXPLAIN` |
| SQLite | `EXPLAIN QUERY PLAN` |

The plan has **Diagram**, **Tree**, **Raw** and **Compare** views. In **Compare**, pin a baseline and run Explain again to see what changed.

### Ask an agent

The editor's **AI** menu sends the selected SQL (or the whole editor) to an agent with a prompt: **Explain SQL**, **Optimize SQL** or **Fix Error**.

## Data grid

Opening a table shows its rows in a grid, 500 rows per page.

### Sorting and filtering

- Click a column header to sort ascending, descending, then off. Shift-click adds another sort key.
- **Filter** opens a builder with AND/OR groups and operators such as `=`, `contains`, `starts with`, `in`, `between`, `is null`, `is empty` and `regex`. **SQL** lets you type a raw `WHERE` clause.
- Save filters and add conditional highlights for rows or cells.
- **Find & Replace**: `Ctrl+F` (`Cmd+F` on macOS).

### Editing

Edits are staged until you commit them.

- Edit cells in place. Booleans, enums, sets, dates and times get inline pickers.
- **+ Row** adds a row. The row menu has **Duplicate row**, **Delete row** and **Restore row**.
- **Preview SQL** shows the statements that will run. **Discard** drops the staged edits. `Ctrl+Z` (`Cmd+Z`) undoes the last staged edit.
- **Commit** (`Ctrl+S`, `Cmd+S` on macOS) applies them. When rows are deleted, the button turns red and asks you to confirm.

Manta identifies rows by primary key. Without one it uses a unique non-null index, SQLite `_rowid_`, PostgreSQL `ctid`, or for MySQL and MariaDB all columns with `LIMIT 1`. Views, tables without a usable row identity, query results and tables on read-only connections are not editable.

Before each commit, Manta saves the previous values of the affected rows, encrypted, for 7 days. Open **Rewind** from the table's **…** menu to restore them. Restoring does not undo triggers or cascades.

### Inspecting values

Press `Space` to toggle the inspector for the current cell or row. JSON values have **Tree** and **Raw** views. Binary values have **Image** and **Hex** views and can be loaded from or saved to a file.

### Foreign keys

- **Peek**: `Ctrl+Enter` (`Cmd+Enter` on macOS) in a table, `Alt+Enter` in query results, shows the referenced row in a popover.
- The cell menu also has **Open &lt;table&gt; in new tab** and **Referenced by**.

### Copying

Copy cells or rows as TSV, CSV, JSON, Markdown, SQL `INSERT`, SQL `UPDATE`, or an `IN (...)` list (tables only).

## Structure editor

Open a table's structure, or create one with **New Table**. Tabs: **Columns**, **Indexes**, **Foreign Keys** and **DDL**.

- Columns: name, type, null, default, primary key, auto-increment.
- Indexes: name, columns, unique.
- Foreign keys: name, columns, referenced table, `ON DELETE` and `ON UPDATE`.

Changes are staged. **Preview SQL** shows the DDL that will run, and the **DDL** tab shows the resulting `CREATE TABLE`. **Commit** applies it; it turns red when something will be dropped. The DDL is recorded in run history.

Supported on PostgreSQL, MySQL, MariaDB and SQLite, and DuckDB for new tables. Changing the primary key or auto-increment of an existing table is not supported. SQLite cannot change a column's type or nullability, or add and drop foreign keys.

The sidebar's table menu also has **Rename table…**, **Truncate table…** and **Drop table…**.

## ER diagram

Open it with `Ctrl+Shift+D` (`Cmd+Shift+D` on macOS), **View ER Diagram** in a database's menu or the command palette, or **ER Diagram** in the **+** menu.

- Tables are laid out automatically. Drag them to rearrange; positions are saved. **Auto-layout** resets them.
- Show all columns or keys only. **Find Table…**, **Focus Neighborhood** and **Cluster Tinting** help in large schemas.
- **Refresh**: `Ctrl+R` (`Cmd+R` on macOS).
- Export as PNG or SVG, or **Copy Mermaid**.

## Charts and map

In a query tab, **Charts** plots one X and one Y column as a bar, line, area or scatter chart, up to 50,000 rows. **Export PNG…** saves it.

**Map** draws geometry from WKT, EWKT, GeoJSON or latitude/longitude column pairs, and can export GeoJSON.

## Export

**Export…** (`Ctrl+Shift+X`, `Cmd+Shift+X` on macOS) writes a table or a query result to CSV, JSON, SQL, XLSX, Markdown, HTML, XML or Parquet.

- For a table: all matching rows (keeping the filter and sort) or the current page.
- For a query: all rows (Manta runs the query again without the row limit, read-only) or the rows shown.
- CSV options: header row, delimiter, how to write `NULL`, UTF-8 BOM.
- JSON options: array of objects or JSON Lines, pretty print.
- SQL options: table name, rows per `INSERT`, and an optional `CREATE TABLE`.

## Import

**Import file…** (`Ctrl+Shift+I`, `Cmd+Shift+I` on macOS) loads CSV, TSV, JSON, JSON Lines or the first sheet of an XLSX file into an existing or a new table. You can map columns, preview the DDL, run in one transaction, and choose what happens on errors: roll back all, stop and keep, or skip failed rows. `.sql` and `.sql.gz` files open in their own import dialog.

**Open Data File (CSV / JSON / XLSX)…** opens a file in a grid without any database connection.

## More database tools

From a database's **⋯** menu:

- **Duplicate / Transfer Tables…** copies tables between PostgreSQL, MySQL, MariaDB, SQLite and DuckDB, mapping types.
- **Backup database…** and **Restore database…** for PostgreSQL, MySQL, MariaDB and SQLite. PostgreSQL and MySQL use `pg_dump`, `mysqldump` and related tools; SQLite needs none. Restoring to a `prod` connection asks you to type the database name.
- **Server Dashboard**: sessions with cancel and kill, maintenance commands such as `VACUUM` and `ANALYZE`, and users and grants, each with an SQL preview before it runs.
- **Compare & Sync…**: see [Compare and sync](../compare-sync/).

## Command palette

Open it with `Ctrl+K` or `Ctrl+Shift+P` (the same keys on macOS). `Ctrl+O` opens it filtered to tables.

It searches connections, databases, tables, views, routines, saved queries, open tabs and agents, and runs actions such as **New Query**, **View ER Diagram**, **Launch &lt;agent&gt;**, **Open Approvals**, **MCP Server…**, **Import Connections from Client…**, theme switching and **Settings…**.
