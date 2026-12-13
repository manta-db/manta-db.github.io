---
title: Tải Manta
description: Cài Manta trên Linux, macOS hoặc Windows bằng một lệnh hoặc gói phát hành, và đọc chính sách ký mã.
---

Manta miễn phí và mã nguồn mở (AGPL-3.0-or-later). Mọi bản build trên trang này đều lấy từ [GitHub Releases](https://github.com/manta-db/manta/releases) của repo công khai, do GitHub Actions build từ mã nguồn trong repo đó.

## Cài bằng một lệnh

Trên Linux và macOS:

```bash
curl -fsSL https://github.com/manta-db/manta/releases/latest/download/install.sh | sh
```

Trên Windows, trong PowerShell:

```powershell
irm https://github.com/manta-db/manta/releases/latest/download/install.ps1 | iex
```

Chạy lại đúng lệnh đó để cập nhật Manta. Các script cài sẽ tải và chạy code, nên bạn có thể đọc [install.sh](https://github.com/manta-db/manta/blob/main/packaging/install.sh) hoặc [install.ps1](https://github.com/manta-db/manta/blob/main/packaging/install.ps1) trước. Đặt `MANTA_VERSION=0.1.0` để cài một phiên bản cụ thể.

## Gói cài đặt

Tải bộ cài và bản portable từ [GitHub Releases](https://github.com/manta-db/manta/releases).

| Nền tảng | Gói | Cài đặt |
|---|---|---|
| Debian / Ubuntu | `.deb` | `sudo apt install ./manta-*-linux-amd64.deb` |
| Fedora / RHEL / openSUSE | `.rpm` | `sudo dnf install ./manta-*-linux-x86_64.rpm` |
| Arch Linux / Manjaro | `.pkg.tar.zst` | `sudo pacman -U manta-*-linux-x86_64.pkg.tar.zst` |
| Linux (mọi bản phân phối) | `.AppImage`, `.tar.gz` | `chmod +x manta-*-linux-x86_64.AppImage && ./manta-*-linux-x86_64.AppImage` |
| macOS (Apple Silicon / Intel) | `.dmg` | Mở `Manta-*-macos-*.dmg` rồi kéo `Manta.app` vào `Applications` |
| Windows (x86_64) | `setup.exe`, `portable.zip` | Chạy `manta-*-setup.exe`, hoặc giải nén `manta-*-portable.zip` |

Mỗi bản phát hành có file `SHA256SUMS.txt`. Kiểm tra file đã tải với nó:

```bash
sha256sum --check --ignore-missing SHA256SUMS.txt
```

Xem [Cài đặt](/vi/docs/start/install/) để biết về CLI đi kèm và cách build từ mã nguồn.

<span id="code-signing-policy"></span>

## Chính sách ký mã

Free code signing provided by [SignPath.io](https://about.signpath.io), certificate by [SignPath Foundation](https://signpath.org).

(Ký mã miễn phí do SignPath.io cung cấp, chứng chỉ do SignPath Foundation cấp.)

### Những gì được ký

Bộ cài Windows (`manta-*-setup.exe`) và các chương trình bên trong (`manta-app.exe` và `manta.exe`). Chúng được build bởi [workflow phát hành](https://github.com/manta-db/manta/blob/main/.github/workflows/release.yml) trên GitHub Actions, từ một commit đã gắn tag của [repo công khai](https://github.com/manta-db/manta). Không có bản build nào từ máy cá nhân được ký.

### Vai trò trong nhóm

- **Người commit và review:** [thành viên của tổ chức manta-db](https://github.com/orgs/manta-db/people). Thay đổi từ người khác đến dưới dạng pull request và được một người commit review trước khi merge.
- **Người duyệt ký:** Harry Nguyen, người bảo trì. Mỗi yêu cầu ký đều được duyệt thủ công trước khi bản phát hành được công bố.

### Quyền riêng tư

Chương trình này không truyền bất kỳ thông tin nào tới hệ thống mạng khác, trừ khi người dùng hoặc người cài đặt, vận hành nó yêu cầu cụ thể, ngoại trừ việc kiểm tra cập nhật được mô tả trong [chính sách quyền riêng tư](/vi/privacy/#update-checks) (bạn có thể tắt việc này) và [kích hoạt, kiểm tra giấy phép Pro](/vi/privacy/#pro-licence) (chỉ chạy khi bạn nhập key Manta Pro). Bản Free không bao giờ liên hệ `billing.mantadb.dev`. Xem chính sách quyền riêng tư để biết Manta kết nối tới đâu.
