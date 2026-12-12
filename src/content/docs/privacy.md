---
title: Privacy policy
description: What the Manta app and this website collect, what they connect to, and where your data is kept.
---

Last updated: 13 December 2026.

## The Manta app

### No telemetry

Manta collects nothing about you. Its code contains no telemetry, analytics or crash reporting, it has no user accounts, and it does not check for updates.

### What Manta connects to

Manta connects only to what you set up or ask for:

- the databases, SSH hosts, tunnel commands, proxies and cloud services (AWS IAM sign-in, RDS discovery, Cloud SQL, Cloudflare tunnels) in your connections;
- the sign-in page of an agent provider, opened in your browser, when you sign in to Claude Code or Codex from Settings;
- links you click, such as the docs or the Pro checkout, which open in your browser.

### Agents are separate programs

The agent CLIs you launch from Manta (Claude Code, Codex, Gemini CLI and others) are separate programs. They send your prompts, and any data they read through the `manta` CLI, to their own providers under their own privacy policies. Manta limits which connections each agent can reach and makes every write wait for your approval, but it does not control what an agent sends to its provider.

### Data kept on your computer

- **Passwords and keys** stay in your OS keyring: Keychain on macOS, Credential Manager on Windows, Secret Service on Linux.
- **Connections, settings, tabs and drafts** stay in Manta's config and data folders.
- **Query history** is kept locally for 90 days by default. Turn it off or change how long it is kept in Settings → **Data**.
- **A Pro licence key** is checked on your computer, offline. Manta never sends it anywhere.

None of this is sent to the Manta maintainers.

## This website

mantadb.dev is hosted on GitHub Pages, which logs visitors' IP addresses for security; see [GitHub's privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement). Pages load fonts from Google Fonts. The site sets no cookies of its own and has no analytics.

## Contact

Questions about privacy: open an issue on [GitHub](https://github.com/manta-db/manta/issues).
