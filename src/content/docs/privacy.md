---
title: Privacy policy
description: What the Manta app and this website collect, what they connect to, and where your data is kept.
---

Last updated: 13 December 2026.

## The Manta app

### No telemetry

Manta collects nothing about you. Its code contains no telemetry, analytics or crash reporting, and it has no user accounts. On its own, Manta contacts GitHub to check for updates (see [Update checks](#update-checks)) and, if you activate a Pro licence key, `billing.mantadb.dev` (see [Pro licence activation](#pro-licence)). Free installs never contact `billing.mantadb.dev`.

### What Manta connects to

Manta connects only to what you set up or ask for:

- the databases, SSH hosts, tunnel commands, proxies and cloud services (AWS IAM sign-in, RDS discovery, Cloud SQL, Cloudflare tunnels) in your connections;
- the sign-in page of an agent provider, opened in your browser, when you sign in to Claude Code or Codex from Settings;
- links you click, such as the docs or the Pro checkout, which open in your browser.

### Update checks

Release builds of Manta check GitHub for a newer version:

- **What it fetches:** `manifest.json` and its signature from the project's [GitHub Releases](https://github.com/manta-db/manta/releases). On the Beta channel it asks the GitHub releases API (`api.github.com`) for the newest pre-release instead.
- **When:** a few seconds after launch, then every 6 hours, and when you press **Check now**.
- **What it sends:** a plain HTTPS request with the header `User-Agent: Manta/<version>`. Nothing about you, your connections or your data is included. GitHub sees your IP address, as with any download; see [GitHub's privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).
- **Downloads:** a new version is downloaded only when you click **Update**.
- **Turn it off:** Settings → **Updates** → **Check for updates automatically**.

Builds from source and development builds never check for updates.

<span id="pro-licence"></span>

### Pro licence activation

- **Only for Pro:** Free installs never contact `billing.mantadb.dev`.
- **When:** When you click **Activate** or **Remove key** in Settings → **License**, and once every 24 hours in the background while a Pro licence is active (to sync renewals and check if the device was removed on `billing.mantadb.dev/manage`). Already-activated machines keep working offline.
- **What it sends:** Your licence key, a one-way SHA-256 hash of your machine ID (never raw hardware serials), your computer's hostname, OS name (`macos`, `windows`, or `linux`), and Manta version.
- **Device limit & management:** One Pro licence activates on up to 3 devices. View or remove active devices at [billing.mantadb.dev/manage](https://billing.mantadb.dev/manage).

### Agents are separate programs

The agent CLIs you launch from Manta (Claude Code, Codex, Gemini CLI and others) are separate programs. They send your prompts, and any data they read through the `manta` CLI, to their own providers under their own privacy policies. Manta limits which connections each agent can reach and makes every write wait for your approval, but it does not control what an agent sends to its provider.

### Data kept on your computer

- **Passwords and keys** stay in your OS keyring: Keychain on macOS, Credential Manager on Windows, Secret Service on Linux.
- **Connections, settings, tabs and drafts** stay in Manta's config and data folders.
- **Query history** is kept locally for 90 days by default. Turn it off or change how long it is kept in Settings → **Data**.
- **A Pro licence key** and its signed activation lease are kept in Manta's config folder and verified locally offline on startup (see [Pro licence activation](#pro-licence)).

Apart from Pro licence activation, none of this is sent to the Manta maintainers.

## This website

mantadb.dev is hosted on GitHub Pages, which logs visitors' IP addresses for security; see [GitHub's privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement). Pages load fonts from Google Fonts. The site sets no cookies of its own and has no analytics.

## Contact

Questions about privacy: open an issue on [GitHub](https://github.com/manta-db/manta/issues).
