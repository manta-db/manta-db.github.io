---
title: Theme và giao diện
description: Theme tích hợp sẵn, chế độ sáng và tối, theme JSON tùy chỉnh, nhập theme VS Code, tỉ lệ UI và cỡ chữ.
sidebar:
  order: 6
---

Thiết lập giao diện nằm trong Settings → **Appearance**.

## Chế độ

**Mode** là **System** (mặc định), **Light** hoặc **Dark**. Bạn chọn một theme tối và một theme sáng. Ở chế độ System, Manta chuyển giữa hai theme khi giao diện của OS thay đổi.

Từ command palette: **Theme: Light**, **Theme: Dark**, **Theme: System** và **Appearance: Switch Theme…**.

## Theme tích hợp sẵn

Manta đi kèm 14 theme.

| Tối | Sáng |
|---|---|
| Manta Dark (mặc định) | Manta Light (mặc định) |
| Catppuccin Mocha | Catppuccin Latte |
| Tokyo Night | GitHub Light |
| Dracula | Solarized Light |
| One Dark Pro | Gruvbox Light |
| Nord | |
| Gruvbox Dark | |
| Rosé Pine | |
| GitHub Dark | |

## Trình sửa theme

Click **Edit theme** để mở trình sửa theme. Màu được nhóm thành **Surfaces**, **Text & Accent**, và **Semantics & SQL Syntax**. Thay đổi được lưu ngay khi bạn thực hiện. Sửa một theme tích hợp sẵn sẽ lưu thay đổi của bạn thành một bản sao.

Phần xem trước hiển thị badge độ tương phản cho chữ trên panel, chữ mờ trên vùng chọn, và chữ trên màu accent. Badge hiển thị `AA` khi tỉ lệ ít nhất là 4.5:1, ngược lại hiển thị `Low`.

Trình sửa còn có **Revert to when opened**, **Duplicate**, **Export…** và **Delete theme**.

## Nhập theme VS Code

Click **Import VS Code theme**, hoặc chạy **Appearance: Import Theme…** từ command palette, và chọn một file `.json`. Manta chấp nhận:

- một theme màu của VS Code (JSONC có comment và dấu phẩy cuối đều được)
- một theme đã export từ Manta

Theme được nhập sẽ được lưu và kích hoạt. Manta ánh xạ các màu workbench của VS Code (editor, sidebar, thanh tiêu đề, danh sách, màu ANSI của terminal và các màu khác) sang màu của chính nó, và lấy màu cú pháp SQL từ `tokenColors` của theme. Với theme VS Code, Manta nâng các màu text, muted, success, warning và danger lên độ tương phản ít nhất 4.5:1 so với panel nếu cần.

Theme là sáng hay tối tùy theo `type` của nó, hoặc theo độ sáng nền nếu thiếu `type`.

## Theme JSON tùy chỉnh

Theme tùy chỉnh là các file JSON trong thư mục `themes` thuộc thư mục config của Manta, mỗi theme một file. Trên Linux đó là `~/.config/manta/themes/`. Settings → **Data** hiển thị thư mục chính xác trên hệ thống của bạn dưới **Custom Themes**. Các file được nạp lúc khởi động.

```json
{
  "id": "my-theme",
  "name": "My Theme",
  "kind": "dark",
  "core": {
    "bg": 1447448, "sidebar": 1908000, "panel": 2105379, "border": 3026483,
    "text": 15132392, "muted": 9671577, "accent": 14251863,
    "success": 2278750, "warning": 15905866, "danger": 16281969,
    "sql_keyword": 6333946, "sql_string": 4906624
  },
  "overrides": { "sql_comment": 7434618 }
}
```

- `kind` là `dark` hoặc `light`.
- `core` cần đủ cả 12 key như trên.
- `overrides` là tùy chọn. Các key: `sidebar2`, `tabbar`, `terminal_bg`, `grid_line`, `accent_fill`, `selected`, `hover`, `zebra`, `thead`, `popover`, `popover_border`, `sql_comment`, `sql_number`, `sql_function`, `sql_type`, `sql_operator`, và `terminal_ansi` (16 mảng `[r, g, b]`).

:::caution
Màu trong file theme của Manta là số nguyên thập phân của giá trị `0xRRGGBB`, không phải chuỗi `"#hex"`. File dùng chuỗi hex sẽ không được nạp. Để bắt đầu từ màu hex, hãy nhập một theme VS Code hoặc export một theme có sẵn từ trình sửa.
:::

Nếu một `id` trùng với theme tích hợp sẵn, `-custom` được thêm vào cuối. Id trùng nhau nhận thêm `-2`, `-3` và cứ thế. File không đọc được sẽ bị bỏ qua.

## Tỉ lệ UI

**UI scale** có năm mức: 90, 100, 110, 120 và 130 %. Nó thay đổi tỉ lệ của sidebar, tab, hộp thoại và menu.

| Thao tác | Linux / Windows | macOS |
|---|---|---|
| Phóng to | `Ctrl+=` | `Cmd+=` |
| Thu nhỏ | `Ctrl+-` | `Cmd+-` |
| Đặt lại về 100 % | `Ctrl+0` | `Cmd+0` |

## Font và mật độ

Manta nhúng Geist cho giao diện và JetBrains Mono cho code và dữ liệu. Không có thiết lập font family.

- **Data and code font size**: 12 đến 18 px, mặc định 14 px. Áp dụng cho data grid, SQL editor, cell inspector và terminal của agent.
- **Grid density**: **Standard** hoặc **Compact**.

## Nơi lưu thiết lập

Thiết lập giao diện, phím tắt ghi đè và cờ chế độ Vim được lưu trong `ui.json` ở thư mục config của Manta (`~/.config/manta/ui.json` trên Linux). Settings → **Data** liệt kê đường dẫn chính xác dưới **UI Preferences**.
