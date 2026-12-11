---
title: Troubleshooting
description: Error messages from the Manta app and the manta CLI, what causes them, and how to fix them.
sidebar:
  order: 1
---

This page lists problems by area. Each entry quotes the message as Manta or the `manta` CLI prints it, explains the cause, and gives the steps to fix it. Text in `<angle brackets>` stands for a value that changes, such as a host name or an error from the operating system.

## Before you start

### See Manta's own messages

Some problems are only reported on standard error. Start `manta-app` from a terminal to see them. Each line starts with `manta:`, for example `manta: agent bridge unavailable: <reason>`.

### Where Manta keeps its files

Settings → **Data** → **Where Manta keeps things** lists the exact paths on your machine, with a **Copy** button for each. The defaults are:

| OS | Data folder | Config folder |
|---|---|---|
| Linux | `~/.local/share/manta` | `~/.config/manta` |
| macOS | `~/Library/Application Support/manta` | `~/Library/Application Support/manta` |
| Windows | `%APPDATA%\manta` | `%APPDATA%\manta` |

The data folder holds agent session folders (`sessions/`), added agent accounts (`accounts/`), Manta's SSH `known_hosts` file and the MCP token. The config folder holds `connections.json` and `ui.json`.

### manta CLI exit codes

Agents, scripts and the approval flow all depend on these codes:

| Code | Meaning |
|---|---|
| `0` | OK, or the write was executed. `manta help` also exits with `0`. |
| `1` | Error, blocked by policy, or the approved write failed. Running `manta` with no command also exits with `1`. |
| `2` | Rejected by the reviewer. |
| `3` | Still pending. Run `manta wait <id>`. |
| `4` | The approval expired or was cancelled. |

Errors go to stderr with the prefix `manta:`. See [Agent CLI](/docs/reference/agent-cli/) for every command.

## Install and launch

### macOS or Windows warns before opening Manta

**Cause:** the macOS and Windows release binaries are not yet notarized or Authenticode-signed.

**Fix:**

1. Check the download against `SHA256SUMS.txt` from the same release. See [Install](/docs/start/install/).
2. Open Manta anyway through your operating system's prompt for unsigned apps, only if the checksum matches.

### The AppImage does not start

**Cause:** the downloaded file is not executable.

**Fix:**

1. Run `chmod +x manta-*-linux-x86_64.AppImage`.
2. Start it again with `./manta-*-linux-x86_64.AppImage`.

### The window does not open

**Symptom:** Manta exits at start, and a terminal shows `failed to open the main window`.

**Cause:** Manta draws its window on the GPU and could not create it. On Linux, Manta uses Vulkan. The packages depend on the Vulkan loader (`libvulkan1` on Debian and Ubuntu, `vulkan-icd-loader` on Arch), but you also need a Vulkan driver for your graphics card.

**Fix:**

1. On Linux, install the Vulkan driver for your GPU from your distribution.
2. Update your graphics driver on macOS or Windows.
3. Start `manta-app` from a terminal again and keep the full output if it still fails. Include it when you report the problem through **Send Feedback / Issues** in the help menu.

### Manta stops with "is $HOME set?"

**Symptom:** `cannot determine the data directory (is $HOME set?)` or `cannot determine the config directory (is $HOME set?)`.

**Cause:** Manta could not find your home folder, so it does not know where to store its data and config.

**Fix:**

1. Start Manta from a normal user session, where `HOME` is set.
2. If you start it from a script or service, set `HOME` for that process.

### "Another Manta window is open"

**Symptom:** a banner reads `Another Manta window is open. Tabs in this window won't be restored next time.` A red line under the tab row may also read `Agent bridge unavailable: connection error: bridge already running`.

**Cause:** a second Manta process is running. Only the first one saves tabs and runs the agent bridge.

**Fix:**

1. Close the second window and use the first one.
2. If no other window is visible, quit every Manta process, then start Manta once.

### Wrong icon or app name in the Linux dock

**Cause:** the dock cannot match the window to a desktop entry. Manta's app id is `manta`.

When no system package provides `manta.desktop`, Manta writes its own `~/.local/share/applications/manta.desktop` and icon on first start. The entry points to the binary, or to the AppImage, that was running at that time. If this fails, Manta prints `manta: desktop entry setup skipped: <error>`.

**Fix:**

1. If you moved the AppImage or the binary, delete `~/.local/share/applications/manta.desktop`. Manta writes a new one the next time it starts.
2. For source builds, you can also install the entry by hand. See [Install](/docs/start/install/#desktop-entry-on-linux).

## Connections

### Test connection times out

**Symptom:** **Test connection** shows `connection error: timed out after 20 s`.

**Cause:** the server did not answer within 20 seconds. The host or port is wrong, a firewall drops the traffic, or the server is only reachable through a tunnel.

**Fix:**

1. Check **Host** and **Port**. The defaults are listed in [Connections](/docs/guides/connections/#engines).
2. If a field uses `$VAR` or `${VAR}`, check that the variable is set in the environment Manta was started from.
3. If the server is on a private network, set up an SSH tunnel, a tunnel command or a SOCKS5 proxy on the **Tunnel** tab.

Other failures show the driver's own error in red, for example a wrong password or an unknown database.

### SQLite or DuckDB file not found

**Symptom:** **Test connection** shows `File not found — it will be created when you first connect`.

**Cause:** this is a warning, not an error. The path does not point to an existing file.

**Fix:** if you meant to open an existing database, choose it with **Browse…**. Otherwise Manta creates the file when you first connect.

### Unknown SSH host key

**Symptom:** the form shows `Unknown SSH host key <host>:<port> (<fingerprint>)` with **Trust & retry**. In the sidebar, the connection shows **SSH host key** and **Trust and connect**. An agent gets `hint: open Manta and trust the host key for this connection`.

**Cause:** Manta verifies every SSH host key. This host is in neither `~/.ssh/known_hosts` nor Manta's own `known_hosts` file.

**Fix:**

1. Compare the fingerprint with the one your administrator gives you, or with the output of `ssh-keygen -lf` on the server's public host key.
2. If it matches, click **Trust & retry** or **Trust and connect**. Manta records the key in its own `known_hosts` file. It never writes to `~/.ssh`.
3. If you cancel instead, the sidebar shows `Not connected: the SSH host key was not trusted.`

### SSH host key changed

**Symptom:** the sidebar or workspace shows `SSH host key changed for <host>:<port>`. **Test connection** shows `SSH host key MISMATCH for <host>:<port> (<fingerprint>)`. An agent gets `hint: the server's host key does not match the recorded one — verify it with your administrator`.

**Cause:** a key is on record for this host, and the server now presents a different one. This happens after a server reinstall, or when a host has several keys. It can also mean that someone is intercepting the connection.

**Fix:**

1. Verify the new fingerprint with your administrator. Do not continue until it is confirmed.
2. Remove the old key from the file that holds it. For a host on port 22:

   ```bash
   ssh-keygen -R bastion.internal
   ssh-keygen -R bastion.internal -f ~/.local/share/manta/known_hosts
   ```

   For another port, use `'[bastion.internal]:2222'` as the host. On macOS and Windows, use the data folder from [the table above](#where-manta-keeps-its-files).
3. Connect again and trust the new key.

### SSH host certificates

**Symptom:** `connection error: SSH host certificates are not supported`.

**Cause:** the server presents an SSH host certificate. Manta does not support host certificates, `@cert-authority` or `@revoked` entries, or wildcard patterns in `known_hosts`.

**Fix:** ask your administrator for the server's plain host key fingerprint, then trust it when Manta asks.

### SSH authentication fails

| Message | Cause | Fix |
|---|---|---|
| `authentication error: SSH authentication rejected for user <user>` | The server refused the password or key. | Check **SSH user**, the password, or the key file and passphrase. |
| `authentication error: cannot load SSH key <path>: <error>` | The key file is missing, unreadable, or the passphrase is wrong. | Check the path. Enter the key's passphrase if it has one. |
| `authentication error: no SSH private key path configured` | **Private key** is selected but no key file is set. | Set the key path, for example `~/.ssh/id_ed25519`. |
| `connection error: SSH connect to <host>:<port> timed out` | The SSH server did not answer. | Check the SSH host and port, and that your network can reach it. |

### SSH agent problems

| Message | Cause | Fix |
|---|---|---|
| `authentication error: cannot connect to SSH agent (is SSH_AUTH_SOCK set and ssh-agent running?): <error>` | Linux or macOS: Manta cannot reach the agent through `SSH_AUTH_SOCK`. | Start `ssh-agent`. If you start Manta from a desktop launcher, make sure your desktop session exports `SSH_AUTH_SOCK`, or start Manta from a terminal where it is set. |
| `authentication error: cannot connect to SSH agent (OpenSSH pipe: <error>; Pageant: <error>)` | Windows: neither the OpenSSH agent nor Pageant is running. | Start the OpenSSH Authentication Agent service or Pageant. |
| `authentication error: SSH agent has no loaded identities (run ssh-add)` | The agent runs but holds no keys. | Run `ssh-add` with your key. |
| `authentication error: SSH agent authentication rejected for user <user> after trying <n> key(s)` | None of the agent's keys is accepted for this user. | Load the right key with `ssh-add`, or check **SSH user**. |

### Tunnel command problems

| Message | Cause | Fix |
|---|---|---|
| `connection error: tunnel command did not open 127.0.0.1:<port> within <n>s` | The command did not start listening on the local port in time. Any error output of the command follows the message. | Run the command in a terminal to check it works. Raise **Ready timeout (s)** (default 15) for slow tunnels. |
| `connection error: tunnel command exited (<status>)` | The command ended before the connection was made. | Read the output after the status and fix the command. |
| `connection error: custom tunnel command must set a fixed local port or use {local_port} / MANTA_LOCAL_PORT` | Manta cannot tell which port the tunnel opens. | Add `{local_port}` to the command, or set **Fixed local port**. |
| `connection error: connection can enable only one tunnel mode (SSH, custom command, or SOCKS5)` | More than one tunnel type is set. | Keep one: SSH, **Command**, or a SOCKS5 proxy with the tunnel **Off**. |

### TLS and mutual TLS (mTLS)

| Message | Cause | Fix |
|---|---|---|
| `connection error: cannot read certificate <path>: <error>` | The CA or client certificate file does not exist or is not readable. | Check the path on the **TLS** tab. |
| `connection error: no PEM certificates found in <path>` | The file is not PEM, for example a DER file. | Convert it, for example `openssl x509 -inform der -in ca.der -out ca.pem`. |
| `connection error: invalid CA certificate in <path>: <error>` | The CA file contains a certificate Manta cannot use. | Get the CA certificate from your administrator again. |
| `authentication error: TLS client certificate/key mismatch: <error>` | The client key does not belong to the client certificate. | Select the matching pair. |
| `authentication error: TLS client certificate <path> configured but no client key is stored` | A client certificate is set but no client key. | Select the **Client key** file and save the connection. |
| `authentication error: TLS client key is stored but no client certificate path is configured` | A client key is stored but no certificate. | Select the **Client certificate** file, or remove the key. |
| `authentication error: invalid TLS client key PEM: <error>` or `authentication error: TLS client key PEM contains no private key` | The client key file is not a PEM private key. | Select the PEM private key file and save again. |

If the server uses a self-signed certificate, add its CA under **CA certificate**. **Accept invalid server certificates (insecure)** skips verification completely. Use it only for local test servers.

The **Client key** is read when you save the connection. If you replace the key file on disk, select it again and save.

Not every engine supports every TLS option. MongoDB has no client certificate, and SQL Server has no CA file. See [Connections](/docs/guides/connections/#tls-tab).

### Keyring and secret storage

Manta stores passwords, passphrases, TLS client keys and SQLCipher keys in the OS keyring, under the service name `manta`.

**Symptom:** saving a connection shows `Could not save: authentication error: keyring: <detail>`, or the form shows `Could not read the stored secrets.`

**Cause:** Manta cannot reach the keyring, or the keyring is locked.

**Fix:**

| OS | Keyring | What to check |
|---|---|---|
| Linux | Secret Service over D-Bus | A Secret Service provider, for example GNOME Keyring, must run in your session and be unlocked. |
| macOS | Keychain | Your login keychain must be unlocked. |
| Windows | Credential Manager | Entries belong to the Windows user that saved them. Sign in as that user. |

1. Fix the keyring for your OS as described above.
2. Open the connection with **Edit…** and enter the secret again.
3. Click **Save**.

If you cannot use a keyring, use a **Credential Profile** instead of a stored password. A profile reads the password from an environment variable, a file, a command, 1Password or Vault. See [Connections](/docs/guides/connections/#credential-profiles).

### Encrypted SQLite

**Symptom:** `encrypted databases need the sqlcipher feature`.

**Cause:** release packages use the plain SQLite driver.

**Fix:** build Manta with the `sqlcipher` feature. See [Install](/docs/start/install/#sqlcipher-build).

## Agents

### An agent is missing from the + menu

**Symptom:** the agent is not in the **+** menu or the command palette. Settings → **Agents** lists it under **Not installed** with `<command> · Not found on PATH`. If no agent is found at all, the page reads `No built-in CLI agents found on PATH. Click one under Not installed to set its program path.`

**Cause:** Manta did not find the agent's command in its own `PATH`, your login shell's `PATH` (Linux and macOS) or the usual install folders. Or the agent is disabled in Settings.

**Fix:**

1. Check the agent works in a terminal, for example `claude --version`.
2. Open Settings → **Agents** (`Ctrl+,`, `Cmd+,` on macOS) and click **Refresh**. This runs detection again, including the login shell probe.
3. If it is still missing, click the agent under **Not installed** and set **Program** to the full path of the binary.
4. Check the agent's switch is on. A disabled agent does not appear in the **+** menu.

See [Agents](/docs/guides/agents/#detection) for every folder Manta searches.

### "manta CLI not found" in the agent pane

**Symptom:** the agent pane header shows ``manta` CLI not found — build it with `cargo build -p manta-cli` ``.

**Cause:** the `manta` binary is not next to `manta-app`. Without it, Manta writes no MCP config and the agent cannot reach the database.

**Fix:**

1. With a release package, reinstall it. Every package ships both binaries.
2. With a source build, build both: `cargo build -p manta-app -p manta-cli`.
3. Close the agent tab and launch the agent again.

### The agent does not launch

| Message | Cause | Fix |
|---|---|---|
| `Agent bridge unavailable: <reason>` | The local bridge did not start. `connection error: bridge already running` means another Manta process owns it. `cannot create <folder>: <error>` means Manta could not create the socket folder. | Close other Manta processes and start Manta again. For the folder error, check the permissions of `$XDG_RUNTIME_DIR` or the data folder. |
| `Could not launch <agent>: <reason>` | Manta could not prepare the session. | Read the reason. The token and session folder are removed, so you can retry. |
| `Could not start <agent>: <reason>` | The agent process did not start. | Check **Program** and **Extra arguments** in Settings → **Agents**. |
| `Invalid custom command: <reason>` | The **Custom command** line cannot be parsed, for example an unclosed quote. | Fix the quotes and try again. |
| `Open a connection first to launch <agent> and complete sign-in.` | Adding an account for this agent needs an open database. | Open a database, then add the account again. |

### manta commands fail inside the agent

| Message | Cause | Fix |
|---|---|---|
| `manta: MANTA_SOCKET is not set` or `manta: MANTA_TOKEN is not set` | `manta` runs in a terminal that Manta did not launch, or the agent removed these variables. | Launch the agent from Manta. For a client outside Manta, use `manta mcp` with the config from Settings → **MCP**. |
| `manta: cannot connect to <endpoint>: <error>` | The Manta app is not running, or the endpoint belongs to an older run. | Start Manta, then launch the agent from it again. |
| `manta: invalid or missing session token (or MCP server disabled)` | The token is not valid. Tokens live only in memory: they are revoked when the agent exits or its tab closes, and none survive a restart of Manta. | Close the agent tab and launch the agent again from the workspace. |
| `manta: authentication error: session token revoked` | The session ended while the request was running. | Launch the agent again. |
| `unsupported operation: worktree-scoped token cannot override connection or database` | The agent asked for another connection or database. A session is bound to one database. | Open a workspace on the other database and launch an agent there. |
| `manta: query timed out after <n>s (agent query timeout for connection "<name>"; change it in the connection settings)` | An agent read ran longer than the connection's **Agent query timeout (seconds)**. | Ask the agent for a narrower query, or raise the timeout on the **Safety** tab. `0` means no limit. |
| `manta: invalid MANTA_WAIT_SECS: "<value>" (expected whole seconds)` | The wait time is not a whole number. | Use whole seconds, for example `MANTA_WAIT_SECS=300`. |
| `manta: mutate: --reason is required` | A write was sent without a reason. | Add `--reason "<why>"`. |

### MCP setup for external clients

These problems affect MCP clients that you connect yourself through Settings → **MCP**. Agents launched from Manta get their own MCP config. See [MCP server](/docs/reference/mcp/).

| Symptom | Cause | Fix |
|---|---|---|
| The MCP page shows **Bridge unavailable** and the switch is disabled | The local bridge did not start. | See `Agent bridge unavailable` in [the table above](#the-agent-does-not-launch). |
| `MANTA_TOKEN is not set (copy the MCP config from Manta -> MCP Server)` | The client config has no token. | Click **Copy config** for your client and paste the whole snippet again. |
| A tool call fails with `<error>. Make sure the Manta desktop app is running and MCP Server is enabled.` | The client cannot reach the bridge. | Start Manta and turn on **Enable local MCP bridge**. |
| `invalid or missing session token (or MCP server disabled)` | The MCP bridge is off, or the token was regenerated. | Turn the bridge on. After **Regenerate token**, copy the config again into every client. |
| `connection was disabled for MCP` | The connection is switched off under **Allowed connections**. | Switch it on, or use another connection. |
| `cannot determine Manta bridge socket (set MANTA_SOCKET or HOME)` | `manta mcp` cannot work out the default endpoint. | Set `HOME` for the client, or pass `--socket`. |

## Approvals

### A statement was blocked

| Message | Cause | Fix |
|---|---|---|
| ``query rejected: statement is not read-only (<reason>); use `manta mutate` for writes`` | `manta query` got a statement that is not a read. | Send it with `manta mutate` and a `--reason`. If you expected a read, see [the next section](#a-read-was-classed-as-a-write). |
| ``query rejected: statement is read-only; use `manta query` for reads`` | `manta mutate` got a read. | Use `manta query`. |
| `operation blocked in read-only mode: connection is read-only (<reason>)` | The connection's policy is read-only. | Turn off **Read-only** on the **Safety** tab if writes should be allowed. |
| `session switch blocked: <reason>; ...` | `USE`, `SET`, `RESET`, `ATTACH` and similar statements are always blocked, because each run uses a pooled connection. | Open a workspace on the other database. Put schema names in the query itself. |

The full session switch message is:

```text
session switch blocked: <reason>; each run uses an arbitrary pooled connection, so session state would not persist. Choose another worktree instead of using `USE`/`SET`
```

### A read was classed as a write

The `<reason>` in the error says why. Common reasons:

| Reason | Cause | Fix |
|---|---|---|
| ``function `<name>` has side effects or mutates session state`` | The query calls a function with side effects, such as `nextval` on PostgreSQL or `load_file` on MySQL. | Send it through `manta mutate`, or remove the call. |
| `SQL parse error: <error>` | The parser could not read the statement in the connection's dialect, so it is unrecognized. Unrecognized statements are never treated as reads. | Fix the syntax for this engine. |
| `empty SQL input` | The statement is empty. | Send a statement. |
| ``ClickHouse `INTO OUTFILE` writes to local filesystem`` | `INTO OUTFILE` writes a file. | Remove it, or send the query through `manta mutate`. |
| ``MongoDB `<op>` filter must be a valid JSON object`` | MQL arguments must be strict JSON. | Quote keys and use JSON values. |

A batch takes the most restrictive kind of any statement in it. A data-modifying CTE makes the whole query a write. See [How statements are classified](/docs/guides/approvals/#how-statements-are-classified) for every rule.

### The preview failed and no card appeared

**Cause:** the `--preview` query is not a read, failed, or ran past the agent query timeout. In each case the whole request fails and no card is filed.

**Fix:** use a read query for `--preview`, for example a `SELECT count(*)` with the same `WHERE` clause as the write.

### The agent stopped waiting

**Symptom:** `still waiting for human approval; run: manta wait <id>`, exit code `3`.

**Cause:** this is normal. The wait ended before you decided. `manta mutate` waits 90 seconds by default, and the MCP `mutate` tool 30 seconds. The request stays open.

**Fix:**

1. Decide on the card as usual. Manta runs an approved statement even while the agent is not waiting.
2. The agent gets the result with `manta wait <id>`, or `wait_approval` through MCP.
3. For a longer wait, the agent can prefix its command with `MANTA_WAIT_SECS=<seconds>` (at most 600). Manta removes `MANTA_*` variables from its own environment before an agent starts, so you cannot set this for the agent from outside.

### The approval expired or was cancelled

| Message | Cause | Fix |
|---|---|---|
| `manta: approval expired` (exit `4`) | Nobody decided within 30 minutes. The card stays in the panel, dimmed, until you click **Dismiss** (×). | Ask the agent to submit the write again. |
| `manta: approval cancelled` (exit `4`) | The agent's tab was closed or its session ended. | Launch the agent again and resubmit. |
| `manta: rejected by reviewer: Connection settings changed — please resubmit` (exit `2`) | You changed how the connection is made while the request was pending. | Resubmit the write. |
| `manta: rejected by reviewer: Connection changed to read-only` (exit `2`) | The connection was switched to read-only. | Switch it back if writes should be allowed, then resubmit. |
| `manta: approval not found` (exit `1`) | The id is unknown or belongs to another session. | Use the id returned by this session's `manta mutate`. |

### The card says it was already decided

**Symptom:** `This approval was already decided or its agent session closed`.

**Cause:** a card accepts one decision. The request was decided elsewhere, expired, or its agent session closed.

**Fix:** check the **History** panel for the outcome.

### No notification for a new request

**Cause:** Manta shows an OS notification only when its window is not focused. The notification never contains the SQL.

**Fix:** watch the **Approvals** toggle count, the strip under the agent's pane, and `<n> needs you` in the status bar. See [Where requests appear](/docs/guides/approvals/#where-requests-appear).

## Display and performance

### Text is too small or too large

**Fix:**

1. Change **UI scale** in Settings → **Appearance**, or press `Ctrl+=`, `Ctrl+-` and `Ctrl+0` (`Cmd` on macOS). This scales the sidebar, tabs, dialogs and menus.
2. Change **Data and code font size** for the data grid, SQL editor, cell inspector and agent terminal.
3. Set **Grid density** to **Compact** or **Standard** for row height.

See [Themes and appearance](/docs/guides/themes/#ui-scale).

### Fonts look different from the screenshots

**Symptom:** `manta: embedded fonts unavailable, using system fonts: <error>` on stderr.

**Cause:** Manta could not load its embedded fonts and fell back to system fonts.

**Fix:** reinstall Manta. If the message stays, report it with the full output.

### Large results are slow

**Cause:** a high row limit fetches and draws many rows.

**Fix:**

1. Keep the **Limit** picker of the SQL editor at a small value. The default is 1K.
2. Check **Query row limit** in Settings → **Data**. It goes up to 500,000 rows.
3. Lower **Rows per page** in Settings → **Data** (100, 500 or 1000) for tables you open.
4. To get every row of a large result, use **Export…** instead of loading it into the grid.

### Query history grows large

**Fix:** in Settings → **Data**, set **Keep for** to 30 days, or turn off **Record queries**. Settings → **Data** also shows the path of **Query History DB**.

## Still stuck

Use **Send Feedback / Issues** in the help menu to open the issue tracker. Include your OS, the Manta version from Settings → **Updates**, the exact message, and the terminal output of `manta-app` if there is any.
