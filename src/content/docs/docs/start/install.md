---
title: Install
description: Install Manta on Linux, macOS or Windows from a release package, or build it from source.
sidebar:
  order: 2
---

## Packages

Download installers and portable builds from [GitHub Releases](https://github.com/manta-db/manta/releases).

| Platform | Package | Install |
|---|---|---|
| Ubuntu 22.04+, Linux Mint 21+, Debian 12+ | `.deb` | `sudo apt install ./manta-*-linux-amd64.deb` |
| Fedora 36+, RHEL 10, openSUSE Tumbleweed | `.rpm` | `sudo dnf install ./manta-*-linux-x86_64.rpm` |
| Arch Linux / Manjaro | `.pkg.tar.zst` | `sudo pacman -U manta-*-linux-x86_64.pkg.tar.zst` |
| Linux (universal, glibc 2.35+) | `.AppImage`, `.tar.gz` | `chmod +x manta-*-linux-x86_64.AppImage && ./manta-*-linux-x86_64.AppImage` |
| Linux on ARM64 | same packages with `arm64` / `aarch64` in the name | `sudo apt install ./manta-*-linux-arm64.deb`, or the `aarch64` `.rpm`, `.pkg.tar.zst`, `.AppImage`, `.tar.gz` |
| macOS (Apple Silicon / Intel) | `.dmg` | Open `Manta-*-macos-*.dmg` and drag `Manta.app` to `Applications` |
| Windows (x86_64) | `setup.exe`, `portable.zip` | Run `manta-*-setup.exe`, or unzip `manta-*-portable.zip` |

Each release has a `SHA256SUMS.txt` file. Check your download against it:

```bash
sha256sum --check --ignore-missing SHA256SUMS.txt
```

The `.deb`, `.rpm` and `.pkg.tar.zst` packages install the desktop entry and icons.

:::caution
macOS and Windows release binaries are not yet notarized or Authenticode-signed. Your OS may warn you the first time you open Manta.
:::

## The bundled CLI

Every package ships two binaries side by side:

- `manta-app`: the desktop app.
- `manta`: the CLI and MCP server that agents use to reach the database.

Agents launched from Manta look for `manta` next to `manta-app`. If it is missing, the agent tab shows a warning and agents cannot reach the database. The CLI and MCP server work on Linux and macOS over Unix domain sockets, and on Windows over owner-restricted Named Pipes.

## Build from source

Install the system dependencies first.

On Ubuntu or Debian:

```bash
sudo apt install build-essential pkg-config \
  libxkbcommon-x11-dev libx11-xcb-dev libvulkan-dev libdbus-1-dev \
  libfontconfig-dev libfreetype-dev
```

On macOS, install the Xcode Command Line Tools with `xcode-select --install`. On Windows, install the Visual Studio C++ Build Tools.

Build the app and the CLI together so `manta` sits next to `manta-app`:

```bash
git clone https://github.com/manta-db/manta
cd manta
cargo build -p manta-app -p manta-cli
target/debug/manta-app
```

### Desktop entry on Linux

Source builds write `~/.local/share/applications/manta.desktop` and a 256px icon on first start, unless a system package already provides `manta.desktop`. The entry points to the binary that was running. To install every icon size instead, so launchers, docks and Wayland match the app id `manta`:

```bash
for s in 16 24 32 48 64 128 256 512; do
  install -Dm644 crates/manta-app/assets/logo/desktop/manta-$s.png \
    ~/.local/share/icons/hicolor/${s}x${s}/apps/manta.png
done
install -Dm644 crates/manta-app/assets/logo/manta.desktop ~/.local/share/applications/manta.desktop
```

This entry runs `Exec=manta-app`, so the binary must be on your `PATH`. Edit the entry otherwise.

### SQLCipher build

Encrypted SQLite databases need the `sqlcipher` feature of `manta-drivers` instead of the default `sqlite` feature. The two are mutually exclusive. The SQLCipher build compiles a vendored OpenSSL, which needs `perl`.

```bash
cargo build -p manta-drivers --no-default-features --features sqlcipher,postgres,mysql
```

To build the app with SQLCipher, switch that dependency feature in `crates/manta-app/Cargo.toml`.

## Next step

[Make your first connection](../first-connection/).
