---
title: Themes and appearance
description: Built-in themes, light and dark mode, custom JSON themes, VS Code theme import, UI scale and font size.
sidebar:
  order: 6
---

Appearance settings are in Settings → **Appearance**.

## Mode

**Mode** is **System** (default), **Light** or **Dark**. You pick one dark theme and one light theme. In System mode Manta switches between them when the OS appearance changes.

From the command palette: **Theme: Light**, **Theme: Dark**, **Theme: System** and **Appearance: Switch Theme…**.

## Built-in themes

Manta ships 14 themes.

| Dark | Light |
|---|---|
| Manta Dark (default) | Manta Light (default) |
| Catppuccin Mocha | Catppuccin Latte |
| Tokyo Night | GitHub Light |
| Dracula | Solarized Light |
| One Dark Pro | Gruvbox Light |
| Nord | |
| Gruvbox Dark | |
| Rosé Pine | |
| GitHub Dark | |

## Theme editor

Click **Edit theme** to open the theme editor. Colours are grouped into **Surfaces**, **Text & Accent**, and **Semantics & SQL Syntax**. Changes save as you make them. Editing a built-in theme saves your changes as a copy.

The preview shows contrast badges for text on panel, muted text on selection, and text on accent. A badge reads `AA` when the ratio is at least 4.5:1 and `Low` otherwise.

The editor also has **Revert to when opened**, **Duplicate**, **Export…** and **Delete theme**.

## Import a VS Code theme

Click **Import VS Code theme**, or run **Appearance: Import Theme…** from the command palette, and pick a `.json` file. Manta accepts:

- a VS Code colour theme (JSONC with comments and trailing commas is fine)
- a theme exported from Manta

The imported theme is saved and activated. Manta maps VS Code workbench colours (editor, sidebar, title bar, lists, terminal ANSI colours and others) to its own, and picks SQL syntax colours from the theme's `tokenColors`. For VS Code themes, Manta raises text, muted, success, warning and danger colours to at least 4.5:1 contrast against the panel if needed.

The theme is light or dark according to its `type`, or the background brightness if `type` is missing.

## Custom JSON themes

Custom themes are JSON files in the `themes` folder of Manta's config directory, one file per theme. On Linux that is `~/.config/manta/themes/`. Settings → **Data** shows the exact folder on your system under **Custom Themes**. Files are loaded at startup.

```json
{
  "id": "my-theme",
  "name": "My Theme",
  "kind": "dark",
  "core": {
    "bg": 1447448, "sidebar": 1908000, "panel": 2105379, "border": 3026483,
    "text": 15132392, "muted": 9671577, "accent": 14251863,
    "success": 2278750, "warning": 15905866, "danger": 16281969,
    "sql_keyword": 6333946, "sql_string": 4906624
  },
  "overrides": { "sql_comment": 7434618 }
}
```

- `kind` is `dark` or `light`.
- `core` needs all 12 keys shown above.
- `overrides` is optional. Keys: `sidebar2`, `tabbar`, `terminal_bg`, `grid_line`, `accent_fill`, `selected`, `hover`, `zebra`, `thead`, `popover`, `popover_border`, `sql_comment`, `sql_number`, `sql_function`, `sql_type`, `sql_operator`, and `terminal_ansi` (16 `[r, g, b]` arrays).

:::caution
Colours in a Manta theme file are decimal integers of the `0xRRGGBB` value, not `"#hex"` strings. A file with hex strings does not load. To start from hex colours, import a VS Code theme or export an existing theme from the editor.
:::

If an `id` clashes with a built-in theme, `-custom` is appended. Duplicate ids get `-2`, `-3` and so on. Unreadable files are skipped.

## UI scale

**UI scale** has five steps: 90, 100, 110, 120 and 130 %. It scales the sidebar, tabs, dialogs and menus.

| Action | Linux / Windows | macOS |
|---|---|---|
| Zoom in | `Ctrl+=` | `Cmd+=` |
| Zoom out | `Ctrl+-` | `Cmd+-` |
| Reset to 100 % | `Ctrl+0` | `Cmd+0` |

## Fonts and density

Manta embeds Geist for the interface and JetBrains Mono for code and data. There is no font family setting.

- **Data and code font size**: 12 to 18 px, default 14 px. Applies to the data grid, SQL editor, cell inspector and agent terminal.
- **Grid density**: **Standard** or **Compact**.

## Where settings are stored

Appearance settings, shortcut overrides and the Vim mode flag are saved in `ui.json` in Manta's config directory (`~/.config/manta/ui.json` on Linux). Settings → **Data** lists the exact path under **UI Preferences**.
