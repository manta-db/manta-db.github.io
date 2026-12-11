---
title: Keyboard shortcuts
description: Default keyboard shortcuts in Manta on Linux, Windows and macOS, and how to change them.
sidebar:
  order: 3
---

Open the full list in the app with **Keyboard Shortcuts** (`Ctrl+/` on Linux and Windows, `Cmd+/` on macOS). Some shortcuts use `Ctrl` on every OS, including macOS. The tables show the exact key for each.

## Workspace

| Action | Linux / Windows | macOS |
|---|---|---|
| Command palette | `Ctrl+K` or `Ctrl+Shift+P` | `Ctrl+K` or `Ctrl+Shift+P` |
| Open table | `Ctrl+O` | `Ctrl+O` |
| New query | `Ctrl+N` | `Ctrl+N` |
| Open Approvals | `Ctrl+Shift+A` | `Ctrl+Shift+A` |
| Toggle explorer (sidebar) | `Ctrl+B` | `Ctrl+B` |
| Toggle right dock | `Ctrl+Shift+B` | `Ctrl+Shift+B` |
| Close pane | `Ctrl+W` | `Ctrl+W` |
| Export data | `Ctrl+Shift+X` | `Cmd+Shift+X` |
| Import file | `Ctrl+Shift+I` | `Cmd+Shift+I` |
| ER diagram | `Ctrl+Shift+D` | `Cmd+Shift+D` |
| Compare & Sync | `Ctrl+Shift+Y` | `Cmd+Shift+Y` |
| Settings | `Ctrl+,` | `Cmd+,` |
| Keyboard shortcuts | `Ctrl+/` | `Cmd+/` |
| Zoom in (UI scale) | `Ctrl+=` or `Ctrl++` | `Cmd+=` or `Cmd++` |
| Zoom out (UI scale) | `Ctrl+-` | `Cmd+-` |
| Reset UI scale (100%) | `Ctrl+0` | `Cmd+0` |
| Close overlay or dialog | `Esc` | `Esc` |

## Tabs, panes and agents

| Action | Linux / Windows | macOS |
|---|---|---|
| New tab | `Ctrl+Shift+T` | `Cmd+T` |
| Split right | `Ctrl+Shift+O` | `Cmd+D` |
| Split down | `Ctrl+Shift+J` | `Cmd+Shift+J` |
| Close tab | `Ctrl+Shift+W` | `Cmd+Shift+W` |
| Zoom pane | `Ctrl+Shift+M` | `Cmd+Shift+M` |
| Select tab 1 to 9 | `Ctrl+1` … `Ctrl+9` | `Cmd+1` … `Cmd+9` |
| Next tab | `Ctrl+Tab`, `Ctrl+PageDown` or `Alt+]` | `Ctrl+Tab`, `Ctrl+PageDown` or `Option+]` |
| Previous tab | `Ctrl+Shift+Tab`, `Ctrl+PageUp` or `Alt+[` | `Ctrl+Shift+Tab`, `Ctrl+PageUp` or `Option+[` |
| Rename tab | `F2` | `F2` |
| Focus pane left / down / up / right | `Alt+H` / `Alt+J` / `Alt+K` / `Alt+L` | `Option+H` / `Option+J` / `Option+K` / `Option+L` |
| Focus pane left / right | `Alt+Left` / `Alt+Right` | `Option+Left` / `Option+Right` |
| Swap pane left / down / up / right | `Alt+Shift+H` / `J` / `K` / `L` | `Option+Shift+H` / `J` / `K` / `L` |
| Next agent | `Alt+Down` | `Option+Down` |
| Previous agent | `Alt+Up` | `Option+Up` |

New tab, split right and split down open the **+** menu so you can choose what to open there, including an agent.

## Agent terminals

When an agent terminal has focus, most keys go to the agent. These Manta shortcuts still work there:

- `Ctrl+Shift` with `A`, `B`, `P`, `T`, `O`, `J`, `W` or `M`
- zoom in, zoom out and reset UI scale
- select tab 1 to 9, next tab and previous tab
- focus, swap and agent navigation with `Alt` (`Option` on macOS)
- on macOS: `Cmd+T`, `Cmd+D`, `Cmd+Shift+J`, `Cmd+Shift+W` and `Cmd+Shift+M`

`Ctrl+W` (close pane) does not apply inside an agent terminal.

## SQL editor

| Action | Linux / Windows | macOS |
|---|---|---|
| Run query (selection, or the statement at the cursor) | `Ctrl+Enter` | `Cmd+Enter` |
| Run all queries | `Ctrl+Shift+Enter` | `Cmd+Shift+Enter` |
| Save query | `Ctrl+S` | `Cmd+S` |
| Format SQL | `Ctrl+Shift+L` | `Cmd+Shift+L` |
| Explain | `Ctrl+E` | `Cmd+E` |
| Explain analyze | `Ctrl+Shift+E` | `Cmd+Shift+E` |
| Toggle query history | `Ctrl+Shift+H` | `Cmd+Y` |

In the history list: `Enter` opens an entry, `Delete` deletes it (also `Cmd+Backspace` on macOS), and `Ctrl+C` / `Cmd+C` copies it.

## Data grid

| Action | Linux / Windows | macOS | Where |
|---|---|---|---|
| Move between cells | Arrow keys | Arrow keys | Table and query results |
| Toggle cell inspector | `Space` | `Space` | Table and query results |
| Copy cell or selected rows | `Ctrl+C` | `Cmd+C` | Table and query results |
| Find and replace | `Ctrl+F` | `Cmd+F` | Table |
| Find | `Ctrl+F` | `Cmd+F` | Query results |
| Commit staged edits | `Ctrl+S` | `Cmd+S` | Table and cell inspector |
| Undo staged edit | `Ctrl+Z` | `Cmd+Z` | Table |
| Delete selected rows | `Delete` | `Delete` or `Cmd+Backspace` | Table |
| Peek foreign key | `Ctrl+Enter` | `Cmd+Enter` | Table |
| Peek foreign key | `Alt+Enter` | `Option+Enter` | Query results |

Shift-click selects a range of rows. `Ctrl`-click (`Cmd`-click on macOS) toggles a row.

## ER diagram

| Action | Linux / Windows | macOS |
|---|---|---|
| Refresh | `Ctrl+R` | `Cmd+R` |

## Change a shortcut

1. Open **Keyboard Shortcuts**.
2. Click the row you want to change. It shows `Press keys… (Esc to cancel)`.
3. Press the new chord. It must use `Ctrl`, `Cmd` or `Alt`, or be a function key `F1` to `F12`.

If the chord is already used, the dialog warns that the new binding takes priority. Use **Reset to default** on a row, or **Reset defaults** for all. Changes apply immediately.

A few keys cannot be rebound: `Esc`, arrow-key navigation, `Space`, copy, delete rows, and the query-result foreign key peek.

Overrides are saved in `ui.json` under `shortcut_overrides`. A custom chord replaces every default chord for that action.

## Vim mode

The SQL editor has an optional Vim mode with Normal, Insert and Visual modes. Turn it on with **Vim Mode** in the query tab's **…** menu. Click the `VIM` badge or use the same menu item to turn it off. Chords with `Ctrl`, `Cmd` or `Alt` bypass Vim mode.
