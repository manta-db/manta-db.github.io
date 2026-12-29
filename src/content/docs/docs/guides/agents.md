---
title: Agents
description: Launch your own coding agent CLI beside a database, and see what Manta wires into its session.
sidebar:
  order: 2
---

Manta does not ship its own agent. It runs the agent CLI you already use in a terminal tab beside your tables, and connects it to the active database through the `manta` CLI and MCP server. Every agent session is bound to one connection and one database.

## Supported agents

| Agent | Command Manta looks for | Multiple accounts | Usage meter |
|---|---|---|---|
| Claude Code | `claude` | Yes | Yes |
| Codex | `codex` | Yes | Yes |
| Gemini CLI | `gemini` | Yes | No |
| OpenCode | `opencode` | Yes | No |
| Antigravity | `agy`, then `antigravity` | No | Yes |
| Cursor Agent | `cursor-agent` | No | No |
| Aider | `aider` | No | No |
| Goose | `goose` | Yes | No |
| Devin | `devin` | Yes | No |
| Pi | `pi` | No | No |

You can also save [custom CLI profiles](#custom-cli-profiles) for other CLIs, or run a one-off custom command from the **+** menu.

### Detection

Manta looks for each command in these places, in order:

1. The `PATH` that Manta itself was started with.
2. On Linux and macOS, the `PATH` of your login shell (`$SHELL -lc`). Manta waits at most 1.5 seconds for it.
3. Common install folders that exist on your machine:
   - Linux and macOS: `~/.local/bin`, `~/.cargo/bin`, `~/.bun/bin`, `~/.volta/bin`, `~/.opencode/bin`, `~/.amp/bin`, mise and asdf shims, `~/.fnm/aliases/default/bin`, `~/.gemini/antigravity-cli/bin`, and the nvm Node `bin` folders.
   - macOS: `/opt/homebrew/bin`, `/opt/homebrew/sbin`, `/usr/local/bin`.
   - Linux: `/home/linuxbrew/.linuxbrew/bin`, `/snap/bin`, `/usr/local/bin`, `/usr/bin`.
   - Windows: `%APPDATA%\npm`, `.local\bin`, `.bun\bin`, `.cargo\bin`, `scoop\shims` and `.opencode\bin` in your profile, WinGet links, and the `claude`, `cursor` and `opencode` folders under `%LOCALAPPDATA%\Programs`.

On Unix, a file only counts if it is executable. On Windows, Manta tries `.exe`, `.cmd`, `.bat` and `.com` in that order, and runs `.cmd` and `.bat` shims through the command interpreter.

If you set a **Program** path for an agent in Settings, Manta checks only that path.

Detection runs in the background when Manta starts. **Refresh** in Settings → **Agents** runs it again, including the login shell probe. Changing an agent's settings re-checks the binaries without the shell probe.

## Launch an agent

An agent always launches for the active workspace: the connection and database you have open. Agent launch actions only appear while a database is open.

### From the + menu

Click **+** in the tab row. Below the workspace entries, the menu lists every enabled agent that Manta found, followed by enabled custom profiles. The default agent is moved to the top of that list if it is installed. Type in **Search…** to filter the menu by label.

If no agent is installed, the menu shows **Claude Code** and **Codex** as disabled entries marked `not found`, then **Configure AI Agents…**, which opens Settings → **Agents**.

The last entry is always **Custom command**. It opens a field where you type a command line, for example `aider --model sonnet`, and **Open as tab** starts it. Quotes are respected. A command with an unclosed quote shows `Invalid custom command: …` and does not start.

### From the command palette

The palette has a **Launch &lt;agent name&gt;** action for each installed, enabled agent and custom profile, and **Configure AI Agents…**.

### Next to the focused pane

Open the **+** menu with a split shortcut to place the new tab beside the focused pane. The menu header then reads **Open Right of Focused Pane** or **Open Below Focused Pane**. See [Keyboard shortcuts](/docs/reference/shortcuts/).

### Several agents on one database

You can run several agents on the same database, of the same or different kinds. Each gets its own session, token and session folder. Repeated names are numbered: `Claude Code`, `Claude Code 2`, and so on. Closing one tab never affects another.

:::caution
Agents reach the database through the `manta` binary that sits next to `manta-app`. If it is missing, the agent pane header shows ``manta` CLI not found — build it with `cargo build -p manta-cli` ``, no MCP config is written, and the agent cannot reach the database. See [Install](/docs/start/install/).
:::

### Copy and paste in the terminal

Selecting text with the mouse copies it when you release the button. Right-click copies the selection and clears it. With nothing selected, right-click pastes the clipboard, as in Windows Terminal.

### When a launch fails

Manta shows a banner such as `Could not launch <agent>: <reason>` or `Could not start <agent>: <reason>`. If the local bridge did not start, the banner reads `Agent bridge unavailable: <reason>`. A failed launch revokes the token it was given and removes its session folder.

## What Manta wires into the session

### Environment

| Variable | Value |
|---|---|
| `MANTA_SOCKET` | The local bridge endpoint |
| `MANTA_TOKEN` | A random 256-bit token for this session only |
| `MANTA_CONNECTION` | Connection id |
| `MANTA_DATABASE` | Database name |
| `MANTA_ENGINE` | Engine, for example `Postgres`, `MySql`, `MariaDb`, `Sqlite`, `MsSql`, `ClickHouse`, `DuckDb`, `Snowflake`, `BigQuery`, `MongoDb`, `Redis`, `Valkey`, `KeyDb` or `Dragonfly` |
| `MANTA_MODE` | Access mode at launch: `ReadOnly`, `ApprovalRequired` or `AutoApprove` |
| `MANTA_SKILL_FILE` | Path of the instructions file |
| `MANTA_MCP_CONFIG` | Path of the session's `mcp.json` (only when the `manta` binary is present) |
| `PATH` | The folder of the `manta` binary first, then the agent's own folder, then the detection folders |

Any `MANTA_*` variable in Manta's own environment is removed before the agent starts. When you use a separate [account](#accounts), its config folder variable is added too. An account can never override a `MANTA_*` variable or `PATH`.

### Instructions

Manta writes an instructions file for each session. It tells the agent to:

- use only the `manta` CLI, and never look for credentials or connect directly,
- run `manta status` first, and `manta schema [object]` before writing queries,
- read with `manta query`, optionally with `--limit N` or `--open-tab`, and open objects for you with `manta open <table>`,
- send every write through `manta mutate` with `--reason` and a read-only `--preview`,
- wait with `manta wait <id>` after exit code `3`, and never resend the same `manta mutate`.

It explains each exit code (`0` to `4`), and adds the active engine, database and access mode. It ends with notes for the engine's dialect, for example double quotes on PostgreSQL and SQLite, backticks on MySQL and MariaDB, `SELECT TOP (N)` on SQL Server, partition keys and `LIMIT` on ClickHouse, MQL with strict JSON on MongoDB, and one Redis command per call without `SELECT <db>`. See [Agent CLI](/docs/reference/agent-cli/) and [Approvals](/docs/guides/approvals/).

### Per-agent wiring

| Agent | Instructions | MCP server | Status hooks |
|---|---|---|---|
| Claude Code | `--append-system-prompt-file` | `--mcp-config` with the session's `mcp.json` | Yes, through `--settings` |
| Codex | `-c developer_instructions=...` | `-c mcp_servers.manta...` | Turn end, through `-c notify=[...]` |
| OpenCode | `OPENCODE_CONFIG_CONTENT` (`instructions`) | Same variable (`mcp`) | No |
| Gemini CLI | `GEMINI_SYSTEM_MD` | `MANTA_MCP_CONFIG` only | No |
| Antigravity | `--add-dir` with the session folder | `MANTA_MCP_CONFIG` only | No |
| Aider | `--read` | `MANTA_MCP_CONFIG` only | No |
| Pi | `--append-system-prompt` | `MANTA_MCP_CONFIG` only | No |
| Cursor Agent, Goose, Devin | Environment variables only | `MANTA_MCP_CONFIG` only | No |

For agents without a flag, add `{{skill_file}}` or `{{mcp_config}}` to **Extra arguments** in Settings → **Agents**.

The MCP server Manta registers is named `manta`. It runs `manta mcp` with this session's `MANTA_SOCKET` and `MANTA_TOKEN`, so it has the same scope as the CLI.

#### Claude Code

Claude Code gets a session settings file through `--settings`. It holds hooks that report status to Manta (prompt submitted, tool use, permission prompt and stop), and a `statusLine` command that records Claude's quota for the [usage meter](#usage-meters). These settings are only added when the `manta` binary is present. Your own Claude settings files are not changed.

#### Codex

Codex gets a `notify` command that tells Manta when a turn ends and which thread it ran. Manta reads your Codex `config.toml` (from the account's `CODEX_HOME`, or `CODEX_HOME`, or `~/.codex`) without changing it. If you already have a `notify` command, Manta runs yours after its own. If that file cannot be read, Manta adds no `notify`, and Codex status comes from the terminal title only.

### Session files stay out of your repository

Manta writes these files to a private session folder in its own data directory (`sessions/<session id>/`), not to your project:

- `MANTA_SKILL.md`, the instructions, with copies named `AGENTS.md` and `CLAUDE.md`,
- `mcp.json`, when the `manta` binary is present,
- `claude-settings.json`, for Claude Code.

On Linux and macOS the folder is readable only by you. It is deleted when the agent exits or its tab closes, and leftovers are removed the next time Manta starts. The agent itself can still edit files in its working directory.

### Working directory

| Situation | Working directory | Pane header |
|---|---|---|
| **Project repo path** set on the connection | That folder | `repo` |
| No project repo path | A scratch folder in Manta's data directory, one per connection and database | `scratch` |
| Restored tab | The folder it used before, if it still exists | Same as before |

Hover the folder chip in the pane header to see the full path. Set the project repo path in the connection form. See [Connections](/docs/guides/connections/).

### Pane header

Besides the folder chip, an agent pane header shows:

- the account in use, for agents with [multiple accounts](#accounts),
- the connection's access mode,
- the connection's environment colour,
- the missing CLI warning, if the `manta` binary is not found.

After the agent exits, the tab label reads `<name> — exited` or `<name> — exited (code N)`.

### Scope

The session token is bound to one connection and one database. The bridge refuses any request that tries to target another connection or database, with `worktree-scoped token cannot override connection or database`. A session token cannot list other connections or databases.

Edits to the connection's name, environment tag, access mode and agent query timeout reach running sessions on their next request, and apply to writes that have not run yet. `MANTA_MODE` and the access mode written in the instructions keep their launch values.

### Token lifecycle

| Event | What happens |
|---|---|
| Launch | Manta issues a new token for the session. |
| Agent process exits | The token is revoked, pending approvals of the session are cancelled, and the session folder is deleted. The tab stays open, marked as exited. |
| Tab closed | Same as above, and the tab is removed. |
| Manta quits | Tokens exist only in memory, so none survive a restart. |

## Agent status

Manta tracks each agent's state and shows it in the sidebar's **Agents** section and on the pane.

| State | Meaning |
|---|---|
| **Needs you** | A write from this agent is waiting in Approvals, or Claude Code is showing a permission prompt. |
| **Done** | The agent finished working while you were not looking at it. |
| **Working** | The agent is busy. |
| **Idle** | The agent is waiting for input. |
| **Exited** | The agent process has ended. |

How the state is detected:

- **Claude Code** reports working, needs you and idle through its session hooks.
- **Codex** reports idle when a turn ends. Working comes from its terminal title.
- **Other agents and custom profiles** are tracked from their terminal title: a changing spinner mark, or a working mark such as `✦ Working` (Gemini CLI) or `[ ! ]` and `[ . ]` (Codex).

Details:

- A pending approval always shows **Needs you**, even after the agent has exited.
- Typing into the agent clears a **Needs you** that came from a Claude Code permission prompt.
- **Done** turns back into **Idle** once the agent's pane has been visible for about 1.5 seconds while the Manta window is focused and Settings is closed.
- If Claude Code hooks are disabled in your own Claude settings, Manta falls back to the terminal title until the first hook arrives.

### The Agents section

The sidebar section is titled **Agents** with a count, or shows `No agents running`. Agents are grouped under **Needs you**, **Done**, **Working**, **Idle** and **Exited**. Click a row to go to that agent. Ctrl-click (Cmd-click on macOS) a row of an agent in the open database whose pane is not visible to peek at it without leaving your current pane.

## Restored sessions

Open agent tabs come back after Manta restarts. A restored tab does not start until you switch to its database. It then starts in the same working directory, with the same account if that account still exists. While it starts, its pane shows `Resuming <name>…`.

| Agent | On restore |
|---|---|
| Claude Code | Resumes the same conversation (`--resume`) if its transcript still exists in the account's config folder. Otherwise it starts a new conversation. |
| Codex | Resumes its thread (`codex resume <id>`) if Codex reported a thread id before. Otherwise it starts a new session. |
| Pi | Resumes from a session file Manta keeps for it in its data directory. |
| Other built-in agents | Start a new session. |
| Custom profiles and custom commands | Start a new session. Manta shows `<name> started a new session (custom agents can't resume).` |

For Codex without a thread id and for the other built-in agents, Manta shows `Previous <agent> conversation could not be resumed; started a new one.` The same happens if the account the tab used was removed: the tab starts a new session with the agent's current account.

If a restored tab fails to start, its pane shows `Couldn't resume <name>: <error>` with **Retry**.

:::note
If you pass your own session flag to Claude Code in **Extra arguments** (`--continue`, `-c`, `--resume`, `-r` or `--session-id`), Manta does not add its own.
:::

Pi session files that no restored tab uses are deleted after 7 days without changes.

## Agent settings

Open Settings → **Agents**.

### New agents

**Default agent** sets which agent opens first from **+** and when launching an agent tab. Without a default it reads **Auto (first installed)**.

**Permissions** sets what every agent may do without asking you. This is the agent's own tool-permission preset. It is separate from the connection's [access policy](/docs/guides/approvals/): database writes still wait for your approval. Each agent can override it in its own settings.

| Preset | Effect |
|---|---|
| **Ask for approval** | The agent asks before it runs tools or edits files. |
| **Approve for me** | The agent approves safe and workspace actions, and asks for risky ones where the CLI supports it. |
| **Full access** | The agent skips all its permission prompts. |
| **Each agent's own settings** | Manta passes no permission flag, so the agent uses its own configuration. This is the default. |

Manta turns the preset into each CLI's own flag when the agent starts, and again when a restored session resumes:

| Agent | Ask for approval | Approve for me | Full access |
|---|---|---|---|
| Claude Code | `--permission-mode default` | `--permission-mode acceptEdits` | `--dangerously-skip-permissions` |
| Codex | `--ask-for-approval on-request` | `--sandbox workspace-write --ask-for-approval never` | `--dangerously-bypass-approvals-and-sandbox` |
| Gemini CLI | `--approval-mode default` | `--approval-mode auto_edit` | `--approval-mode yolo` |
| OpenCode | permission `ask` | edits allowed, everything else asks | permission `allow` |
| Antigravity | no flag | `--mode auto` | `--dangerously-skip-permissions` |
| Cursor Agent | no flag | `--sandbox enabled --force` | `--force` |
| Aider | `--no-yes-always` | `--yes-always --no-suggest-shell-commands` | `--yes-always` |
| Goose | `GOOSE_MODE=approve` | `GOOSE_MODE=smart_approve` | `GOOSE_MODE=auto` |
| Devin | `--permission-mode normal` | `--permission-mode accept-edits` | `--permission-mode dangerous` |

Pi has no permission flag, so the preset is ignored. If an agent's **Extra arguments** already hold one of its permission flags, Manta adds none of its own.

### Installed and Not installed

Built-in agents are split into **Installed** and **Not installed**, each with a count. **Not installed** shows the first three agents, and a `<n> more` row for the rest. If no agent was found, the page reads `No built-in CLI agents found on PATH. Click one under Not installed to set its program path.`

Each row shows the agent, a **Default** badge if it is the default, the command it will run (followed by `· Not found on PATH` for an agent that was not found), and for agents with accounts or usage, the account in use and its quota. The switch on the right enables or disables the agent. A disabled agent does not appear in the **+** menu or the palette.

Click a row to open its settings:

| Setting | Description |
|---|---|
| **Default agent** | **Set as default** makes this agent open first. Click it again to clear the default. |
| **Permissions** | This agent's preset, or the one set for every agent. For Pi it reads `This CLI has no permission flag; the preset is ignored.` |
| **Found at** | The detected path. Shown only when found. |
| **Program** | An optional path to a different binary. When set, Manta uses only this path. |
| **Extra arguments** | Appended after Manta's own arguments. Quotes are respected. Supports `{{skill_file}}`, `{{mcp_config}}`, `{{session_dir}}`, `{{database}}` and `{{engine}}`. |
| **Accounts** | Shows `Using <account>` and **Manage accounts**. Only for agents with multiple accounts. |
| **Defaults** | **Reset defaults** clears **Program** and **Extra arguments**. |

**Program** and **Extra arguments** save when you press Enter or leave the field.

Manta has no model setting of its own. Pass a model through **Extra arguments**.

## Custom CLI profiles

Add a profile in Settings → **Agents** under **Custom Agent Profiles**: enter a **Profile name** and a command, then click **Add**. Both fields are required. The command is one line, and quotes are respected:

```text
amp --context "{{skill_file}}"
```

| Placeholder | Replaced with |
|---|---|
| `{{skill_file}}` | Path of the instructions file |
| `{{mcp_config}}` | Path of the session's `mcp.json`, or empty when the `manta` binary is missing |
| `{{session_dir}}` | Path of the session folder |
| `{{database}}` | Database name |
| `{{engine}}` | Engine, as in `MANTA_ENGINE` |

Placeholders work in the program name and in every argument. Profiles get the same environment variables, session folder, working directory and token as built-in agents. Their status comes from the terminal title, and they do not resume after a restart.

Each profile row has **Set default** (or **Default** when it is the default), an enable switch, and a delete button. Deleting the default profile clears the default. A one-off **Custom command** from the **+** menu works the same way but is not saved.

## Accounts

Settings → **Accounts** lets you keep several accounts for one agent, each in its own config folder. Accounts are supported for Claude Code, Codex, Gemini CLI, OpenCode, Goose and Devin.

| Agent | Folder variable Manta sets for an added account |
|---|---|
| Claude Code | `CLAUDE_CONFIG_DIR` |
| Codex | `CODEX_HOME` |
| Gemini CLI | `GEMINI_CLI_HOME` |
| OpenCode | `XDG_CONFIG_HOME` and `XDG_DATA_HOME` |
| Goose | `GOOSE_PATH_ROOT` |
| Devin | `XDG_CONFIG_HOME` |

The page lists Claude Code, Codex and Antigravity always, and the other agents once they are installed or have added accounts. Antigravity shows only its **System default** account, for the usage meter.

### Account rows

- **System default** is your normal profile, for example `~/.claude` or `~/.codex`. Manta never changes or deletes it.
- Each row shows the account's email, organisation and plan when Manta can read them. Otherwise **System default** shows its folder, and an added account shows `Not signed in yet`.
- Click the radio button to use an account for new launches. The account in use shows **In use**.
- **Rename** changes an added account's name. **Sign in** signs the account in again. The trash button removes an added account and deletes its folder.

### Add an account

Click **Add account** next to the agent's name.

- **Claude Code** and **Codex** sign in without a terminal. Manta runs the CLI's own login (`claude auth login --claudeai` or `codex login`) in the background and opens the sign-in page in your browser. The row reads `Signing in…` with **Copy link** (once the link is ready) and **Cancel**. The account is listed once sign-in finishes, named after its email. Sign-in gives up after 10 minutes.
- **Other agents** create the account, make it the one in use, close Settings and open the agent in a new tab, where you finish sign-in. This needs an open database. Otherwise Manta shows `Open a connection first to launch <agent> and complete sign-in.`

If the email is already used by another account, Manta does not add it and shows `This account is already added.`

Starting a new agent always uses the account in use at that moment. Running agents keep the account they started with.

### Usage meters

For Claude Code, Codex and Antigravity, Manta shows the 5-hour and weekly quota of each account.

| Agent | Where the numbers come from |
|---|---|
| Claude Code | The quota Claude reports to the status line hook while it runs inside Manta. Before that, Manta estimates activity from local transcripts. |
| Codex | Codex's local session logs |
| Antigravity | `agy usage --json` |

Manta refreshes the numbers every 5 minutes and when you switch, add or remove an account.

The **Status bar** settings, on the same page:

| Setting | Options | Default |
|---|---|---|
| **Show usage meters** | On or off. Shows the quota in the status bar. | On |
| **Show as** | **Used** or **Left** | **Used** |
| **Usage popover** | **Detailed** (a progress track per window) or **Compact** | **Detailed** |

**Refresh now** collects the numbers again.

## External MCP clients

The agents above get their own scoped session. To let an MCP client that Manta did not launch reach your databases, use Settings → **MCP** instead. See [MCP server](/docs/reference/mcp/).
