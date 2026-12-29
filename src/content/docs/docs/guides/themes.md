---
title: Themes and appearance
description: Built-in themes, light and dark mode, custom JSON themes, VS Code theme import, UI scale and font size.
sidebar:
  order: 6
---

Appearance settings are in Settings → **Appearance**. The page has three groups: **Language**, **Theme** and **Text and density**.

## Language

Manta speaks 14 languages: English, Vietnamese, Chinese (Simplified and Traditional), Japanese, Korean, Spanish, Portuguese (Brazil), French, German, Russian, Ukrainian, Turkish and Arabic. It starts in the language of your system. Pick another under **Language**.

SQL, errors from your databases and the `manta` CLI stay in English. Arabic text is translated, but the layout still runs left to right. These docs use the English names of buttons and menus.

## Mode

**Mode** is **System** (default), **Light** or **Dark**.

You pick one theme for the **Dark** slot and one for the **Light** slot. Each row shows the matching themes as tiles, built-in themes first and then your own. Click a tile to make it that slot's pick; the selected tile has an accent border.

| Mode | Theme in use |
|---|---|
| **System** | The Dark pick when the OS is in dark mode, the Light pick otherwise. Manta switches as soon as the OS appearance changes. |
| **Light** | Always the Light pick. |
| **Dark** | Always the Dark pick. |

Picking a tile in the other slot while the mode is fixed switches the mode. For example, clicking a light theme while **Mode** is **Dark** sets the mode to **Light**. In **System** mode a click only changes that slot.

If the saved theme no longer exists, for example because its file was deleted, Manta falls back to **Manta Dark** or **Manta Light**.

### From the command palette

| Action | Effect |
|---|---|
| **Theme: Light**, **Theme: Dark**, **Theme: System** | Set the mode. The current one is marked `current`. |
| **Appearance: Switch Theme…** | Opens Settings → **Appearance**. Shows the active theme's name. |
| **Appearance: Import Theme…** | Opens Settings → **Appearance** and the file picker for [importing a theme](#import-a-vs-code-theme). |

## Built-in themes

Manta ships 14 themes. You cannot change or delete them, but you can edit a copy.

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

Their ids are the names in kebab case, for example `manta-dark`, `one-dark-pro`, `rose-pine` and `solarized-light`.

## Theme editor

Click **Edit theme** under **Your themes** to edit the active theme. Press `Esc` to go back to **Appearance**.

### What you can change

| Field | Description |
|---|---|
| **Name** | The theme's display name. Renaming does not rename the file. |
| **Base** | **Dark** or **Light**. Dark themes fill the Dark slot, light themes the Light slot. |
| Colours | The 12 core colours below. Each has a hex field and a colour picker. |

The hex field takes `#RRGGBB`. When you press `Enter` or leave the field, the short form `#RGB` is also accepted and expanded.

Colours are grouped into three sections:

| Group | Colours |
|---|---|
| **Surfaces** | **Background**, **Secondary Surface**, **Panel**, **Border** |
| **Text & Accent** | **Text**, **Muted Text**, **Accent** |
| **Semantics & SQL Syntax** | **Success**, **Warning**, **Danger**, **SQL Keyword**, **SQL String** |

Changing a core colour also clears the finer [overrides](#overrides) derived from it, so they are recomputed:

| You change | Overrides cleared |
|---|---|
| **Background** or **Secondary Surface** | `sidebar2`, `tabbar`, `terminal_bg`, `zebra`, `thead` |
| **Panel** | `hover`, `selected`, `zebra`, `thead`, `popover`, `grid_line`, `terminal_bg` |
| **Border** | `grid_line`, `popover_border` |
| **Accent** | `accent_fill` |

SQL syntax overrides and terminal ANSI colours are kept.

### Live preview and contrast badges

**Live Preview** shows a sample sidebar, grid and SQL snippet in the edited colours. The whole app also repaints with them while the editor is open.

Three badges show a contrast ratio, for example `Text/Panel 7.2:1 AA`:

| Badge | Measures |
|---|---|
| `Text/Panel` | Text on the panel |
| `Muted/Selected` | Muted text on a selected row |
| `Accent/OnAccent` | Text on an accent-filled button |

A badge ends in `AA` when the ratio is at least 4.5:1 and `Low` otherwise. A `Low` badge is a warning only; the theme still saves.

### Saving

Changes save as you make them, about 300 ms after the last edit, and the edited theme becomes the active one.

- **Custom theme**: the theme's own file is updated.
- **Built-in theme**: nothing is written until you change something. The first change saves a copy and selects it. The copy is named `<Name> (custom)`, unless you already renamed it. The built-in stays as it was.

### Actions

| Button | Effect |
|---|---|
| **Revert to when opened** | Restores the theme as it was when you opened the editor. For a copy of a built-in, the copy is deleted and the built-in is selected again. Disabled when there is nothing to revert. |
| **Duplicate** | Saves the current theme, then creates and opens a copy named `<Name> Copy`. |
| **Export…** | Saves the theme as a JSON file. The suggested file name is the theme's name in kebab case with `.json`. The dialog starts in the custom themes folder when that folder exists. |
| **Delete theme** | Only for a saved custom theme. Asks `Delete "<name>"? This removes its file.` and then returns to **Appearance**. A slot that used the theme falls back to **Manta Dark** or **Manta Light**. |

## Import a VS Code theme

Click **Import VS Code theme**, or run **Appearance: Import Theme…** from the command palette, and pick a file. Manta accepts:

- a VS Code colour theme
- a theme exported from Manta

Both may be JSONC: `//` and `/* */` comments, trailing commas and a UTF-8 BOM are fine.

The imported theme is saved to the custom themes folder and activated in its slot. A banner shows `Imported "<name>" and activated it.` with **Edit in Theme Editor** to open it.

The name comes from the file's `name` field, or the file name if there is none. The id is made from the name in kebab case. If that id is taken by a built-in or another custom theme, `-2`, `-3` and so on are appended.

Import fails with a message when the file is not valid JSON or JSONC, when its root is not an object, or when it has neither a Manta `core` object nor VS Code `colors` or `tokenColors`.

### Light or dark

A VS Code theme is dark or light according to its `type` field: `dark` and `hcDark` are dark, `light` and `hcLight` are light. Without a usable `type`, Manta checks the brightness of `editor.background`, `background` or `sideBar.background`. With none of these, the theme is dark.

### Colour mapping

Manta reads the theme's `colors` object. For each colour, the first key found is used. Translucent `#RGBA` and `#RRGGBBAA` values are blended over the colour beneath them, usually the editor background. Fully transparent values are skipped. If no key is found, the fallback applies.

| Manta colour | VS Code keys, in order | Fallback |
|---|---|---|
| **Panel** | `editor.background` | Manta Dark or Manta Light |
| **Secondary Surface** | `sideBar.background`, `activityBar.background` | Derived from the panel |
| **Background** | `titleBar.activeBackground`, `activityBar.background`, `sideBar.background` | The panel |
| **Text** | `editor.foreground`, `foreground`, then the default `tokenColors` foreground | Manta default |
| **Border** | `panel.border`, `sideBar.border`, `editorGroup.border` | Derived from panel and text |
| **Muted Text** | `descriptionForeground`, `tab.inactiveForeground`, `editorLineNumber.foreground` | Derived from text and panel |
| **Accent** | `button.background`, `focusBorder`, `textLink.foreground`, `activityBarBadge.background` | Manta default |
| **Success** | `gitDecoration.addedResourceForeground`, `terminal.ansiGreen` | Manta default |
| **Warning** | `editorWarning.foreground`, `terminal.ansiYellow` | Manta default |
| **Danger** | `editorError.foreground`, `terminal.ansiRed` | Manta default |
| `tabbar` | `editorGroupHeader.tabsBackground`, `tab.inactiveBackground` | Secondary Surface |
| `selected` | `list.activeSelectionBackground`, `list.inactiveSelectionBackground` | Derived |
| `hover` | `list.hoverBackground` | Derived |
| `popover` | `editorWidget.background`, `menu.background` | Derived |
| `terminal_bg` | `terminal.background`, `panel.background` | Derived |
| `terminal_ansi` | `terminal.ansiBlack` to `terminal.ansiBrightWhite` (16 keys) | Manta's terminal colours for any missing key. With none of the 16 keys, derived as in [Overrides](#overrides). |

"Manta default" means the colour of Manta Dark or Manta Light, matching the theme's kind.

### SQL syntax colours

SQL colours come from the theme's `tokenColors` rules. Manta scores each rule's scopes for each token and keeps the best match; on a tie the later rule wins.

| Manta token | Matching scopes |
|---|---|
| **SQL Keyword** | `keyword`, `storage` and their sub-scopes, but not `keyword.operator` |
| **SQL String** | `string` and its sub-scopes |
| `sql_comment` | `comment` and its sub-scopes |
| `sql_number` | `constant.numeric`, `constant` |
| `sql_function` | `entity.name.function`, `support.function` and their sub-scopes |
| `sql_type` | `entity.name.type`, `support.type`, `entity.name.class`, `support.class` |
| `sql_operator` | `keyword.operator` |

A rule without a `scope` gives the default text colour. Manta uses it for **Text** when `colors` has no `editor.foreground` or `foreground`.

### Contrast adjustment

For VS Code themes, Manta raises **Text**, **Muted Text**, **Success**, **Warning** and **Danger** to at least 4.5:1 contrast against the panel if needed. Where possible, **Text** is also raised against the selected-row, sidebar and background colours, and **Muted Text** against the selected-row colour. Themes exported from Manta keep their colours; only the id is made again from the name.

:::note
Manta reads one file. A VS Code theme that pulls in another file with `include` is imported without the included colours.
:::

## Custom JSON themes

Custom themes are JSON files in the `themes` folder next to `ui.json`, one file per theme, named `<id>.json`. Imported, edited, duplicated and copied themes are all saved there.

| OS | Folder |
|---|---|
| Linux | `~/.config/manta/themes/` |
| macOS | `~/Library/Application Support/manta/themes/` |
| Windows | `%APPDATA%\manta\themes\` |

Settings → **Data** shows the exact folder on your system under **Custom Themes**.

Files are loaded at startup, sorted by name. A file you add or change by hand while Manta is running is picked up at the next start. To load one right away, import it instead.

### File format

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

| Field | Required | Description |
|---|---|---|
| `id` | Yes | Unique id, used as the file name. If it is empty or contains `/`, `\` or `..`, Manta makes one from `name`. |
| `name` | Yes | Display name. |
| `kind` | Yes | `dark` or `light`. Sets which slot the theme appears in. |
| `core` | Yes | All 12 core colours. |
| `overrides` | No | Finer colours. Any key left out is derived from `core`. |
| `built_in` | No | Ignored. Files in this folder are always custom themes. |

:::caution
Colours in a Manta theme file are decimal integers of the `0xRRGGBB` value, not `"#hex"` strings. For example `#1E1E2E` is `1973806`. A file with hex strings does not load. To start from hex colours, import a VS Code theme or export an existing theme from the editor.
:::

Files in this folder are read as strict JSON. Comments and trailing commas make the file fail to load; use **Import VS Code theme** for JSONC.

### Core colours

| Key | Editor label | Used for |
|---|---|---|
| `bg` | **Background** | Window background |
| `sidebar` | **Secondary Surface** | Sidebar and other secondary surfaces |
| `panel` | **Panel** | Editor, grid and dialog surfaces |
| `border` | **Border** | Borders |
| `text` | **Text** | Main text |
| `muted` | **Muted Text** | Secondary text |
| `accent` | **Accent** | Selection, focus and primary buttons |
| `success` | **Success** | Success states |
| `warning` | **Warning** | Warnings |
| `danger` | **Danger** | Errors and destructive actions |
| `sql_keyword` | **SQL Keyword** | SQL keywords |
| `sql_string` | **SQL String** | SQL strings |

### Overrides

All overrides are optional. When one is missing, Manta derives it as shown.

| Key | Used for | Derived from |
|---|---|---|
| `sidebar2` | Second sidebar shade | Secondary Surface and Background |
| `tabbar` | Tab bar | Secondary Surface and Background |
| `terminal_bg` | Agent terminal background | Background and Panel |
| `grid_line` | Grid lines | Border and Panel |
| `accent_fill` | Accent-filled buttons | Accent, darkened until text on it reaches 4.5:1 |
| `selected` | Selected rows and items | Panel tinted toward Text |
| `hover` | Hovered rows and items | Panel tinted toward Text |
| `zebra` | Alternate row stripes | Panel and Background |
| `thead` | Table headers | Panel and Secondary Surface |
| `popover` | Popovers | Panel (tinted slightly toward Text in dark themes) |
| `popover_border` | Popover borders | Border tinted toward Text |
| `sql_comment` | SQL comments (italic) | Muted Text |
| `sql_number` | SQL numbers, booleans, constants | Warning |
| `sql_function` | SQL functions | Accent |
| `sql_type` | SQL types | A mix of SQL Keyword and Success |
| `sql_operator` | SQL operators | SQL Keyword |
| `terminal_ansi` | The 16 terminal ANSI colours, as `[r, g, b]` arrays of 0–255 | Manta's terminal colours, with red, green, yellow, blue, magenta and cyan taken from Danger, Success, Warning, SQL Keyword, Accent and SQL String |

`terminal_ansi` is in ANSI order: black, red, green, yellow, blue, magenta, cyan, white, then the eight bright variants. Unknown keys in `overrides` are ignored.

### Ids and errors

- If an `id` clashes with a built-in theme, `-custom` is appended, for example `dracula-custom`.
- If two files have the same id, the later one gets `-2`, `-3` and so on. Ids are compared without regard to case.
- Files without a `.json` extension are ignored.
- Unreadable and invalid files are skipped and logged. The other themes still load.

## UI scale

**UI scale** has five steps: 90, 100 (default), 110, 120 and 130 %. It scales the sidebar, tabs, dialogs and menus. Use the stepper or **Reset** in Settings, or the shortcuts:

| Action | Linux / Windows | macOS |
|---|---|---|
| Zoom in | `Ctrl+=` or `Ctrl++` | `Cmd+=` or `Cmd++` |
| Zoom out | `Ctrl+-` | `Cmd+-` |
| Reset to 100 % | `Ctrl+0` | `Cmd+0` |

The palette has the same actions: **Zoom In (UI Scale)**, **Zoom Out (UI Scale)** and **Reset UI Scale (100%)**.

## Fonts and density

Manta embeds Geist for the interface and JetBrains Mono for code and data. There is no font family setting. If the embedded fonts cannot be loaded, Manta uses system fonts.

| Setting | Values | Applies to |
|---|---|---|
| **Data and code font size** | 12 to 18 px in 1 px steps, default 14 px. **Reset** returns to 14 px. | Data grid, SQL editor, cell inspector, agent terminal |
| **Grid density** | **Standard** (default) or **Compact** | Row height in tables and query results. Compact rows are shorter and their text is 1 px smaller. |

**Toggle Compact Grid Density** in the command palette switches density without opening Settings.

## Where settings are stored

Appearance settings are saved in `ui.json` in Manta's config folder, together with other UI preferences such as shortcut overrides, the Vim mode flag, grid page size and history options.

| OS | File |
|---|---|
| Linux | `~/.config/manta/ui.json` |
| macOS | `~/Library/Application Support/manta/ui.json` |
| Windows | `%APPDATA%\manta\ui.json` |

Settings → **Data** lists the exact path under **UI Preferences**. The appearance keys are `theme` (`system`, `light` or `dark`), `dark_theme_id`, `light_theme_id`, `ui_scale`, `mono_font_size` and `grid_density`.
