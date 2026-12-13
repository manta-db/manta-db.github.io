---
title: Download Manta
description: Install Manta on Linux, macOS or Windows with one command or a release package, and read the code signing policy.
---

Manta is free and open source (AGPL-3.0-or-later). Every build on this page comes from the [GitHub Releases](https://github.com/manta-db/manta/releases) of the public repository, built by GitHub Actions from the source code in that repository.

## Install with one command

On Linux and macOS:

```bash
curl -fsSL https://github.com/manta-db/manta/releases/latest/download/install.sh | sh
```

On Windows, in PowerShell:

```powershell
irm https://github.com/manta-db/manta/releases/latest/download/install.ps1 | iex
```

Run the same command again to update Manta. The installers download and run code, so read [install.sh](https://github.com/manta-db/manta/blob/main/packaging/install.sh) or [install.ps1](https://github.com/manta-db/manta/blob/main/packaging/install.ps1) first if you prefer. Set `MANTA_VERSION=0.1.0` to install a given version.

## Packages

Download installers and portable builds from [GitHub Releases](https://github.com/manta-db/manta/releases).

| Platform | Package | Install |
|---|---|---|
| Debian / Ubuntu | `.deb` | `sudo apt install ./manta-*-linux-amd64.deb` |
| Fedora / RHEL / openSUSE | `.rpm` | `sudo dnf install ./manta-*-linux-x86_64.rpm` |
| Arch Linux / Manjaro | `.pkg.tar.zst` | `sudo pacman -U manta-*-linux-x86_64.pkg.tar.zst` |
| Linux (universal) | `.AppImage`, `.tar.gz` | `chmod +x manta-*-linux-x86_64.AppImage && ./manta-*-linux-x86_64.AppImage` |
| macOS (Apple Silicon / Intel) | `.dmg` | Open `Manta-*-macos-*.dmg` and drag `Manta.app` to `Applications` |
| Windows (x86_64) | `setup.exe`, `portable.zip` | Run `manta-*-setup.exe`, or unzip `manta-*-portable.zip` |

Each release has a `SHA256SUMS.txt` file. Check your download against it:

```bash
sha256sum --check --ignore-missing SHA256SUMS.txt
```

See [Install](/docs/start/install/) for the bundled CLI and building from source.

## Code signing policy

Free code signing provided by [SignPath.io](https://about.signpath.io), certificate by [SignPath Foundation](https://signpath.org).

### What is signed

The Windows installer (`manta-*-setup.exe`) and the programs inside it (`manta-app.exe` and `manta.exe`). They are built by the [release workflow](https://github.com/manta-db/manta/blob/main/.github/workflows/release.yml) on GitHub Actions from a tagged commit of the [public repository](https://github.com/manta-db/manta). Nothing built on a personal machine is signed.

### Team roles

- **Committers and reviewers:** [members of the manta-db organization](https://github.com/orgs/manta-db/people). Changes from anyone else arrive as pull requests and are reviewed by a committer before they are merged.
- **Approvers:** Harry Nguyen, maintainer. Every signing request is approved by hand before the release is published.

### Privacy

This program will not transfer any information to other networked systems unless specifically requested by the user or the person installing or operating it, apart from the update check described in the [privacy policy](/privacy/#update-checks), which you can turn off, and [Pro licence activation and validation](/privacy/#pro-licence), which runs only if you enter a Manta Pro licence key. Free installs never contact `billing.mantadb.dev`. See the privacy policy for what Manta connects to.
