---
title: Agents
description: Launch your own coding agent CLI beside a database, and see what Manta wires into its session.
sidebar:
  order: 2
---

Manta does not ship its own agent. It runs the agent CLI you already use in a terminal tab beside your tables and connects it to the active database through the `manta` CLI and MCP server.

## Supported agents

| Agent | Command Manta runs |
|---|---|
| Claude Code | `claude` |
| Codex | `codex` |
| Gemini CLI | `gemini` |
| OpenCode | `opencode` |
| Antigravity | `agy` (or `antigravity`) |
| Cursor Agent | `cursor-agent` |
| Aider | `aider` |
| Goose | `goose` |
| Devin | `devin` |
| Pi | `pi` |

You can also save [custom CLI profiles](#custom-cli-profiles) or run a one-off custom command.

### Detection

Manta looks for each command on your `PATH`. On Linux and macOS it also reads your login shell's `PATH`, and checks common install folders such as `~/.local/bin`, `~/.cargo/bin`, `~/.bun/bin`, `~/.volta/bin`, mise and asdf shims, the newest nvm Node folder, Homebrew folders on macOS, and `/snap/bin` on Linux. Detection runs at startup. Click **Refresh** in Settings → Agents to scan again.

## Launch an agent

An agent always launches for the active workspace: one connection and one database.

- Click **+** in the tab row and choose an agent. The menu lists installed, enabled agents, with the default agent first. If none is installed, it offers **Configure AI Agents…**.
- In the command palette, run **Launch &lt;agent name&gt;**. These actions appear while a database is open.
- Open the **+** menu with a split shortcut to place the agent right of or below the focused pane. See [Keyboard shortcuts](../../reference/shortcuts/).
- Choose **Custom command** in the **+** menu, type a command line such as `aider --model sonnet`, and click **Open as tab**.

You can run several agents on the same database. Each gets its own session and token. Repeated names are numbered, for example `Claude Code 2`.

:::caution
Agents reach the database through the `manta` binary that sits next to `manta-app`. If it is missing, the agent pane shows a warning and the agent cannot reach the database. See [Install](../../start/install/).
:::

## What Manta wires into the session

### Environment

| Variable | Value |
|---|---|
| `MANTA_SOCKET` | The local bridge endpoint |
| `MANTA_TOKEN` | A token for this session only |
| `MANTA_CONNECTION` | Connection id |
| `MANTA_DATABASE` | Database name |
| `MANTA_ENGINE` | Engine |
| `MANTA_MODE` | Access mode of the connection |
| `MANTA_SKILL_FILE` | Path of the instructions file |
| `MANTA_MCP_CONFIG` | Path of the session's MCP config (only when the `manta` binary is present) |
| `PATH` | The folder of the `manta` binary first, then the agent's own folder and the search folders |

Any `MANTA_*` variable in Manta's own environment is removed before the agent starts.

### Instructions

Manta writes an instructions file for each session. It tells the agent to use only the `manta` CLI, to run `manta status` and `manta schema` before writing queries, to send writes through `manta mutate` with a reason and a preview, and what each exit code means. It then adds the active engine, database and access mode, and notes for that engine's dialect: quoting rules, `LIMIT` versus `TOP`, MongoDB MQL syntax, Redis commands, and similar.

How each agent receives the instructions and MCP:

| Agent | Instructions | MCP |
|---|---|---|
| Claude Code | `--append-system-prompt-file` | `--mcp-config` with the session's `mcp.json` |
| Codex | `-c developer_instructions=...` | `-c mcp_servers.manta...` |
| OpenCode | `OPENCODE_CONFIG_CONTENT` | Same variable |
| Gemini CLI | `GEMINI_SYSTEM_MD` | `MANTA_MCP_CONFIG` only |
| Antigravity | `--add-dir` with the session folder | `MANTA_MCP_CONFIG` only |
| Aider | `--read` | `MANTA_MCP_CONFIG` only |
| Pi | `--append-system-prompt` | `MANTA_MCP_CONFIG` only |
| Cursor Agent, Goose, Devin | Environment variables only | `MANTA_MCP_CONFIG` only |

For agents without a flag, add `{{skill_file}}` or `{{mcp_config}}` to **Extra arguments** in Settings → Agents.

### Session files stay out of your repository

Manta writes the instructions file and the MCP config to a private session folder in its own data directory, not to your project. The folder is deleted when the session ends, and leftovers are removed at the next start. The agent itself can still edit files in its working directory.

The working directory is the repository folder bound to the connection, if you set one in the connection form. Otherwise it is a scratch folder inside Manta's data directory. The pane header shows `repo` or `scratch`.

### Scope

The session token is bound to one connection and one database. The bridge refuses any request that tries to target another connection or database. Edits to the connection's name, environment tag, access mode and agent query timeout reach running sessions on their next request.

When you close the agent tab, Manta revokes the token, cancels the session's pending approvals and deletes the session folder. When the agent process exits, the token is revoked and the tab stays open, marked as exited.

## Agent status

Manta shows each agent's state in the sidebar's **Agents** section and in the pane header: **Working**, **Needs you**, **Done**, **Idle** or **Exited**.

- Claude Code reports its state through hooks that Manta adds for the session.
- Codex reports when a turn ends.
- Other agents are tracked from their terminal title.

A pending approval from an agent always marks it **Needs you**.

## Restored sessions

Open agent tabs come back after Manta restarts. A restored tab starts when you switch to its database.

- Claude Code resumes the same conversation if its transcript still exists.
- Codex resumes its thread when Manta saw the thread id.
- Pi resumes from a session file Manta keeps for it.
- Other agents and custom profiles start a new session.

## Agent settings

Settings → Agents has a row for each built-in agent:

- **Default agent**: opened first from **+**.
- **Found at**: the detected path.
- **Program**: an optional path to a different binary.
- **Extra arguments**: appended last. Supports `{{skill_file}}` and `{{mcp_config}}`.
- **Reset defaults**, and a switch to enable or disable the agent.

Manta has no model or permission-mode setting of its own. Pass those through **Extra arguments**.

## Custom CLI profiles

Add a profile in Settings → Agents under **Custom Agent Profiles**: enter a **Profile name** and a command, then click **Add**. The command is one line, and quotes are respected:

```text
amp --context "{{skill_file}}"
```

Placeholders: `{{skill_file}}`, `{{mcp_config}}`, `{{session_dir}}`, `{{database}}` and `{{engine}}`. Profiles get the same environment variables and session folder as built-in agents. Each profile can be enabled, disabled, set as default or deleted.

## Accounts

Settings → Accounts lets you keep several accounts for one agent, each in its own config folder.

- **System default** is your normal profile, for example `~/.claude` or `~/.codex`. Manta never changes or deletes it.
- **Add account** creates a separate folder in Manta's data directory and signs in. Claude Code and Codex sign in through the browser. Other agents open a tab to finish sign-in, which needs an open connection.
- Select an account to use it for new launches.

Supported for Claude Code, Codex, Gemini CLI, OpenCode, Goose and Devin. Not supported for Antigravity, Cursor Agent, Aider and Pi.

### Usage meters

For Claude Code, Codex and Antigravity, Manta can show the 5-hour and weekly quota in the status bar. Turn it on with **Show usage meters** in Settings → Accounts, and choose whether to show used or remaining quota.
