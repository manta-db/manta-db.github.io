---
title: Compare and sync
description: Compare the schema or rows of two databases and generate the SQL that brings the target in line with the source.
sidebar:
  order: 5
---

Compare & Sync compares a source and a target database and builds the SQL to make the target match. It has two modes: **Schema** compares structure, and **Rows** compares the data of one table.

Open it with `Ctrl+Shift+Y` (`Cmd+Shift+Y` on macOS), **Compare & Sync…** in a database's menu, **Compare & Sync** in the **+** menu, or **Compare & Sync Databases…** in the command palette. It opens as a tab, with the database you opened it from as the source.

:::note
Compare & Sync is a tool for you, not for agents. **Apply Sync** runs directly after your confirmation and does not go through the approval drawer. The target connection's read-only setting still applies.
:::

## Endpoints

The header has a **Src** and a **Tgt** endpoint. Each one has:

| Control | Notes |
|---|---|
| Connection | Any saved connection, listed as name, engine and environment. Shows **Select connection** until you pick one. |
| **Database** | The databases on that connection. On a load error the menu shows the error and **Retry**. |
| Schema | PostgreSQL only. Defaults to `public`. |

When you pick a connection, Manta selects its saved default database. Without one, PostgreSQL uses `postgres`, MySQL and MariaDB use the first database that is not a system database, and SQLite and DuckDB use `main`.

A **READ-ONLY** pill marks an endpoint whose connection is read-only, and a **PROD** pill one tagged `prod`.

**Swap Source and Target** in the **⋯** menu, or the swap button between the endpoints, exchanges the two sides.

Click **Compare** to run the comparison and **Cancel** to stop it. Compare stays disabled until both sides are set, with a hint such as `Select Source and Target connections` or `Select Source and Target databases`.

## Diff statuses

Every table, view, routine and row gets one of four statuses:

| Status | Meaning | What sync does |
|---|---|---|
| **Only Source** | Exists only on the source | Creates or inserts it on the target |
| **Different** | Exists on both sides but differs | Changes the target to match |
| **Only Target** | Exists only on the target | Drops or deletes it from the target |
| **Identical** | Same on both sides | Nothing |

The status chips above the list show the count for each status and filter the list. **Identical** is hidden by default. The search box filters by name.

Names are matched case-sensitively only when both sides are PostgreSQL. Between other engines, `Users` and `users` are the same table.

## Schema mode

Schema mode compares:

- **Tables**: columns, indexes and foreign keys. On PostgreSQL only the selected schema is compared.
- **Views**, **Routines & Triggers**: functions, procedures and triggers, compared by their definition text. Line endings, trailing spaces, blank lines around the definition and a final `;` are ignored.

Filter the list with **All**, **Tables**, **Views** or **Routines**. Select a table to see its **Columns**, **Indexes** and **Foreign Keys** side by side with **Source**, **Target** and **Notes** columns. Select a view or routine to see a line diff of the two definitions.

### What counts as a difference

| Item | Compared on |
|---|---|
| Column | Type (normalized per engine), nullability, default, primary key membership, auto-increment, generated, MySQL `ON UPDATE` |
| Index | Columns and uniqueness. Primary key indexes are left out. An index with the same columns under another name counts as identical. |
| Foreign key | Columns, referenced table and columns, `ON DELETE` and `ON UPDATE` actions |

### Selecting changes

Each change has a checkbox. Defaults after a compare:

- New tables and new views or routines (**Only Source**) are checked.
- Changed views and routines (**Different**) are checked.
- In changed tables, safe changes are checked: adding a column, altering a column, adding an index or foreign key.
- Destructive changes are unchecked: dropping a table, view or routine (**Only Target**), dropping a column, and dropping or recreating an index or foreign key.

Destructive items carry a **DROP** or **RECREATE** pill, and a table that would be dropped carries **DROP TABLE**.

Bulk selection:

| Button | Selects |
|---|---|
| **Safe** | All supported changes that are not destructive |
| **All** | All supported changes, including drops |
| **None** | Nothing |

Clicking a changed table's checkbox clears its items if any are checked. Otherwise it checks the table's safe items, or all of them if the table has only destructive changes.

### Changes Manta will not generate

Some changes are shown but cannot be selected. They carry a **Locked** pill, and its tooltip gives the reason:

| Case | Reason shown |
|---|---|
| New table with a generated column | `Table contains generated column(s) whose expression is unavailable in schema metadata` |
| New or changed generated column | `Generated column expression is unavailable in schema metadata` / `Generated columns cannot be altered (generation expression unavailable)` |
| New primary key or auto-increment column on an existing table | `Adding a primary-key or auto-generated column to an existing table is not supported` |
| Primary key membership changed | `Primary key membership changes on existing tables require manual SQL migration` |
| Auto-increment or identity changed | `Auto-increment / identity changes on existing tables require manual SQL migration` |
| Only the MySQL `ON UPDATE` expression changed | `Standalone MySQL ON UPDATE expression changes require manual SQL migration` |
| Index managed by the engine | `Immutable or engine-managed index cannot be modified automatically` |
| View or routine whose source definition cannot be read | `Object definition is hidden or unavailable on Source` |
| SQLite target: changed column | `SQLite does not support ALTER COLUMN on existing tables` |
| SQLite target: new `NOT NULL` column without a default | `SQLite ADD COLUMN with NOT NULL requires a DEFAULT value` |
| SQLite target: foreign key added or removed on an existing table | `SQLite does not support adding or dropping foreign keys on existing tables` |

The script summary counts these as unsupported.

### Statement order

Manta orders the generated statements so each one can run:

1. Drop triggers, then functions and procedures, then views.
2. Drop changed or removed foreign keys on existing tables.
3. Create new tables, parents before the tables that reference them.
4. Alter existing tables.
5. Add foreign keys, including those held back from step 3 because tables reference each other.
6. Drop tables, children before parents. Manta never uses `CASCADE`.
7. Create or replace views.
8. Create or replace functions and procedures, then triggers.

The **Sync** line in a view or routine's detail shows how it will be changed:

| Status | Statement |
|---|---|
| **Only Source** | `CREATE` |
| **Only Target** | `DROP IF EXISTS` |
| **Different** view | `CREATE OR REPLACE VIEW`, or `DROP + CREATE VIEW` on SQLite |
| **Different** trigger | `DROP + CREATE TRIGGER` |
| **Different** function or procedure | `CREATE OR REPLACE` on PostgreSQL when the source definition uses it, otherwise `DROP + CREATE` |

### Conflicts

Some selections cannot work on their own: creating a table whose referenced parent table is not selected or is marked to be dropped, dropping a table that another table still references, or, on SQLite, creating new tables that reference each other. The **Live SQL** header then shows `<n> conflict(s)` and a banner lists them. Apply Sync stays disabled until you change the selection.

### Engine support for schema sync

Schema sync generates SQL only between databases of the same family:

| Source and target | Schema compare | Schema sync |
|---|---|---|
| PostgreSQL and PostgreSQL | Yes | Yes |
| SQLite and SQLite | Yes | Yes, with the SQLite limits above |
| MySQL or MariaDB and MySQL or MariaDB | Yes | Yes |
| Any other pair | Yes | No |

For other pairs, the result shows `Cross-engine schema comparison (<source> → <target>) is read-only — automated DDL generation and Apply Sync are disabled.` and the Live SQL pane notes `Cross-engine schema sync is read-only; write migration SQL manually`.

## Rows mode

Rows mode compares the data of one table that exists on both sides.

| Control | Notes |
|---|---|
| Table | Tables present on both sides with at least one column in common. Shows `No common tables` when there are none. |
| **Keys** | The columns that identify a row. They default to the target table's primary key, or the source's if the target has none. |
| **WHERE** | Optional filter, applied to both sides. For example `id > 0`. |

Click **Compare Rows** (or **Compare**). If the table has no primary key, pick key columns first: `Table has no primary key — select key column(s) above to compare rows.` A **WHERE** filter that is not a plain read-only condition is refused with `Invalid WHERE filter: ...`.

### How rows are compared

- Manta reads up to 50,000 rows per side, in key order.
- Rows are matched by their key values. A key that appears more than once on a side is left out of the diff and of the sync: `Excluded <n> source and <n> target duplicate key(s) from diff & sync.`
- Only columns present on both sides are compared. The others are listed: `Excluded non-common columns — Source only: ... · Target only: ...`.
- Values are compared by the target column's type, so equal values in different engine representations match. For example `true` and `1` in a boolean or `tinyint(1)` column, or JSON with keys in a different order.
- Hover a changed cell to see `Target (current)` and `Source (incoming)`.

If all rows match, the list says `All compared rows are identical — toggle '= Identical' above to inspect them`.

### Truncated results

When either side has more than 50,000 rows in scope, the result is truncated: `Capped at 50,000 rows per side — Apply Sync is disabled. Add a WHERE filter for complete results.` You can still review and copy the SQL, but not apply it.

### Selecting rows

| Status | Default | Statement |
|---|---|---|
| **Only Source** | Checked | `INSERT` with all writable columns |
| **Different** | Checked | `UPDATE` of the changed columns, by key |
| **Only Target** | Unchecked | `DELETE`, by key |

**Safe** checks inserts and updates. **All** also checks deletes. **None** clears the selection. Generated columns on the target are never written.

### Engine support for row sync

Rows mode compares and syncs across engines: the source and target can be different engines. Values are converted to literals for the target engine. The row script always runs in one transaction.

## The sync script

The **Live SQL** pane at the bottom shows the script as you select changes. Its header reads **Sync Script (\<n\> statements)** and shows the number of destructive statements, any conflicts, and a note:

| Note | When |
|---|---|
| `Runs atomically in one transaction` | Schema sync to PostgreSQL or SQLite, and every row sync |
| `MySQL/MariaDB DDL commits implicitly per statement` | Schema sync to MySQL or MariaDB |

When the script runs in a transaction and has more than one statement, it is shown between `BEGIN;` and `COMMIT;`. The pane previews the first 300 statements. **Copy SQL**, **Open in Query** and **Apply Sync** always use the full script.

The footer summary reads `<n> selected · <n> statements`, plus `<n> unsupported` when some changes are locked. Drag the pane's top edge to resize it, or collapse it.

## Applying the script

You have three ways to use the script:

- **Copy SQL** copies it to the clipboard.
- **Open in Query** (in the footer **⋯** menu) opens it in a query tab on the target database, so you can edit it and run it yourself.
- **Apply Sync…** runs it on the target after a confirmation.

### When Apply Sync is disabled

The button's tooltip gives the reason:

| Message | Cause |
|---|---|
| `Comparison in progress…` | A compare is running |
| `Applying sync…` | A sync is already running |
| `Select a Target connection` / `Select a Target database` | No target |
| `Target is Read-Only` | The target connection is read-only |
| `Cross-engine schema sync disabled` | Schema mode between engine families |
| `Truncated at 50,000 rows — add a WHERE filter to apply sync` | The row comparison was truncated |
| `Resolve validation conflicts before applying sync` | The selection has conflicts |
| `No executable statements selected` | Nothing to run |

### Confirmation

**Apply Sync to Target?** shows the target connection and database, `Statements to execute: <n>`, and the SQL.

- If the script drops or deletes anything: `Includes <n> destructive DROP/DELETE statement(s). Verify before applying.`
- If the target is tagged `prod`, a **Production target confirmation** asks you to type the database name (or the connection name when no database is set): `Type "<name>" to enable Apply Sync:`. The button stays disabled until the name matches.

### Result

Before running, Manta checks every statement against the target's access policy again. Then it runs the script on the target.

- On success: `Applied <n> statements (<n> rows) in <n> ms`, with **Re-compare**. The message closes after 8 seconds. Manta reloads the target's schema.
- On failure: **Sync failed** with the error and one of:
  - `Rolled back — no changes committed.` when the script ran in a transaction.
  - `MySQL/MariaDB DDL commits implicitly per statement — earlier statements may have committed.` for a MySQL or MariaDB schema sync.

  The failure message stays until you close it.

:::caution
A schema sync to MySQL or MariaDB cannot be rolled back. If a statement fails, the statements before it stay applied. Review the script, or run it yourself with **Open in Query**.
:::

## Presets

A preset saves the current setup so you can reload it in one click. It stores the mode, the source and target connection, database and PostgreSQL schema, and in Rows mode the table and key columns. The **WHERE** filter is not saved.

In the header's **⋯** menu:

- **Save current as preset…** asks for a name, for example `Staging → Prod`. Saving under an existing name, ignoring case, replaces that preset. Both endpoints must be set: `Select both Source and Target connections before saving a preset.`
- The saved presets are listed by name and mode. Click one to load it.
- **Delete active preset** removes the loaded one.

If a preset's connection has been deleted, loading it fails with `Preset "<name>": Source connection no longer exists.` (or Target). Presets are saved in `compare_presets.json` in Manta's config folder.
