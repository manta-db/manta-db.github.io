---
title: Workspace
description: The SQL editor, data grid, structure editor, ER diagram, charts, export and import, and the command palette.
sidebar:
  order: 4
---

Each open database has its own workspace. Tabs hold tables, queries, agents and tools, and you can split them into panes. The schema explorer on the left lists your connections and their objects.

## Tabs and panes

### The + menu

The **+** button at the end of the tab row (tooltip **New tab…**) opens a menu with a search field. It lists:

| Entry | Shortcut | Opens |
|---|---|---|
| **New Query** | `Ctrl+N` | An empty SQL editor |
| **Open Table…** | `Ctrl+O` | The command palette, filtered to tables |
| **New Table** | none | The structure editor for a new table. Disabled on read-only connections. |
| **Approvals** | `Ctrl+Shift+A` | The Approvals panel. See [Approvals](/docs/guides/approvals/). |
| **DB CLI Terminal** | none | The engine's own CLI, such as `psql`, `mysql`, `sqlite3`, `duckdb`, `mongosh`, `redis-cli` or `snow` |
| **ER Diagram** | `Ctrl+Shift+D` | The ER diagram of the database |
| **Compare & Sync** | `Ctrl+Shift+Y` | See [Compare and sync](/docs/guides/compare-sync/) |
| **Server Dashboard** | none | Sessions, maintenance, users and roles |

Below them are your installed agents and **Custom command**. If no agent is installed, **Claude Code** and **Codex** appear disabled with `not found`, followed by **Configure AI Agents…**. See [Agents](/docs/guides/agents/).

New tab, split right and split down open the same menu, so you choose what goes in the new place. See [Keyboard shortcuts](/docs/reference/shortcuts/#tabs-panes-and-agents).

### Tab and pane menus

- Right-click a tab for **Rename**, **New Tab**, **Settle**, **Close Other Tabs** and **Close**. Double-click a tab, or press `F2`, to rename it. Settled tabs collect in a `<n> settled` chip.
- A pane header has **Split Right**, **Split Down**, **Zoom** (**Unzoom**) and **Close** buttons on hover. Its right-click menu has **Move to New Tab**, **Close** and **Close Others**.

### Restored on restart

Tabs and their layout are saved in `workspace.json` in Manta's data directory, about once a second and when you quit.

- Query tabs come back with their unsaved text. If a query tab was linked to a `.sql` file that no longer exists, the text stays and the link is dropped.
- Agent and CLI tabs come back asleep and start again when you open them.
- Standalone result tabs and unsaved **New Table** tabs are not restored.
- If a second Manta window is open, it warns: `Another Manta window is open. Tabs in this window won't be restored next time.`

## Schema explorer

The sidebar lists connections, then databases, then each database's objects:

- **Saved queries**, a linked SQL folder and table folders, if the database has any.
- Schemas. The schema level is hidden when a database has no schemas, or a single schema with the database's name, as in SQLite and MySQL.
- Object groups in uppercase with a count: **TABLES**, then **VIEWS**, then other kinds in alphabetical order, such as **MATERIALIZED VIEWS** and **FOREIGN TABLES**. MongoDB lists collections and Redis lists keyspaces.
- Routines grouped by kind: functions, procedures, triggers, sequences, events and macros. A routine shows its signature, or the table a trigger is on.

Tables and views have no child nodes. Open the structure editor to see columns, indexes and foreign keys. On PostgreSQL, `pg_catalog`, `information_schema` and `pg_toast` schemas are never listed.

Databases load when you expand a connection, and objects load when you expand a database. While they load, the tree shows `Connecting…` or `Loading objects…`. If loading fails, the row shows the error and a **Retry** button.

Connections and databases start collapsed. Schemas and object groups start expanded, except sequences.

### Clicking

- Click a table or view to open its data. Click a routine to open it.
- Click a connection or database to make it active. Click an active, expanded one to collapse it.
- Hover a table or view for **Open Data** and **Open Structure** icons. Hover a database for **New query** and **Database actions**.

### Filtering

The filter box at the top (`Filter connections, databases, tables…`) matches names anywhere in them, ignoring case. Objects and routines also match as `schema.name`. Saved queries, linked file paths, table folders, connections and databases match too.

- Matching rows open their parents and highlight the matched text.
- Only databases you have already opened are searched. The tree notes `Only searching open databases`.
- With no match it shows `No matching connections` and a **Clear filters** button.

The **Display** popover groups and sorts connections, and can show favorites only. See [Connections](/docs/guides/connections/#display-options).

### Keyboard

| Key | Effect |
|---|---|
| `↓` in the filter box | Moves into the tree |
| `↑` / `↓` | Moves between rows. `↑` on the first row goes back to the filter box. |
| `→` | Opens a row, or moves to its first child |
| `←` | Closes a row, or moves to its parent |
| `Enter` | Activates the row |
| `Enter` in the filter box | Opens the first matching object, else database, else connection |

### Context menus

**Database** (right-click, or the **⋯** button):

| Group | Items |
|---|---|
| Create | **New Query**, **New Table** (hidden on read-only connections) |
| Tools | **View ER Diagram**, **Compare & Sync…**, **Duplicate / Transfer Tables…**, **Server Dashboard** |
| Data | **Import file…** (hidden on read-only connections and while an import runs), **Backup database…**, **Restore database…** (hidden on read-only connections) |
| Files | **Link SQL folder…**, **Refresh** |
| Connection | **Reconnect**, **Edit Connection…**, **Connection Hub** |

**Schema** (not on MongoDB, Redis, Valkey, KeyDB or Dragonfly): **View ER Diagram**, **Compare & Sync…** and **Duplicate / Transfer Tables…**, scoped to that schema.

**Table or view**:

- **Open Data**, **Open Beside Focused Pane**, **Open Structure**, and **New Query**, which opens `SELECT * FROM <table> LIMIT 100;`.
- Tables only: **Export Table…**, **Import data…** (disabled on read-only connections) and **Copy table to…**.
- Tables only: table folders. Pick an existing folder or a preset (Core, Analytics, Archive), **New folder…**, or **Remove from folder**. Folders are virtual. They only group tables in the sidebar.
- Tables only: **Rename table…**, **Truncate table…** and **Drop table…**, disabled on read-only connections. See [Rename, truncate and drop](#rename-truncate-and-drop).

**Routine**: **Open**, **Open in Query**, **Copy name** and **Copy DDL**.

**Saved query**: click to open. Hover for a delete button, which asks `Delete?` before it deletes.

## SQL editor

Open one with **New Query** (`Ctrl+N`).

### Editing

- **Highlighting** with Tree-sitter.
- **Autocomplete** opens as you type a word character or `.`. It does not open inside strings, comments or numbers. `Enter` accepts a suggestion, `Esc` closes the list, and `↑` / `↓` move through it.
- **Format** (`Ctrl+Shift+L`, `Cmd+Shift+L` on macOS) formats the selection, or the whole editor. See [Formatting rules](#formatting-rules).
- **Vim mode**: optional, from the **…** menu. See [Keyboard shortcuts](/docs/reference/shortcuts/#vim-mode).

#### What autocomplete suggests

Suggestions come from the statement under the cursor only, so aliases and CTEs in other statements do not leak in. Keywords and functions are suggested and inserted in uppercase. Up to 50 suggestions are shown, prefix matches before substring matches.

| Cursor position | Suggested first |
|---|---|
| After `FROM`, `JOIN`, `INTO`, `UPDATE`, `TRUNCATE`, `TABLE` or `DESCRIBE` | CTEs, then tables and views, then schemas, then keywords |
| After `SELECT`, `WHERE`, `AND`, `OR`, `ON`, `HAVING`, `GROUP BY`, `ORDER BY`, `SET`, `RETURNING`, `CASE` branches, `IN`, `LIKE`, `BETWEEN`, `VALUES` and similar | Columns of the tables in the statement, then aliases, then functions, then keywords. With no table in scope, all columns and then all tables. |
| After `alias.`, `table.`, `schema.` or `schema.table.` | The columns or tables it names |
| Anywhere else | Keywords, CTEs, tables, schemas, functions |

Each suggestion shows its kind. Columns show their type and `PK` for primary key columns. On PostgreSQL, tables outside `public` are suggested as `schema.table`.

#### Formatting rules

- Keywords are uppercased. Clauses and subqueries indent by two spaces, and statements are separated by a blank line.
- `SELECT`, `WITH`, `FROM`, `WHERE`, `GROUP BY`, `ORDER BY`, `HAVING`, `LIMIT`, `OFFSET`, `FETCH`, `RETURNING`, `SET`, `VALUES`, set operators such as `UNION`, and every `JOIN` start a new line.
- A join's `ON` goes on its own line, indented. `AND` and `OR` in `WHERE`, `HAVING` and `ON` start new indented lines, except the `AND` of a `BETWEEN`.
- Items of `SELECT`, `SET` and `WITH` lists go one per line.
- Comments, `:param` placeholders, `::` casts, strings, quoted identifiers and `$tag$` bodies are kept as written. Formatting twice gives the same result.

### Toolbar

The query toolbar has **Run** (**Cancel** while running), **Explain** ▾, **AI** ▾, **Format**, **Save** ▾, **Export**, the connection's access mode, **Inspector** and **Columns**. When the pane is narrow, items move into the **…** menu (**More actions**). The **…** menu always has **Vim Mode** and **Compact Rows**.

### Running queries

| Action | Shortcut | Runs |
|---|---|---|
| **Run** | `Ctrl+Enter` (`Cmd+Enter` on macOS) | The selection, or the statement at the cursor |
| **Run all** | `Ctrl+Shift+Enter` (`Cmd+Shift+Enter` on macOS) | Every statement in the editor |

Both are also in the **Run** button's menu, as **Run statement** and **Run all**.

- **Statement at the cursor**: statements are split on `;`, and MySQL `DELIMITER` is understood. A cursor right after a `;` belongs to the statement before it. A cursor on a blank line between statements belongs to the next one, and a cursor after the last statement runs the last one.
- **A selection** with one statement runs as that statement. A selection with several statements runs as a script.
- **Cancel**: while a query runs, **Run** becomes **Cancel**. The status shows `Cancelled` and the run is recorded in history as an error.

#### Scripts

Every statement in a script is checked against the connection's policy before any of them runs.

- A script of reads runs each statement as a separate read.
- A script with writes runs on one connection in a single transaction. Manta does not add the transaction when the script has its own transaction control (`BEGIN`, `START TRANSACTION`, `COMMIT`, `ROLLBACK`, `END`, `SAVEPOINT`, `RELEASE`), or a statement that cannot run inside one, such as `VACUUM`, `CREATE DATABASE`, `ALTER SYSTEM` or anything `CONCURRENTLY`.
- On SQL Server, ClickHouse, MongoDB, Redis, Valkey, KeyDB and Dragonfly, a script with writes runs one statement at a time, without a transaction.

A failing statement is reported as `Statement #<n> failed: <error>`.

#### Row limit

The **Limit** button in the result footer caps how many rows a query fetches: **1K rows** (default), **10K rows**, **50K rows**, **100K rows** or **500K rows**. The choice applies to every query tab and is remembered.

#### Status line

| Result | Status |
|---|---|
| Read | `<n> rows · <t> ms` |
| Write | `<n> rows affected · <t> ms` |
| Script | `<n> statements · <n> rows · <t> ms`, or `… rows affected …` |
| Running | `Running…` |

A result cut off by the limit adds `truncated`. Errors appear as one red line above the results.

### Parameters

Write named parameters as `:name`:

```sql
SELECT * FROM orders WHERE customer_id = :customer AND status = :status;
```

A **Parameters** strip shows one `value` field per name, in order of first use. `Enter` in a field runs the query.

- A name starts with a letter or `_`, followed by letters, digits or `_`.
- `:name` inside strings, quoted identifiers, comments and `$tag$` bodies is ignored. So are `::` casts and a `:` that directly follows a word.
- `$1` and `?` are not treated as parameters.

Values are inserted into the SQL before it runs:

| Value | Inserted as |
|---|---|
| A plain number such as `42`, `-3.5` or `0.25` | As typed |
| `null`, in any case | `NULL` |
| Anything else | A quoted string. Quotes are doubled, and on MySQL and MariaDB backslashes too. |

An empty field stops the run with `Set a value for :name`. Values stay in the tab while it is open and are not saved. History stores the SQL with the placeholders, not the values.

### Results panel

Results appear below the editor with the tabs **Results**, **Charts**, **Map**, **Explain** and **History**. The **Results** tab shows the row count and time. **Maximize results pane** gives the results the full height, and **Restore editor and results split** brings the editor back.

A script that returns rows from two or more statements shows one chip per result above the grid, such as `#2 SELECT * FROM orders… (120 rows · 8 ms)`, and a **Summary** chip. The summary is a table of every statement with its outcome and time.

Query results use the same grid as tables, but they are read-only. See [Data grid](#data-grid).

**Grid**, **JSON**, **CSV** and **XML** above the results switch between the grid and the whole result as text, in the grid's column order. JSON is an array of objects, and CSV always has a header row. The text is read-only, but you can select, copy and search it. The same choice is under **View as** in the results menu. The switch is hidden on a script's **Summary**.

### Run history

Every run is recorded with its connection, database, SQL, time, duration and outcome. Open the history with `Ctrl+Shift+H` (`Cmd+Y` on macOS) or the **History** tab.

| Control | Options |
|---|---|
| Scope | **This database**, **This connection**, **All** |
| Outcome | **All results**, **Succeeded**, **Failed** |
| Time | **All time**, **Last hour**, **Today**, **Last 7 days**, **Last 4 weeks** |
| Search | `Search history` |

Runs from Explain are tagged **Explain** or **Explain Analyze**, and structure edits are tagged **Schema**.

Select a run to see its database, time, duration and result, with these actions:

- **Load** (`Enter`) puts the SQL in the editor.
- **Run in new tab** opens and runs it. It does not run SQL that has parameters.
- **Copy** (`Ctrl+C`, `Cmd+C` on macOS).
- **Save…** saves it as a saved query.
- **Delete** (`Delete`).

**Run in new tab** and **Save…** are disabled for runs from another database. **Delete the runs shown** deletes every run in the current filter after you confirm.

**Insights** groups runs of the same query and ranks them by **Slowest (P95)** (default), **Total time**, **Most errors** or **Most frequent**. Pick a window: **24h vs prev 24h**, **7d vs prev 7d** (default), **30d vs prev 30d** or **All time**. Cards show runs, error rate, average and P95 duration. Each group can be loaded or copied, and shows its last error.

**Pause recording** stops recording until you click **Resume recording**. The drawer shows `Paused — runs are not recorded` meanwhile.

History is kept in `history.db` in Manta's data directory, up to 10,000 runs. In **Settings**, under **History**, **Record queries** turns recording on or off and **Keep for** sets 30, 90 (default) or 365 days.

### Saved queries and files

**Save** (`Ctrl+S`, `Cmd+S` on macOS) does one of three things:

- In a tab linked to a `.sql` file, it writes the file.
- In a tab opened from a saved query, it overwrites that saved query.
- Otherwise a strip asks you to `Name this query`. Names must be unique per database.

Saved queries belong to one connection and database. They appear in the sidebar under **Saved queries** and in the command palette. They are stored in `queries.json` in Manta's data directory.

The **Save** ▾ menu also has:

- **Save to File…**, which suggests `query.sql` and links the tab to the file.
- **Open SQL File…**, which loads a file into the current tab if it is empty, or into a new tab. Files over 5 MB do not open in the editor. Run them with the SQL file import instead. See [Import a SQL file](#import-a-sql-file).

Closing a query tab with unsaved changes asks `Discard unsaved changes?`.

#### Linked SQL folders

**Link SQL folder…** in a database's menu (or **Link SQL Folder…** in the command palette) links a folder of `.sql` files to the database. The sidebar shows it as `SQL · <folder>` with each file's Git status: `M` modified, `A` added, `?` untracked, `D` deleted.

The folder's buttons are **New .sql file**, **Refresh linked SQL folder** and **Unlink SQL folder**.

### Ask an agent

The **AI** menu sends the selected SQL, or the whole editor, to an agent with a prompt:

- **Explain SQL**
- **Optimize SQL**
- **Fix Error**, available after a query fails

With an empty editor it says `Write or select SQL first to send to AI Agent`. See [Agents](/docs/guides/agents/).

## EXPLAIN viewer

**Explain** (`Ctrl+E`, `Cmd+E` on macOS) shows the plan of one read statement. **Explain Analyze** (`Ctrl+Shift+E`, `Cmd+Shift+E` on macOS) runs the statement to measure it, and is available on PostgreSQL, MySQL, Trino, Presto, BigQuery and MongoDB. Both are in the **Explain** ▾ button. The plan opens in the **Explain** tab of the results panel.

| Engine | Statement Manta runs |
|---|---|
| PostgreSQL | `EXPLAIN (FORMAT JSON)`, or `EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)` |
| MySQL | `EXPLAIN FORMAT=TREE`, or `EXPLAIN ANALYZE` |
| SQLite | `EXPLAIN QUERY PLAN` |
| Trino, Presto | `EXPLAIN`, or `EXPLAIN ANALYZE` |
| Druid, Pinot | `EXPLAIN PLAN FOR` |
| Snowflake | `EXPLAIN USING TABULAR` |
| BigQuery | A dry run, which is free and shows the bytes a query would scan. **Explain Analyze** runs the query and shows its stages. |
| MongoDB | `.explain("queryPlanner")`, or `.explain("executionStats")` |
| MariaDB and other SQL engines | `EXPLAIN` |

If your statement already starts with `EXPLAIN`, Manta removes that prefix and keeps `ANALYZE` if you wrote it. Explain fails with `Explain needs exactly one statement (select it first)` when several statements are selected, and with `Explain works on read queries only` for a write.

### Views

| View | Shows |
|---|---|
| **Diagram** | The plan as a tree of cards. Zoom with the buttons, **Fit**, or `Ctrl`+wheel (`Cmd`+wheel on macOS). |
| **Tree** | The same plan as an indented list |
| **Raw** | The plan rows as the database returned them |
| **Compare** | The current plan next to a baseline. Appears once there is a baseline. |

Each node shows the operation and its object, the cost range, rows (estimated, or actual × loops after Analyze), time, and its share of the total, or `cost <n>%` without Analyze.

- A `rows ×<n> over` or `rows ×<n> under` badge marks an estimate that is off by 10 times or more.
- Hot nodes are tinted: a share of 30% or more is high and 10% or more is medium. Without timings, full scans, temporary tables and filesorts are tinted.
- Select a node for details: **TIME** (self, total, loops), **ROWS**, **COST**, **CONDITIONS** and **OTHER**.

### Compare plans

1. Run Explain and click **Pin baseline**.
2. Change the query, or an index, and run Explain again.
3. Open **Compare**. Nodes are marked `added`, `removed` or `op changed`, and execution time, planning time, cost, rows and node count are compared. Changes under 15% count as noise.

Without a pinned baseline, Compare uses the previous run. **Clear baseline** removes it. Compare warns when one plan has Analyze timings and the other does not, or when the engine or database changed.

## Data grid

Opening a table shows its rows in a grid. Query results use the same grid without paging, sorting or editing.

### Paging

- **Rows per page**: **100**, **500** (default) or **1,000**, from the `<n> / page` button. Changing it goes back to page 1.
- **Previous page** and **Next page**, and a page number field next to `/ <total>`. An out-of-range number is clamped to the first or last page.
- The footer shows `rows <first>–<last> of <total> · <n> cols · <t> ms`. The total comes from a `SELECT COUNT(*)` with the same filter, run beside the page query.
- **Refresh** is in the table's **…** menu.

### Sorting

Click a column header to sort ascending, then descending, then off. A plain click sorts by that column only. Shift-click adds the column as another sort key. The header menu also has **Sort Ascending**, **Sort Descending** and **Clear Sort**. Sorting goes back to page 1.

### Columns

- **Columns** in the toolbar lists every column with a visibility checkbox, **Move column up**, **Move column down** and **Pin to left**. It can search (`Find column…`) and has **Show All**, **Pin PK**, **Hide NULL** (hide columns that are all `NULL` on this page) and **Reset**.
- Drag a header's right edge to resize, double-click the edge to fit the content, and drag a header to reorder.
- The header menu has **Pin Left** (**Unpin**), **Hide Column**, **Reset Column Width**, **Filter by Column…** and **Copy Column Name**.

### Filtering

**Filter** (or **Filter Rows** in the **…** menu) opens the **Filter Builder**. Add rules with **Add rule**, then **Apply** (`Enter`). **Clear** shows all rows. The builder previews the `WHERE` clause it will use.

| Operators |
|---|
| `=`, `!=`, `<`, `<=`, `>`, `>=` |
| `contains`, `not contains`, `starts with`, `ends with` |
| `in`, `not in`, `between` |
| `is null`, `is not null`, `is empty`, `is not empty` |
| `regex` |

Each rule after the first is joined with **AND** or **OR**. There are no nested groups. Rules combine from left to right, so `a OR b AND c` runs as `(a OR b) AND c`.

**SQL** switches to a raw `WHERE` editor, filled in with the current filter. The switch is one way: applying a raw clause replaces the builder's rules, and **Visual** does not turn the clause back into rules. Manta checks the clause as part of a read-only `SELECT`, so `1=1; DELETE …` is refused with `Filter rejected: <error>`.

**Saved** stores the current filter for this table under a name. **Save current filter…** is disabled until there is a filter to save. Each saved filter shows whether it is **SQL** or **Visual**.

**Highlights** colours rows or cells that match a rule: Red, Amber, Green, Blue, Purple, Cyan or Pink. Cell rules override row rules, and the first matching rule wins. Rules can be reordered and switched off, and are saved automatically. They apply to the rows on the current page.

### Find and replace

`Ctrl+F` (`Cmd+F` on macOS), or **Find** in the **…** menu, opens a find bar in table tabs. In query results, `Ctrl+F` opens the same bar without **Replace**, and `Esc` closes it.

- It searches the current page, in visible columns, ignoring case. `NULL` and binary cells never match.
- `Enter` goes to the next match and `Shift+Enter` to the previous one. The bar shows `<i> of <n>`.
- **Replace** and **Replace All** stage edits like any other edit. Cells you cannot edit are skipped, and the bar reports `Replaced <n> · skipped <m>: <reason>`.

### Editing

Edits are staged until you commit them.

- **Edit a cell**: double-click it or press `Enter`. `Enter` stages the value and `Esc` cancels.
- **Pickers**: booleans, enums, sets, dates, times and timestamps open an inline picker with **Set NULL**, **Apply** and **Cancel**. Date and time pickers add **Today** or **Now**, and a **UTC** / **Local** switch.
- **JSON, arrays and binary** open in the inspector.
- **Typed values**: integers, decimals, booleans and JSON are checked as you type.
- **Empty text** saves an empty string, not `NULL`. Use **Set NULL** in a picker or the inspector for `NULL`, and **Use DEFAULT** on a new row.
- **+ Row** (or **Add Row** in the **…** menu) adds a draft row.
- Right-click a row for **Duplicate row**, **Delete row** and **Restore row**. `Delete` (`Cmd+Backspace` on macOS) deletes the selected rows. A draft row has **Remove draft** instead.

Staged changes are coloured: new rows green with a `+`, deleted rows red and struck through, edited cells highlighted. The footer counts them.

- **Preview SQL** shows the statements that will run.
- **Discard** (**Discard Staged Edits** in the **…** menu) drops all staged changes.
- `Ctrl+Z` (`Cmd+Z` on macOS) undoes the last staged change, up to 100 steps.

#### Commit

**Commit** (`Ctrl+S`, `Cmd+S` on macOS) applies every staged change in one transaction.

When rows are staged for deletion, the button turns red and reads `Commit (<n> deletes)`. Committing then opens `Commit <n> deletes?`, with the SQL to review, before anything runs. This holds for the button, **Commit** in the **…** menu and `Ctrl+S`.

After a commit the footer shows `Committed: <n> changes (<m> rows affected)`. If some edits matched no row, it says `<x> of <n> edits matched no row — the row may have changed`. On failure it shows `Commit failed: <error>` and keeps your staged changes.

#### Row identity

Updates and deletes find the row by the first of these that the table has:

| Identity | Footer note |
|---|---|
| Primary key | none |
| A unique index on `NOT NULL` columns | `No PK · using unique index <name>` |
| SQLite `_rowid_` | `No PK · using rowid` |
| PostgreSQL `ctid` | `No PK · using ctid` |
| MySQL and MariaDB: every column, with `LIMIT 1` | `No PK · matching all columns (LIMIT 1)` |

Primary key, unique key and generated columns cannot be edited. Adding rows needs no identity.

When the table cannot be edited, the footer shows `Editing disabled: <reason>`:

- `Views are read-only`
- `The connection is read-only`
- `Table has no editable row identity`
- `Table has no rowid/ctid and no primary key`

### Rewind

Before each commit, Manta saves the previous values of the rows it changes and full copies of the rows it deletes. Open **Rewind** from the table's **…** menu to restore them. It shows `Rewind (<n>)` when there are saves.

- Rewind is available for tables with a primary key.
- Saves are kept for 7 days, up to 50 per table and 32 MiB in all, in `rewind.db` in Manta's data directory.
- They are encrypted with AES-256-GCM. The key is kept in the OS keyring.
- Values over 1 MiB are not saved, and inserted rows are not removed by a restore.

The **Data Rewind** dialog lists the saves of the last 7 days. For each row it compares **Current in DB** with **Restore to** and shows a status: **Clean**, **Drifted** (changed since), **Restored**, **Missing** or **PK exists**. Drifted rows start unchecked. **Restore <n> rows** runs in one transaction and does not undo triggers or cascades. Restore is disabled on read-only connections.

### Inspecting values

Press `Space` to toggle the inspector. It has a **Cell** tab and a **Row** tab.

- **JSON**: **Tree** and **Raw** views, **Format**, and **Stage JSON Edit** to stage your change.
- **Binary**: **Image** and **Hex** views, **Load from file…** (up to 16 MiB), **Save to file…** and **Copy Hex**. Images over 10 MiB are not previewed.
- **Text**: **Copy**, and `Set ""` for an empty string.
- **Row**: **Copy** (TSV by default, with a format menu), **Duplicate**, **Restore** and **Delete**.

### Foreign keys

A foreign key cell shows an arrow that opens the referenced row (`Open <table> where <condition>`).

- **Peek** shows the referenced row in a popover: `Ctrl+Enter` (`Cmd+Enter` on macOS) in a table, `Alt+Enter` (`Option+Enter` on macOS) in query results. The popover has **Open in new tab**, and `Esc` closes it.
- The cell menu has **Preview &lt;table&gt; row**, **Open &lt;table&gt; in new tab** and, in tables, **Referenced by**, which lists the tables that point at this row.

Following a key opens a new tab.

### Copying

Drag across cells to select a range. Dragging past an edge scrolls the grid. `Shift`+arrow keys grow the range from the current cell, and `Ctrl+A` (`Cmd+A` on macOS) selects every cell.

`Ctrl+C` (`Cmd+C` on macOS) copies the current cell, the selected range as TSV, or the selected rows as TSV. Shift-click selects a range of rows, and `Ctrl`-click (`Cmd`-click on macOS) toggles a row.

The **Copy row** menu copies rows as:

| Format | Notes |
|---|---|
| TSV, CSV | Header row only when two or more rows are copied |
| JSON | |
| Markdown | Always with a header row |
| XML | `<rows><row>…`, with `nil="true"` for `NULL` |
| SQL `INSERT`, SQL `UPDATE` | In query results, the source table name, or `results` |
| `IN (...)` | Tables only. Query results have **Copy column as IN (…)** instead. |

With two or more rows selected, a bar shows `<n> rows selected` with **Copy Markdown**, **Copy IN(&lt;column&gt;)**, **Copy UPDATE**, **More** (TSV, CSV, JSON, XML, SQL `INSERT`), **Delete** or **Restore**, and **Clear selection**.

Pasting into the grid is not supported.

## Structure editor

Open a table's structure with **Open Structure**, or create a table with **New Table**. The editor has four tabs: **Columns**, **Indexes**, **Foreign Keys** and **DDL**. The first three show a count and a dot when they have changes. Add rows with **Column**, **Index** or **Foreign Key**.

| Tab | Fields |
|---|---|
| **Columns** | Name, Type, Null, Default, Auto (auto-increment), primary key |
| **Indexes** | Index Name, Columns, Unique, Primary |
| **Foreign Keys** | Constraint Name, Columns, References (table and columns), On Delete, On Update |

- **Type** offers presets for the engine, such as `bigint`, `text`, `timestamptz` and `jsonb` on PostgreSQL, or any type you type.
- **On Delete** and **On Update** take `NO ACTION`, `RESTRICT`, `CASCADE`, `SET NULL` or `SET DEFAULT`.
- A new table starts with an `id` column, `INTEGER` on SQLite and `bigint` elsewhere.
- Until you commit, **Restore column** brings back a removed column and **Revert column changes** undoes edits to one.

### Engine support

| Engine | New table | Change an existing table |
|---|---|---|
| PostgreSQL, MySQL, MariaDB | Yes | Columns, indexes and foreign keys. Not the primary key or auto-increment. |
| SQLite | Yes | Add, rename and drop columns, and indexes. Not column types, nullability, defaults, the primary key, auto-increment or foreign keys. |
| DuckDB | Yes, without auto-increment | No |
| ClickHouse, Redshift, Doris, StarRocks, Snowflake, BigQuery | Yes | Columns only. |
| QuestDB, Trino, Presto, Databricks SQL, Athena | Yes | Add, rename and drop columns. Not column types. |

SQL Server, Druid, Pinot, MongoDB, Redis, Valkey, KeyDB and Dragonfly have no structure editor. MongoDB indexes are in the [collection tab](#mongodb-collections). A locked control explains why on hover, for example `SQLite cannot alter existing column types natively`. On SQLite, **Open Query** opens a query tab for changes the editor cannot make. Views are read-only.

### Preview and commit

- **Preview SQL** (in **More actions**) shows the DDL that will run. If something is invalid, it lists the problems instead, for example `SQLite ADD COLUMN with NOT NULL requires a DEFAULT value.`
- **DDL** shows the whole `CREATE TABLE`: a live preview for a new table, or one reconstructed from metadata for an existing table. **Copy DDL** copies it.
- **Discard** drops all staged changes.
- **Create Table** or **Commit** applies them. When something will be dropped, it reads `Commit (<n> drops)` and turns red. There is no extra confirmation.

On PostgreSQL and SQLite the statements run in one transaction. On MySQL and MariaDB they are combined into one `ALTER TABLE`, because MySQL commits each DDL statement implicitly. While a commit runs, the button becomes **Cancel**. Cancelling keeps your staged changes.

The DDL is recorded in run history with the **Schema** tag.

### Rename, truncate and drop

The sidebar's table menu has three more operations, disabled on read-only connections. Each opens a dialog:

| Item | Dialog | SQL |
|---|---|---|
| **Rename table…** | Asks for the new name | `ALTER TABLE … RENAME TO …`, or `RENAME TABLE` on MySQL and MariaDB |
| **Truncate table…** | `Removes every row from the table while keeping its structure. This cannot be undone.` | `TRUNCATE TABLE`, or `DELETE FROM` on SQLite |
| **Drop table…** | `Permanently deletes the table and all of its data. This cannot be undone.` | `DROP TABLE`, without `CASCADE` |

On a connection tagged `prod`, truncate and drop also ask you to type the table name. These operations are recorded in run history too.

## ER diagram

Open it with `Ctrl+Shift+D` (`Cmd+Shift+D` on macOS), **View ER Diagram** in a database's or schema's menu or the command palette, or **ER Diagram** in the **+** menu. It shows one schema at a time: `public` if there is one, otherwise the first. Pick another from **Schema** in the **More actions** menu.

### Layout

- Tables are laid out in layers following their foreign keys, with related tables grouped.
- Tables with no foreign keys are isolated. They are shown in a grid when the schema has 40 tables or fewer, or no relationships at all. Otherwise they are hidden. **Show Isolated (n)** in the **More actions** menu toggles them.
- Relationships connect the exact columns, with crow's foot ends.
- Drag a table to move it. Drag the empty canvas to pan. `Ctrl`+wheel (`Cmd`+wheel on macOS) zooms from 25% to 200%, and the zoom buttons include **Fit**.
- **Auto-layout** resets your positions and lays the diagram out again.

Positions, the detail level, isolated tables and cluster tinting are saved per connection, database and schema in `er_layouts.json` in Manta's config directory.

### Toolbar and menu

| Control | Effect |
|---|---|
| **All cols** / **Keys** | Show every column, or keys only. Hidden columns show as `+<n> more columns`. |
| **Focus** (**Focus Neighborhood**) | Show only the selected table and the tables one relationship away |
| Cluster tinting (**Cluster Tinting**) | Tint groups of related tables |
| **Find Table…** | Search tables by name and jump to them |
| Refresh | Reload the schema: `Ctrl+R` (`Cmd+R` on macOS) |
| **Toggle Inspector** | Show the selected table's details |
| **Export** ▾ | See below |

`Esc` clears the selection.

### Export

- **Export PNG (2×)…** renders at twice the size, up to 8192 pixels per side, on the theme's background colour.
- **Export SVG…**
- **Copy Mermaid** copies an `erDiagram` of the tables on the canvas.

The save dialog suggests `<database>_<schema>_er.png` or `.svg` and remembers the last folder.

## Charts and map

In a query tab, **Charts** plots one column against another.

- Choose the type (**Bar**, **Line**, **Area** or **Scatter**) and the columns with **X** and **Y**. Only numeric columns can be **Y**.
- The default is a line chart for more than 40 rows, otherwise a bar chart.
- Up to 50,000 rows are read. Values are not aggregated. Large results are sampled evenly to at most 200 bars or 2,000 points, and the footer shows `<n> pts (sampled from <m> rows)`.
- **Export PNG…** saves the chart as `chart.png` by default.

**Map** draws geometry from one column or a pair of columns:

- WKT or EWKT `POINT`, `LINESTRING`, `POLYGON` and `MULTIPOINT`, with an optional `SRID=…;` prefix.
- GeoJSON `Point`, `MultiPoint`, `LineString`, `Polygon`, `Feature` and `FeatureCollection`.
- Latitude and longitude columns named `lat`, `latitude`, `geo_lat` or `y_lat`, and `lon`, `lng`, `long`, `longitude`, `geo_lon` or `geo_lng`.

Up to 20,000 features are drawn. **Export GeoJSON…** writes a `FeatureCollection` to `query_map.geojson` by default.

## Export

**Export…** (`Ctrl+Shift+X`, `Cmd+Shift+X` on macOS) writes a table or a query result to a file. It is in the table's **…** menu, the query toolbar, the sidebar's **Export Table…** and the command palette. Only read results can be exported.

The dialog has **Format**, **Rows** and **Options**, and previews the first three rows. `Enter` exports and `Esc` cancels.

### Rows

| Source | Options |
|---|---|
| Table | **All matching rows**, with the current filter and sort, or **This page only** |
| Query, cut off by the row limit | **All rows**, which runs the query again, read-only and without the limit, or **The &lt;n&gt; rows shown** |
| Query, complete | The rows already loaded. No choice is shown. |

Staged edits are not included.

### Formats and options

The default is CSV. Your format and options are remembered.

| Format | Options (default) |
|---|---|
| CSV | **Header row** (on), **Delimiter**: Comma, Semicolon or Tab (Comma), **NULL as**: Empty or `NULL` (Empty), **UTF-8 BOM** for Excel on Windows (off). Values with the delimiter, quotes or line breaks are quoted. |
| JSON | **Shape**: Array of objects or JSON Lines (Array of objects), **Pretty print** (on) |
| SQL | **Table name** (the table's name; required for a query), **Rows per INSERT**: 1, 100 or 1000 (100), **Start with CREATE TABLE** (off; tables only) |
| XLSX | None. One sheet named `Data` with a header row and typed numbers and booleans. |
| Markdown | None. A GitHub-flavored table. |
| HTML | None. A standalone page with a table. |
| XML | None. `<rows><row>…`, with `nil="true"` for `NULL`. |
| Parquet | None. Typed columns, written with embedded DuckDB. |

The file name defaults to the table name, or `query`, with the format's extension.

### Progress

A strip shows the progress and a **Cancel** button. Manta writes to a temporary file and moves it into place when done, so a failed or cancelled export leaves no partial file. When it finishes, **Show in folder** opens the location. A failed export offers **Retry**.

## Import

**Import file…** (`Ctrl+Shift+I`, `Cmd+Shift+I` on macOS) imports a file into the active database. **Import data…** in a table's menu imports into that table. Imports are not available on read-only connections.

| File | Read as |
|---|---|
| `.csv` | CSV, delimiter detected |
| `.tsv` | Tab-separated |
| `.json` | An array of objects |
| `.jsonl`, `.ndjson` | JSON Lines |
| `.xlsx` | The first sheet. Its first non-empty row is the header. |
| `.sql`, `.sql.gz` | A SQL script. See [Import a SQL file](#import-a-sql-file). |

Files must be UTF-8. A byte order mark is ignored.

### Import into a table

1. **Target**: **Existing table** or **New table**. From a table's menu it starts on that table. Otherwise it starts on a new table named after the file.
2. **CSV options**: **Delimiter**, **Header row** (on), **Empty → NULL** (on) and **Trim** (off). Manta remembers all but the delimiter.
3. **Column mapping** (existing table): pick a target column for each source column, or **— Skip —**. **Auto-match** matches by name, ignoring case. Mappings are remembered per table. A warning lists `NOT NULL` columns without a default that are not mapped.
4. **Inferred columns** (new table): Manta samples 200 rows and suggests a name, type and **Nullable** for each column. **Show Preview DDL** shows the `CREATE TABLE`.
5. **Data preview** shows the first rows and counts malformed rows in the sample.
6. **Safety**: **Run in a single transaction** (on), and **On error**:

| On error | Effect |
|---|---|
| **Roll back all** | Default. Undoes the whole import. Only with a transaction. |
| **Stop & keep** | Stops and keeps the rows already imported. Only without a transaction. |
| **Skip failed rows** | Imports the rest. **Save failed rows…** saves them to `<file>.failed.csv`. |

Rows are inserted in batches of 500. On a `prod` connection, you type the table name to confirm. A strip shows the progress and a **Cancel** button. When it finishes, a message reports the rows imported and failed.

Types inferred for a new table:

| Engine | Boolean | Integer | Decimal | Date | Timestamp | JSON | Text |
|---|---|---|---|---|---|---|---|
| PostgreSQL | `BOOLEAN` | `BIGINT` | `DOUBLE PRECISION` | `DATE` | `TIMESTAMPTZ` | `JSONB` | `TEXT` |
| MySQL, MariaDB | `BOOLEAN` | `BIGINT` | `DOUBLE` | `DATE` | `DATETIME` | `JSON` | `TEXT` |
| DuckDB | `BOOLEAN` | `BIGINT` | `DOUBLE` | `DATE` | `TEXT` | `TEXT` | `TEXT` |
| Others | `INTEGER` | `INTEGER` | `REAL` | `TEXT` | `TEXT` | `TEXT` | `TEXT` |

You can change any name or type before importing.

### Import a SQL file

A `.sql` or `.sql.gz` file chosen with **Import file…** opens **Import SQL file**, with a preview of the first 30 lines.

- **Wrap in a single transaction** is off by default, because dumps often contain their own `BEGIN`/`COMMIT` or DDL.
- **On error**: **Stop immediately** (default) or **Continue on error**. Continue is not available with a transaction.
- **Run SQL** starts it.

Statements are split correctly around quotes, comments, PostgreSQL dollar quoting and MySQL `DELIMITER`. `\c`, `\connect`, `ATTACH DATABASE` and `USE` of another database are blocked. `COPY … FROM stdin` is not supported yet. Use Backup & Restore or `psql` for those dumps.

On a `prod` connection, you type the database name to confirm. When it finishes, the message reports `Executed <n> statements`, and the failures if any. **Save error log…** saves them to `<file>.errors.log`.

### Open a data file

**Open Data File (CSV / JSON / XLSX)…** in the command palette, or **Open Data File…** in the sidebar, opens a CSV, TSV, JSON, JSON Lines or XLSX file in a grid. No database connection is needed.

- Up to 100,000 rows load. A larger file opens truncated and cannot be saved in place. Use **Save As…**.
- **Filter rows** matches any column, or one column with `column:term`.
- **Find & Replace**, **Deduplicate** and **Column Stats** (rows, nulls, distinct, min, max, average, sum and top values).
- **SQL Query** runs DuckDB SQL against the file as table `data`.
- **Import to DB** imports the rows, or the SQL result, into a connection.
- **Save** writes the file in its format. **Save As…** picks the format from the extension. **Save Filtered…** saves the filtered rows as CSV.

XLSX files open read-only. Use **Save As…** to write CSV or JSON.

## MongoDB collections

Opening a MongoDB collection opens a tab with four parts:

- **Documents** shows documents as a **Table**, a **Tree** or **JSON**. **Filter**, **Project** and **Sort** take JSON, and you can save filters per collection.
- **Indexes** lists the indexes, and creates or drops them.
- **Schema** samples documents and shows the fields and types it found.
- **Aggregations** builds a pipeline stage by stage. You can turn a stage off, move it, and open the pipeline in a query tab.

Edits are staged. **Commit** sends an update for only the fields you changed, and **Discard** drops them. Commit or discard before you change the filter, sort or page. On a `prod` connection, deletes and pipelines that write ask for confirmation.

Import takes JSON, NDJSON, CSV and XLSX files. Export writes documents as JSON, NDJSON or CSV.

## Redis keys

On Redis, Valkey, KeyDB and Dragonfly, keys open in a tab of their own.

- **Browse** keys as a tree or a list. Search by text or by a pattern such as `user:*`, and filter by type. Keys load page by page, and expiry times count down.
- **View and edit** strings (as text, JSON or hex), hashes, lists, sets, sorted sets and RedisJSON documents. You can add and delete stream entries.
- **Create, rename and delete** keys, set or remove their expiry with **Edit TTL…**, and copy a key as a command.
- **Delete matching keys…** deletes every key that matches a pattern, with progress and a **Stop** button. **Flush Database…** in the sidebar empties the whole database. On a `prod` connection you type the pattern or the database name first.
- **Export…** writes the keys that match a pattern to every export format except SQL.

Edits are staged. **Preview** shows the commands, and **Save** writes only what you changed. If someone else changed the same data in the meantime, Manta reports the conflict and saves nothing.

In the query editor, command, option and key names complete as you type. Commands that block or change the session, such as `BLPOP`, `MULTI` and `SELECT`, are refused there. Run them in the **DB CLI Terminal**, which is not available on read-only connections.

Dragonfly does not offer the memory doctor, AOF rewrite, time of the last save or key encoding, so Manta does not show them there.

## More database tools

From a database's **⋯** menu:

- **Duplicate / Transfer Tables…** copies tables between SQL engines, mapping types and warning when a type loses detail.
- **Backup database…** and **Restore database…** for PostgreSQL, MySQL, MariaDB, SQLite, DuckDB, MongoDB, Redis, Valkey, KeyDB and Dragonfly. PostgreSQL, MySQL and MongoDB use `pg_dump`, `mysqldump`, `mongodump` and related tools; the others need none. Restoring to a `prod` connection asks you to type the database name.
- **Server Dashboard**: **Sessions** with cancel and kill, **Maintenance** commands such as `VACUUM` and `ANALYZE`, and **Users & Roles** with their grants, each with a preview of the command before it runs. On Redis and its relatives, **Maintenance** has the slow log, the memory doctor and background saves. What it shows depends on the engine; SQL Server, QuestDB, Pinot and Athena have no dashboard.
- **Compare & Sync…**: see [Compare and sync](/docs/guides/compare-sync/).

## Command palette

Open it with `Ctrl+K` or `Ctrl+Shift+P` (the same keys on macOS), or click the search field at the top of the sidebar. Press the shortcut again to close it. `Ctrl+O` opens it filtered to tables only.

Type to search. Matching is fuzzy: letters must appear in order, not next to each other. Exact prefixes rank first, then word starts. Up to 50 results are shown. `↑` / `↓` move, `Enter` opens and `Esc` closes.

With an empty search, the palette lists actions first, then groups: **Tabs**, **Agents**, **Connections**, **Databases**, **Tables**, **Views** and **Routines**. It searches:

- open tabs and agents,
- connections, and databases you have opened,
- tables, views and routines of databases you have opened,
- the active database's saved queries and linked `.sql` files.

Actions include:

| Group | Actions |
|---|---|
| Active database | **New Query**, **New Table**, **View ER Diagram**, **Compare & Sync Databases…**, **Server Dashboard & Maintenance**, **Open DB CLI Terminal**, **Link SQL Folder…**, **Export…**, **Import file…**, **Backup Database…**, **Restore Database…**, **Reconnect**, **Refresh Tables and Views** |
| Connections | **New Connection…**, **Import Connections from Client…**, **Detect Connections from Project Folder…**, **Credential & SSH Tunnel Profiles…**, **Cloud Auth & AWS RDS Discovery…**, **Team Sync & .manta Bundles…**, **Open Connection Hub**, **Open Data File (CSV / JSON / XLSX)…** |
| Agents | **Launch &lt;agent&gt;**, **Configure AI Agents…**, **Open Approvals**, **MCP Server…**, **Show Settled Tabs** |
| Appearance | **Theme: Light**, **Theme: Dark**, **Theme: System**, **Appearance: Switch Theme…**, **Appearance: Import Theme…**, **Zoom In (UI Scale)**, **Zoom Out (UI Scale)**, **Reset UI Scale (100%)**, **Toggle Compact Grid Density** |
| Window | **Toggle Explorer**, **Toggle Right Dock**, **Settings…**, **Keyboard Shortcuts** |

Actions that need a database appear only when one is active. **New Table**, **Import file…** and **Restore Database…** are hidden on read-only connections. **Export…** appears when the active tab is a table or a query.
