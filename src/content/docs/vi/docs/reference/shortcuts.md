---
title: Phím tắt
description: Phím tắt mặc định của Manta trên Linux, Windows và macOS, và cách thay đổi chúng.
sidebar:
  order: 3
---

Mở danh sách đầy đủ trong ứng dụng bằng **Keyboard Shortcuts** (`Ctrl+/` trên Linux và Windows, `Cmd+/` trên macOS). Một số phím tắt dùng `Ctrl` trên mọi OS, kể cả macOS. Các bảng dưới đây ghi chính xác phím cho từng thao tác.

## Workspace

| Thao tác | Linux / Windows | macOS |
|---|---|---|
| Command palette | `Ctrl+K` hoặc `Ctrl+Shift+P` | `Ctrl+K` hoặc `Ctrl+Shift+P` |
| Mở table | `Ctrl+O` | `Ctrl+O` |
| Query mới | `Ctrl+N` | `Ctrl+N` |
| Mở Approvals | `Ctrl+Shift+A` | `Ctrl+Shift+A` |
| Bật/tắt explorer (sidebar) | `Ctrl+B` | `Ctrl+B` |
| Bật/tắt dock bên phải | `Ctrl+Shift+B` | `Ctrl+Shift+B` |
| Đóng pane | `Ctrl+W` | `Ctrl+W` |
| Xuất dữ liệu | `Ctrl+Shift+X` | `Cmd+Shift+X` |
| Nhập file | `Ctrl+Shift+I` | `Cmd+Shift+I` |
| Sơ đồ ER | `Ctrl+Shift+D` | `Cmd+Shift+D` |
| Compare & Sync | `Ctrl+Shift+Y` | `Cmd+Shift+Y` |
| Settings | `Ctrl+,` | `Cmd+,` |
| Phím tắt | `Ctrl+/` | `Cmd+/` |
| Phóng to (tỉ lệ UI) | `Ctrl+=` hoặc `Ctrl++` | `Cmd+=` hoặc `Cmd++` |
| Thu nhỏ (tỉ lệ UI) | `Ctrl+-` | `Cmd+-` |
| Đặt lại tỉ lệ UI (100%) | `Ctrl+0` | `Cmd+0` |
| Đóng overlay hoặc hộp thoại | `Esc` | `Esc` |

## Tab, pane và agent

| Thao tác | Linux / Windows | macOS |
|---|---|---|
| Tab mới | `Ctrl+Shift+T` | `Cmd+T` |
| Chia sang phải | `Ctrl+Shift+O` | `Cmd+D` |
| Chia xuống dưới | `Ctrl+Shift+J` | `Cmd+Shift+J` |
| Đóng tab | `Ctrl+Shift+W` | `Cmd+Shift+W` |
| Phóng to pane | `Ctrl+Shift+M` | `Cmd+Shift+M` |
| Chọn tab 1 đến 9 | `Ctrl+1` … `Ctrl+9` | `Cmd+1` … `Cmd+9` |
| Tab tiếp theo | `Ctrl+Tab`, `Ctrl+PageDown` hoặc `Alt+]` | `Ctrl+Tab`, `Ctrl+PageDown` hoặc `Option+]` |
| Tab trước | `Ctrl+Shift+Tab`, `Ctrl+PageUp` hoặc `Alt+[` | `Ctrl+Shift+Tab`, `Ctrl+PageUp` hoặc `Option+[` |
| Đổi tên tab | `F2` | `F2` |
| Focus pane trái / dưới / trên / phải | `Alt+H` / `Alt+J` / `Alt+K` / `Alt+L` | `Option+H` / `Option+J` / `Option+K` / `Option+L` |
| Focus pane trái / phải | `Alt+Left` / `Alt+Right` | `Option+Left` / `Option+Right` |
| Hoán đổi pane trái / dưới / trên / phải | `Alt+Shift+H` / `J` / `K` / `L` | `Option+Shift+H` / `J` / `K` / `L` |
| Agent tiếp theo | `Alt+Down` | `Option+Down` |
| Agent trước | `Alt+Up` | `Option+Up` |

Tab mới, chia sang phải và chia xuống dưới đều mở menu **+** để bạn chọn thứ cần mở ở đó, kể cả một agent.

## Terminal của agent

Khi terminal của agent đang được focus, hầu hết phím được chuyển tới agent. Các phím tắt Manta sau vẫn hoạt động ở đó:

- `Ctrl+Shift` kèm `A`, `B`, `P`, `T`, `O`, `J`, `W` hoặc `M`
- phóng to, thu nhỏ và đặt lại tỉ lệ UI
- chọn tab 1 đến 9, tab tiếp theo và tab trước
- focus, hoán đổi và chuyển agent bằng `Alt` (`Option` trên macOS)
- trên macOS: `Cmd+T`, `Cmd+D`, `Cmd+Shift+J`, `Cmd+Shift+W` và `Cmd+Shift+M`

`Ctrl+W` (đóng pane) không có tác dụng bên trong terminal của agent.

## SQL editor

| Thao tác | Linux / Windows | macOS |
|---|---|---|
| Chạy query (vùng chọn, hoặc câu lệnh tại con trỏ) | `Ctrl+Enter` | `Cmd+Enter` |
| Chạy tất cả query | `Ctrl+Shift+Enter` | `Cmd+Shift+Enter` |
| Lưu query | `Ctrl+S` | `Cmd+S` |
| Định dạng SQL | `Ctrl+Shift+L` | `Cmd+Shift+L` |
| Explain | `Ctrl+E` | `Cmd+E` |
| Explain analyze | `Ctrl+Shift+E` | `Cmd+Shift+E` |
| Bật/tắt lịch sử query | `Ctrl+Shift+H` | `Cmd+Y` |

Trong danh sách lịch sử: `Enter` mở một mục, `Delete` xóa mục đó (trên macOS còn có `Cmd+Backspace`), và `Ctrl+C` / `Cmd+C` sao chép mục đó.

## Data grid

| Thao tác | Linux / Windows | macOS | Nơi dùng |
|---|---|---|---|
| Di chuyển giữa các ô | Phím mũi tên | Phím mũi tên | Table và kết quả query |
| Bật/tắt cell inspector | `Space` | `Space` | Table và kết quả query |
| Sao chép ô hoặc các dòng đã chọn | `Ctrl+C` | `Cmd+C` | Table và kết quả query |
| Tìm và thay thế | `Ctrl+F` | `Cmd+F` | Table |
| Tìm | `Ctrl+F` | `Cmd+F` | Kết quả query |
| Commit các chỉnh sửa đang chờ | `Ctrl+S` | `Cmd+S` | Table và cell inspector |
| Hoàn tác chỉnh sửa đang chờ | `Ctrl+Z` | `Cmd+Z` | Table |
| Xóa các dòng đã chọn | `Delete` | `Delete` hoặc `Cmd+Backspace` | Table |
| Xem nhanh foreign key | `Ctrl+Enter` | `Cmd+Enter` | Table |
| Xem nhanh foreign key | `Alt+Enter` | `Option+Enter` | Kết quả query |

Shift-click chọn một dải dòng. `Ctrl`-click (`Cmd`-click trên macOS) chọn hoặc bỏ chọn một dòng.

## Sơ đồ ER

| Thao tác | Linux / Windows | macOS |
|---|---|---|
| Làm mới | `Ctrl+R` | `Cmd+R` |

## Thay đổi phím tắt

1. Mở **Keyboard Shortcuts**.
2. Click vào dòng bạn muốn đổi. Dòng đó hiển thị `Press keys… (Esc to cancel)`.
3. Nhấn tổ hợp phím mới. Tổ hợp phải dùng `Ctrl`, `Cmd` hoặc `Alt`, hoặc là một phím chức năng từ `F1` đến `F12`.

Nếu tổ hợp đã được dùng, hộp thoại cảnh báo rằng binding mới sẽ được ưu tiên. Dùng **Reset to default** trên một dòng, hoặc **Reset defaults** cho tất cả. Thay đổi có hiệu lực ngay.

Một vài phím không thể gán lại: `Esc`, điều hướng bằng phím mũi tên, `Space`, sao chép, xóa dòng, và xem nhanh foreign key trong kết quả query.

Các thiết lập ghi đè được lưu trong `ui.json` dưới `shortcut_overrides`. Một tổ hợp tùy chỉnh thay thế mọi tổ hợp mặc định của thao tác đó.

## Chế độ Vim

SQL editor có chế độ Vim tùy chọn với các mode Normal, Insert và Visual. Bật nó bằng **Vim Mode** trong menu **…** của tab query. Click vào badge `VIM` hoặc dùng cùng mục menu đó để tắt. Các tổ hợp có `Ctrl`, `Cmd` hoặc `Alt` bỏ qua chế độ Vim.
