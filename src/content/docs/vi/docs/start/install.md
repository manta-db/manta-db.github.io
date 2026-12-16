---
title: Cài đặt
description: Cài Manta trên Linux, macOS hoặc Windows từ gói phát hành, hoặc build từ mã nguồn.
sidebar:
  order: 2
---

## Gói cài đặt

Tải bộ cài và bản portable từ [GitHub Releases](https://github.com/manta-db/manta/releases).

| Nền tảng | Gói | Cài đặt |
|---|---|---|
| Ubuntu 22.04+, Linux Mint 21+, Debian 12+ | `.deb` | `sudo apt install ./manta-*-linux-amd64.deb` |
| Fedora 36+, RHEL 10, openSUSE Tumbleweed | `.rpm` | `sudo dnf install ./manta-*-linux-x86_64.rpm` |
| Arch Linux / Manjaro | `.pkg.tar.zst` | `sudo pacman -U manta-*-linux-x86_64.pkg.tar.zst` |
| Linux (dùng chung, glibc 2.35+) | `.AppImage`, `.tar.gz` | `chmod +x manta-*-linux-x86_64.AppImage && ./manta-*-linux-x86_64.AppImage` |
| Linux trên ARM64 | cùng các gói, tên có `arm64` / `aarch64` | `sudo apt install ./manta-*-linux-arm64.deb`, hoặc `.rpm`, `.pkg.tar.zst`, `.AppImage`, `.tar.gz` bản `aarch64` |
| macOS (Apple Silicon / Intel) | `.dmg` | Mở `Manta-*-macos-*.dmg` và kéo `Manta.app` vào `Applications` |
| Windows (x86_64) | `setup.exe`, `portable.zip` | Chạy `manta-*-setup.exe`, hoặc giải nén `manta-*-portable.zip` |

Mỗi bản phát hành có file `SHA256SUMS.txt`. Kiểm tra file đã tải với nó:

```bash
sha256sum --check --ignore-missing SHA256SUMS.txt
```

Các gói `.deb`, `.rpm` và `.pkg.tar.zst` cài sẵn desktop entry và icon.

:::caution
Bản phát hành cho macOS và Windows chưa được notarize hay ký Authenticode. Hệ điều hành có thể cảnh báo khi bạn mở Manta lần đầu.
:::

## CLI đi kèm

Mỗi gói có hai binary nằm cạnh nhau:

- `manta-app`: ứng dụng desktop.
- `manta`: CLI và MCP server mà agent dùng để truy cập database.

Agent được mở từ Manta sẽ tìm `manta` nằm cạnh `manta-app`. Nếu thiếu, tab agent hiện cảnh báo và agent không truy cập được database. CLI và MCP server chạy trên Linux và macOS qua Unix domain socket, trên Windows qua Named Pipe chỉ chủ sở hữu mới truy cập được.

## Build từ mã nguồn

Cài các thư viện hệ thống trước.

Trên Ubuntu hoặc Debian:

```bash
sudo apt install build-essential pkg-config \
  libxkbcommon-x11-dev libx11-xcb-dev libvulkan-dev libdbus-1-dev \
  libfontconfig-dev libfreetype-dev
```

Trên macOS, cài Xcode Command Line Tools bằng `xcode-select --install`. Trên Windows, cài Visual Studio C++ Build Tools.

Build app và CLI cùng lúc để `manta` nằm cạnh `manta-app`:

```bash
git clone https://github.com/manta-db/manta
cd manta
cargo build -p manta-app -p manta-cli
target/debug/manta-app
```

### Desktop entry trên Linux

Bản build từ mã nguồn tự ghi `~/.local/share/applications/manta.desktop` và icon 256px ở lần khởi động đầu tiên, trừ khi đã có gói hệ thống cung cấp `manta.desktop`. Entry trỏ tới binary đang chạy lúc đó. Nếu muốn cài đủ mọi cỡ icon để launcher, dock và Wayland nhận đúng app id `manta`:

```bash
for s in 16 24 32 48 64 128 256 512; do
  install -Dm644 crates/manta-app/assets/logo/desktop/manta-$s.png \
    ~/.local/share/icons/hicolor/${s}x${s}/apps/manta.png
done
install -Dm644 crates/manta-app/assets/logo/manta.desktop ~/.local/share/applications/manta.desktop
```

Entry này chạy `Exec=manta-app`, nên binary phải nằm trong `PATH`. Nếu không, hãy sửa entry.

### Build với SQLCipher

Database SQLite được mã hóa cần feature `sqlcipher` của `manta-drivers` thay cho feature mặc định `sqlite`. Hai feature này loại trừ nhau. Bản build SQLCipher biên dịch kèm OpenSSL (vendored), cần có `perl`.

```bash
cargo build -p manta-drivers --no-default-features --features sqlcipher,postgres,mysql
```

Để build app với SQLCipher, đổi feature của dependency đó trong `crates/manta-app/Cargo.toml`.

## Bước tiếp theo

[Tạo connection đầu tiên](../first-connection/).
