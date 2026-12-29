---
title: Theme và giao diện
description: Theme tích hợp sẵn, chế độ sáng và tối, theme JSON tùy chỉnh, nhập theme VS Code, tỉ lệ UI và cỡ chữ.
sidebar:
  order: 6
---

Thiết lập giao diện nằm trong Settings → **Appearance**. Trang này có ba nhóm: **Language**, **Theme** và **Text and density**.

## Ngôn ngữ

Manta có 14 ngôn ngữ: Anh, Việt, Trung (giản thể và phồn thể), Nhật, Hàn, Tây Ban Nha, Bồ Đào Nha (Brazil), Pháp, Đức, Nga, Ukraina, Thổ Nhĩ Kỳ và Ả Rập. Ứng dụng khởi động bằng ngôn ngữ của hệ thống. Chọn ngôn ngữ khác trong **Language**.

SQL, lỗi từ database và CLI `manta` vẫn là tiếng Anh. Chữ Ả Rập đã được dịch, nhưng bố cục vẫn chạy từ trái sang phải. Tài liệu này dùng tên nút và menu bằng tiếng Anh.

## Chế độ

**Mode** là **System** (mặc định), **Light** hoặc **Dark**.

Bạn chọn một theme cho ô **Dark** và một theme cho ô **Light**. Mỗi hàng hiển thị các theme phù hợp dưới dạng ô vuông, theme tích hợp sẵn trước rồi đến theme của bạn. Click một ô để chọn nó cho ô đó; ô đang được chọn có viền màu accent.

| Mode | Theme đang dùng |
|---|---|
| **System** | Theme ở ô Dark khi OS đang ở chế độ tối, ngược lại là theme ở ô Light. Manta đổi ngay khi giao diện của OS thay đổi. |
| **Light** | Luôn là theme ở ô Light. |
| **Dark** | Luôn là theme ở ô Dark. |

Khi mode đang cố định, chọn một ô ở hàng còn lại sẽ đổi luôn mode. Ví dụ, click một theme sáng khi **Mode** là **Dark** sẽ đặt mode thành **Light**. Ở mode **System**, một click chỉ đổi lựa chọn của hàng đó.

Nếu theme đã lưu không còn tồn tại, chẳng hạn vì file của nó đã bị xóa, Manta quay về **Manta Dark** hoặc **Manta Light**.

### Từ command palette

| Thao tác | Tác dụng |
|---|---|
| **Theme: Light**, **Theme: Dark**, **Theme: System** | Đặt mode. Mode hiện tại được đánh dấu `current`. |
| **Appearance: Switch Theme…** | Mở Settings → **Appearance**. Hiển thị tên theme đang dùng. |
| **Appearance: Import Theme…** | Mở Settings → **Appearance** và hộp chọn file để [nhập theme](#nhập-theme-vs-code). |

## Theme tích hợp sẵn

Manta đi kèm 14 theme. Bạn không thể sửa hay xóa chúng, nhưng có thể sửa một bản sao.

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

Id của chúng là tên viết theo kebab case, ví dụ `manta-dark`, `one-dark-pro`, `rose-pine` và `solarized-light`.

## Trình sửa theme

Click **Edit theme** dưới **Your themes** để sửa theme đang dùng. Nhấn `Esc` để quay lại **Appearance**.

### Những gì bạn có thể đổi

| Trường | Mô tả |
|---|---|
| **Name** | Tên hiển thị của theme. Đổi tên không đổi tên file. |
| **Base** | **Dark** hoặc **Light**. Theme tối nằm ở ô Dark, theme sáng ở ô Light. |
| Màu | 12 màu chính bên dưới. Mỗi màu có một ô hex và một bộ chọn màu. |

Ô hex nhận `#RRGGBB`. Khi bạn nhấn `Enter` hoặc rời ô, dạng ngắn `#RGB` cũng được chấp nhận và được mở rộng.

Các màu được chia thành ba nhóm:

| Nhóm | Màu |
|---|---|
| **Surfaces** | **Background**, **Secondary Surface**, **Panel**, **Border** |
| **Text & Accent** | **Text**, **Muted Text**, **Accent** |
| **Semantics & SQL Syntax** | **Success**, **Warning**, **Danger**, **SQL Keyword**, **SQL String** |

Đổi một màu chính cũng xóa các [override](#overrides) chi tiết hơn được suy ra từ nó, để chúng được tính lại:

| Bạn đổi | Override bị xóa |
|---|---|
| **Background** hoặc **Secondary Surface** | `sidebar2`, `tabbar`, `terminal_bg`, `zebra`, `thead` |
| **Panel** | `hover`, `selected`, `zebra`, `thead`, `popover`, `grid_line`, `terminal_bg` |
| **Border** | `grid_line`, `popover_border` |
| **Accent** | `accent_fill` |

Override cú pháp SQL và màu ANSI của terminal được giữ nguyên.

### Xem trước trực tiếp và badge độ tương phản

**Live Preview** hiển thị một sidebar, grid và đoạn SQL mẫu bằng các màu đang sửa. Toàn bộ ứng dụng cũng được vẽ lại bằng các màu đó khi trình sửa đang mở.

Ba badge hiển thị tỉ lệ tương phản, ví dụ `Text/Panel 7.2:1 AA`:

| Badge | Đo |
|---|---|
| `Text/Panel` | Chữ trên panel |
| `Muted/Selected` | Chữ mờ trên hàng đang chọn |
| `Accent/OnAccent` | Chữ trên nút tô màu accent |

Badge kết thúc bằng `AA` khi tỉ lệ ít nhất là 4.5:1, ngược lại là `Low`. Badge `Low` chỉ là cảnh báo; theme vẫn được lưu.

### Lưu

Thay đổi được lưu trong lúc bạn sửa, khoảng 300 ms sau lần sửa cuối, và theme đang sửa trở thành theme đang dùng.

- **Theme tùy chỉnh**: file của chính theme đó được cập nhật.
- **Theme tích hợp sẵn**: không có gì được ghi cho đến khi bạn đổi một thứ gì đó. Lần đổi đầu tiên lưu một bản sao và chọn nó. Bản sao có tên `<Name> (custom)`, trừ khi bạn đã đổi tên trước đó. Theme tích hợp sẵn giữ nguyên.

### Thao tác

| Nút | Tác dụng |
|---|---|
| **Revert to when opened** | Khôi phục theme về trạng thái lúc bạn mở trình sửa. Với bản sao của theme tích hợp sẵn, bản sao bị xóa và theme tích hợp sẵn được chọn lại. Bị vô hiệu khi không có gì để khôi phục. |
| **Duplicate** | Lưu theme hiện tại, rồi tạo và mở một bản sao tên `<Name> Copy`. |
| **Export…** | Lưu theme thành một file JSON. Tên file gợi ý là tên theme viết theo kebab case kèm `.json`. Hộp thoại mở ở thư mục theme tùy chỉnh nếu thư mục đó tồn tại. |
| **Delete theme** | Chỉ có với theme tùy chỉnh đã lưu. Hỏi `Delete "<name>"? This removes its file.` rồi quay lại **Appearance**. Ô nào đang dùng theme này sẽ quay về **Manta Dark** hoặc **Manta Light**. |

## Nhập theme VS Code

Click **Import VS Code theme**, hoặc chạy **Appearance: Import Theme…** từ command palette, rồi chọn một file. Manta chấp nhận:

- một theme màu của VS Code
- một theme đã export từ Manta

Cả hai đều có thể là JSONC: comment `//` và `/* */`, dấu phẩy cuối và UTF-8 BOM đều được.

Theme được nhập sẽ được lưu vào thư mục theme tùy chỉnh và được kích hoạt ở ô của nó. Một banner hiển thị `Imported "<name>" and activated it.` kèm **Edit in Theme Editor** để mở nó.

Tên lấy từ trường `name` của file, hoặc từ tên file nếu không có. Id được tạo từ tên theo kebab case. Nếu id đó đã bị một theme tích hợp sẵn hoặc một theme tùy chỉnh khác dùng, Manta thêm `-2`, `-3` và cứ thế.

Việc nhập thất bại kèm thông báo khi file không phải JSON hoặc JSONC hợp lệ, khi gốc của nó không phải object, hoặc khi nó không có object `core` của Manta lẫn `colors` hay `tokenColors` của VS Code.

### Sáng hay tối

Theme VS Code là tối hay sáng tùy theo trường `type`: `dark` và `hcDark` là tối, `light` và `hcLight` là sáng. Khi không có `type` dùng được, Manta kiểm tra độ sáng của `editor.background`, `background` hoặc `sideBar.background`. Nếu không có màu nào trong số đó, theme là tối.

### Ánh xạ màu

Manta đọc object `colors` của theme. Với mỗi màu, key đầu tiên tìm thấy được dùng. Giá trị trong suốt một phần `#RGBA` và `#RRGGBBAA` được trộn lên màu nằm bên dưới, thường là nền editor. Giá trị trong suốt hoàn toàn bị bỏ qua. Nếu không tìm thấy key nào, giá trị dự phòng được dùng.

| Màu của Manta | Key VS Code, theo thứ tự | Dự phòng |
|---|---|---|
| **Panel** | `editor.background` | Manta Dark hoặc Manta Light |
| **Secondary Surface** | `sideBar.background`, `activityBar.background` | Suy ra từ panel |
| **Background** | `titleBar.activeBackground`, `activityBar.background`, `sideBar.background` | Panel |
| **Text** | `editor.foreground`, `foreground`, rồi màu chữ mặc định trong `tokenColors` | Mặc định của Manta |
| **Border** | `panel.border`, `sideBar.border`, `editorGroup.border` | Suy ra từ panel và text |
| **Muted Text** | `descriptionForeground`, `tab.inactiveForeground`, `editorLineNumber.foreground` | Suy ra từ text và panel |
| **Accent** | `button.background`, `focusBorder`, `textLink.foreground`, `activityBarBadge.background` | Mặc định của Manta |
| **Success** | `gitDecoration.addedResourceForeground`, `terminal.ansiGreen` | Mặc định của Manta |
| **Warning** | `editorWarning.foreground`, `terminal.ansiYellow` | Mặc định của Manta |
| **Danger** | `editorError.foreground`, `terminal.ansiRed` | Mặc định của Manta |
| `tabbar` | `editorGroupHeader.tabsBackground`, `tab.inactiveBackground` | Secondary Surface |
| `selected` | `list.activeSelectionBackground`, `list.inactiveSelectionBackground` | Suy ra |
| `hover` | `list.hoverBackground` | Suy ra |
| `popover` | `editorWidget.background`, `menu.background` | Suy ra |
| `terminal_bg` | `terminal.background`, `panel.background` | Suy ra |
| `terminal_ansi` | `terminal.ansiBlack` đến `terminal.ansiBrightWhite` (16 key) | Màu terminal của Manta cho key nào bị thiếu. Nếu không có key nào trong 16 key, suy ra như ở [Overrides](#overrides). |

"Mặc định của Manta" là màu của Manta Dark hoặc Manta Light, tùy theo loại của theme.

### Màu cú pháp SQL

Màu SQL lấy từ các rule trong `tokenColors` của theme. Manta chấm điểm scope của từng rule cho từng token và giữ kết quả khớp nhất; khi bằng điểm, rule đứng sau thắng.

| Token của Manta | Scope khớp |
|---|---|
| **SQL Keyword** | `keyword`, `storage` và các scope con của chúng, nhưng không gồm `keyword.operator` |
| **SQL String** | `string` và các scope con |
| `sql_comment` | `comment` và các scope con |
| `sql_number` | `constant.numeric`, `constant` |
| `sql_function` | `entity.name.function`, `support.function` và các scope con của chúng |
| `sql_type` | `entity.name.type`, `support.type`, `entity.name.class`, `support.class` |
| `sql_operator` | `keyword.operator` |

Rule không có `scope` cho màu chữ mặc định. Manta dùng nó cho **Text** khi `colors` không có `editor.foreground` hay `foreground`.

### Điều chỉnh độ tương phản

Với theme VS Code, Manta nâng **Text**, **Muted Text**, **Success**, **Warning** và **Danger** lên độ tương phản ít nhất 4.5:1 so với panel nếu cần. Khi có thể, **Text** còn được nâng so với màu hàng đang chọn, sidebar và nền, còn **Muted Text** so với màu hàng đang chọn. Theme export từ Manta giữ nguyên màu; chỉ id được tạo lại từ tên.

:::note
Manta đọc một file. Theme VS Code kéo thêm file khác bằng `include` sẽ được nhập mà không có các màu trong file được include.
:::

## Theme JSON tùy chỉnh

Theme tùy chỉnh là các file JSON trong thư mục `themes` nằm cạnh `ui.json`, mỗi theme một file, tên là `<id>.json`. Theme được nhập, sửa, nhân bản và sao chép đều được lưu ở đây.

| OS | Thư mục |
|---|---|
| Linux | `~/.config/manta/themes/` |
| macOS | `~/Library/Application Support/manta/themes/` |
| Windows | `%APPDATA%\manta\themes\` |

Settings → **Data** hiển thị thư mục chính xác trên hệ thống của bạn dưới **Custom Themes**.

Các file được nạp lúc khởi động, sắp xếp theo tên. File bạn tự thêm hoặc sửa khi Manta đang chạy sẽ được nạp ở lần khởi động sau. Để nạp ngay, hãy nhập nó.

### Định dạng file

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

| Trường | Bắt buộc | Mô tả |
|---|---|---|
| `id` | Có | Id duy nhất, dùng làm tên file. Nếu rỗng hoặc chứa `/`, `\` hay `..`, Manta tạo một id từ `name`. |
| `name` | Có | Tên hiển thị. |
| `kind` | Có | `dark` hoặc `light`. Quyết định theme xuất hiện ở ô nào. |
| `core` | Có | Đủ cả 12 màu chính. |
| `overrides` | Không | Các màu chi tiết hơn. Key nào bị bỏ trống sẽ được suy ra từ `core`. |
| `built_in` | Không | Bị bỏ qua. File trong thư mục này luôn là theme tùy chỉnh. |

:::caution
Màu trong file theme của Manta là số nguyên thập phân của giá trị `0xRRGGBB`, không phải chuỗi `"#hex"`. Ví dụ `#1E1E2E` là `1973806`. File dùng chuỗi hex sẽ không được nạp. Để bắt đầu từ màu hex, hãy nhập một theme VS Code hoặc export một theme có sẵn từ trình sửa.
:::

File trong thư mục này được đọc như JSON nghiêm ngặt. Comment và dấu phẩy cuối khiến file không nạp được; hãy dùng **Import VS Code theme** cho JSONC.

### Màu chính

| Key | Nhãn trong trình sửa | Dùng cho |
|---|---|---|
| `bg` | **Background** | Nền cửa sổ |
| `sidebar` | **Secondary Surface** | Sidebar và các bề mặt phụ khác |
| `panel` | **Panel** | Bề mặt editor, grid và hộp thoại |
| `border` | **Border** | Viền |
| `text` | **Text** | Chữ chính |
| `muted` | **Muted Text** | Chữ phụ |
| `accent` | **Accent** | Vùng chọn, focus và nút chính |
| `success` | **Success** | Trạng thái thành công |
| `warning` | **Warning** | Cảnh báo |
| `danger` | **Danger** | Lỗi và thao tác phá hủy |
| `sql_keyword` | **SQL Keyword** | Từ khóa SQL |
| `sql_string` | **SQL String** | Chuỗi SQL |

### Overrides

Mọi override đều tùy chọn. Khi thiếu một override, Manta suy ra nó như bên dưới.

| Key | Dùng cho | Suy ra từ |
|---|---|---|
| `sidebar2` | Sắc thứ hai của sidebar | Secondary Surface và Background |
| `tabbar` | Thanh tab | Secondary Surface và Background |
| `terminal_bg` | Nền terminal của agent | Background và Panel |
| `grid_line` | Đường kẻ grid | Border và Panel |
| `accent_fill` | Nút tô màu accent | Accent, làm tối dần cho đến khi chữ trên nó đạt 4.5:1 |
| `selected` | Hàng và mục đang chọn | Panel pha về phía Text |
| `hover` | Hàng và mục đang hover | Panel pha về phía Text |
| `zebra` | Sọc hàng xen kẽ | Panel và Background |
| `thead` | Tiêu đề bảng | Panel và Secondary Surface |
| `popover` | Popover | Panel (pha nhẹ về phía Text ở theme tối) |
| `popover_border` | Viền popover | Border pha về phía Text |
| `sql_comment` | Comment SQL (in nghiêng) | Muted Text |
| `sql_number` | Số, boolean, hằng trong SQL | Warning |
| `sql_function` | Hàm SQL | Accent |
| `sql_type` | Kiểu SQL | Trộn SQL Keyword và Success |
| `sql_operator` | Toán tử SQL | SQL Keyword |
| `terminal_ansi` | 16 màu ANSI của terminal, dạng mảng `[r, g, b]` từ 0 đến 255 | Màu terminal của Manta, với red, green, yellow, blue, magenta và cyan lấy từ Danger, Success, Warning, SQL Keyword, Accent và SQL String |

`terminal_ansi` theo thứ tự ANSI: black, red, green, yellow, blue, magenta, cyan, white, rồi tám biến thể bright. Key lạ trong `overrides` bị bỏ qua.

### Id và lỗi

- Nếu một `id` trùng với theme tích hợp sẵn, Manta thêm `-custom` vào cuối, ví dụ `dracula-custom`.
- Nếu hai file có cùng id, file sau nhận thêm `-2`, `-3` và cứ thế. Id được so sánh không phân biệt hoa thường.
- File không có đuôi `.json` bị bỏ qua.
- File không đọc được hoặc không hợp lệ bị bỏ qua và được ghi log. Các theme khác vẫn được nạp.

## Tỉ lệ UI

**UI scale** có năm mức: 90, 100 (mặc định), 110, 120 và 130 %. Nó thay đổi tỉ lệ của sidebar, tab, hộp thoại và menu. Dùng bộ tăng giảm hoặc **Reset** trong Settings, hoặc phím tắt:

| Thao tác | Linux / Windows | macOS |
|---|---|---|
| Phóng to | `Ctrl+=` hoặc `Ctrl++` | `Cmd+=` hoặc `Cmd++` |
| Thu nhỏ | `Ctrl+-` | `Cmd+-` |
| Đặt lại về 100 % | `Ctrl+0` | `Cmd+0` |

Command palette có các thao tác tương ứng: **Zoom In (UI Scale)**, **Zoom Out (UI Scale)** và **Reset UI Scale (100%)**.

## Font và mật độ

Manta nhúng Geist cho giao diện và JetBrains Mono cho code và dữ liệu. Không có thiết lập font family. Nếu không nạp được font nhúng, Manta dùng font hệ thống.

| Thiết lập | Giá trị | Áp dụng cho |
|---|---|---|
| **Data and code font size** | 12 đến 18 px, mỗi bước 1 px, mặc định 14 px. **Reset** đưa về 14 px. | Data grid, SQL editor, cell inspector, terminal của agent |
| **Grid density** | **Standard** (mặc định) hoặc **Compact** | Chiều cao hàng trong bảng và kết quả truy vấn. Hàng Compact thấp hơn và chữ nhỏ hơn 1 px. |

**Toggle Compact Grid Density** trong command palette đổi mật độ mà không cần mở Settings.

## Nơi lưu thiết lập

Thiết lập giao diện được lưu trong `ui.json` ở thư mục config của Manta, cùng với các tùy chọn UI khác như phím tắt ghi đè, cờ chế độ Vim, kích thước trang của grid và tùy chọn lịch sử.

| OS | File |
|---|---|
| Linux | `~/.config/manta/ui.json` |
| macOS | `~/Library/Application Support/manta/ui.json` |
| Windows | `%APPDATA%\manta\ui.json` |

Settings → **Data** liệt kê đường dẫn chính xác dưới **UI Preferences**. Các key giao diện là `theme` (`system`, `light` hoặc `dark`), `dark_theme_id`, `light_theme_id`, `ui_scale`, `mono_font_size` và `grid_density`.
