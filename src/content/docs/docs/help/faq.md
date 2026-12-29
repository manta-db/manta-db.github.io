---
title: FAQ
description: Short answers about privacy, session files, engines, agents, approvals, platforms, licence and updates.
sidebar:
  order: 2
---

## Privacy and data

### Does anything leave my machine?

Manta itself connects only to what you set up: your databases, SSH hosts, tunnel commands and proxies, and AWS when you use IAM sign-in or RDS discovery. On its own, a Free install only contacts GitHub to check for updates (which you can turn off in Settings → **Updates**). If you activate a Pro licence, Manta also contacts `billing.mantadb.dev` to activate and check the licence across up to 3 devices; see [Pro licence activation](/privacy/#pro-licence). The agent CLIs you launch are separate programs. They send your prompts, and any data they read through `manta`, to their own providers under their own terms.

### Does Manta collect telemetry?

No. Manta's code contains no telemetry, analytics or crash reporting. On its own, a Free install only contacts GitHub to check for updates; that request carries nothing about you, and you can turn it off in Settings → **Updates** (see [Update checks](/privacy/#update-checks)). A Pro install also contacts `billing.mantadb.dev` to activate and check the licence on up to 3 devices (see [Pro licence activation](/privacy/#pro-licence)). Links in the help menu open in your browser only when you click them.

### Does Manta have its own AI model?

No. Manta runs the agent CLI you already use in a terminal tab and connects it to the database. Pick the model through the agent itself, for example with **Extra arguments** in Settings → **Agents**. See [Agents](/docs/guides/agents/).

### Where are my passwords stored?

In the OS keyring: Keychain on macOS, Credential Manager on Windows, Secret Service on Linux. The connection list without secrets is `connections.json` in Manta's config folder. See [Connections](/docs/guides/connections/#secrets-in-the-system-keyring).

### Is query history kept?

Yes, locally. Every query you run is recorded in the query history database, kept for 90 days by default. Turn off **Record queries** or change **Keep for** in Settings → **Data**.

## Agent sessions

### Where do session files live?

In a private folder per session, `sessions/<session id>/` in Manta's data folder: `~/.local/share/manta` on Linux, `~/Library/Application Support/manta` on macOS, `%APPDATA%\manta` on Windows. Manta deletes the folder when the agent exits or its tab closes, and removes leftovers the next time it starts. See [Agents](/docs/guides/agents/#session-files-stay-out-of-your-repository).

### Does Manta write files into my Git repository?

No. The instructions file, `mcp.json` and the Claude Code settings file go to the session folder, not to your project. The agent itself can still edit files in its working directory, which is your **Project repo path** if you set one.

### Which agents are supported?

Claude Code, Codex, Gemini CLI, OpenCode, Antigravity (`agy`), Cursor Agent, Aider, Goose, Devin and Pi. You can add any other CLI as a custom profile in Settings → **Agents**. See [Agents](/docs/guides/agents/#supported-agents).

### Can I run several agents on one database?

Yes. Each agent gets its own session, token and session folder, and closing one tab does not affect the others. See [Agents](/docs/guides/agents/#several-agents-on-one-database).

### Can I use Manta with an MCP client it did not launch?

Yes. Turn on **Enable local MCP bridge** in Settings → **MCP** and copy the config for your client. That client then sees every connection you allow on the page. See [MCP server](/docs/reference/mcp/).

## Approvals and safety

### Can an agent bypass approvals?

Not through Manta. Every statement sent through the `manta` CLI or `manta mcp` is classified, and anything that is not a read waits for you unless the connection is set to auto-approve. Manta does not sandbox the agent process, though. An agent that finds its own credentials, for example in a `.env` file, could connect with another client, so keep those away from its working directory. See [Approvals and access policy](/docs/guides/approvals/).

### What does a read-only connection block?

Every agent write and DDL statement, and your own writes in the SQL editor and data grid too. Reads run as usual. Set it with the **Read-only** switch on the **Safety** tab of the connection form. See [Access policy per connection](/docs/guides/approvals/#access-policy-per-connection).

### What does auto-approve do?

Agent writes run immediately, without a card. This includes statements the classifier does not recognise. Use it only on databases you can rebuild. The writes still appear in the **History** panel.

### What happens if I don't answer an approval?

The agent stops waiting after 90 seconds (30 through MCP), but the request stays open. After 30 minutes without a decision it expires, and the agent gets exit code `4`. See [Expiry and cancellation](/docs/guides/approvals/#expiry-and-cancellation).

### Can I undo a write I approved?

Not from the approval card. Use `--preview` to see the affected rows before you approve. **Rewind** keeps the previous values for 7 days, but only for edits you commit in the data grid. See [Workspace](/docs/guides/workspace/#editing).

## Engines and platforms

### Which databases are supported?

24 engines. Relational: PostgreSQL, MySQL, MariaDB, SQL Server and SQLite. Analytics: DuckDB, ClickHouse, Amazon Redshift, Apache Doris, StarRocks, QuestDB, Trino, Presto, Apache Druid, Apache Pinot, Snowflake, Google BigQuery, Databricks SQL and Amazon Athena. Document and key-value: MongoDB, Redis, Valkey, KeyDB and Dragonfly. Encrypted SQLite (SQLCipher) needs a build with the `sqlcipher` feature. See [Connections](/docs/guides/connections/#engines).

### What differs between Windows, macOS and Linux?

| Area | Linux | macOS | Windows |
|---|---|---|---|
| Agent bridge | Unix domain socket | Unix domain socket | Owner-restricted Named Pipe |
| Keyring | Secret Service | Keychain | Credential Manager |
| SSH agent | `SSH_AUTH_SOCK` | `SSH_AUTH_SOCK` | OpenSSH pipe or Pageant |
| Agent detection | Login shell `PATH` is also searched | Login shell `PATH` is also searched | Tries `.exe`, `.cmd`, `.bat` and `.com` |
| Session folders | Readable only by you | Readable only by you | Default folder permissions |
| Shortcuts | `Ctrl` | Mostly `Cmd` | `Ctrl` |

macOS and Windows release binaries are not yet notarized or Authenticode-signed. See [Install](/docs/start/install/) and [Keyboard shortcuts](/docs/reference/shortcuts/).

### Do I need to install the `manta` CLI separately?

No. Every package ships `manta` next to `manta-app`, and agents launched from Manta find it there. For a source build, build both with `cargo build -p manta-app -p manta-cli`.

## Licence and updates

### What licence does Manta use?

The GNU Affero General Public License v3.0 or later. The name "Manta" and its logo are covered separately by the project's trademark policy.

### How do I update Manta?

Manta checks for new versions and shows an update card in the bottom-right corner; click **Update** and restart when you're ready. Settings → **Updates** shows the version you run and lets you check now or switch channel. You can also download a version from [GitHub Releases](https://github.com/manta-db/manta/releases) and install it over the old one.

### Are my settings kept when I update?

Connections, settings and history live in Manta's config and data folders, not in the install folder, so a new version finds them there. See [Troubleshooting](/docs/help/troubleshooting/#where-manta-keeps-its-files) for the paths.
