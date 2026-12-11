---
title: Workspace
description: SQL editor, data grid, structure editor, ER diagram, biểu đồ, export và import, và command palette.
sidebar:
  order: 4
---

Mỗi database đang mở có workspace riêng. Tab chứa bảng, query, agent và các công cụ, và bạn có thể chia tab thành nhiều pane. Mở tab mới từ menu **+** ở hàng tab.

## SQL editor

Mở bằng **New Query** (`Ctrl+N`).

- **Tô màu cú pháp** bằng Tree-sitter.
- **Autocomplete** cho bảng, view, cột, schema, CTE, alias, từ khóa và hàm. Gợi ý hiện ra khi bạn gõ hoặc sau dấu `.`.
- **Format** (`Ctrl+Shift+L`, trên macOS là `Cmd+Shift+L`) định dạng phần đang chọn, hoặc toàn bộ editor: từ khóa viết hoa, thụt lề hai dấu cách. Comment và placeholder `:param` được giữ nguyên.
- **Vim mode**: tùy chọn, bật từ menu **…**. Xem [Phím tắt](../../reference/shortcuts/).

### Chạy query

- **Run** (`Ctrl+Enter`, trên macOS là `Cmd+Enter`) chạy phần đang chọn, hoặc câu lệnh tại con trỏ.
- **Run all** (`Ctrl+Shift+Enter`, trên macOS là `Cmd+Shift+Enter`) chạy mọi câu lệnh trong editor.
- Script có lệnh ghi được chạy trong một transaction, trừ khi nó tự có `BEGIN`/`COMMIT`. SQL Server, ClickHouse, MongoDB và Redis chạy từng câu lệnh một.
- Ô chọn **Limit** giới hạn số dòng trả về: 1K (mặc định), 10K, 50K, 100K hoặc 500K.

Kết quả hiện ở panel dưới với các tab **Results**, **Charts**, **Map**, **Explain** và **History**.

### Tham số

Viết tham số có tên dạng `:name`:

```sql
SELECT * FROM orders WHERE customer_id = :customer AND status = :status;
```

Thanh **Parameters** hiện một ô nhập cho mỗi tên. Số được giữ nguyên, `null` thành `NULL`, còn lại được đặt trong dấu nháy như chuỗi. Ô trống sẽ dừng lần chạy với thông báo `Set a value for :name`. `$1` và `?` không được coi là tham số.

### Lịch sử chạy

Mỗi lần chạy được ghi lại cùng connection, database, SQL, thời điểm, thời lượng và kết quả. Mở lịch sử bằng `Ctrl+Shift+H` (trên macOS là `Cmd+Y`).

- Lọc theo phạm vi (database này, connection này, tất cả), theo kết quả và theo thời gian.
- **Insights** xếp hạng query theo chậm nhất (P95), tổng thời gian, nhiều lỗi nhất và chạy nhiều nhất.
- Mỗi lần chạy có thể nạp lại, chạy trong tab mới, sao chép, lưu hoặc xóa.
- **Pause recording** tạm dừng ghi lịch sử cho đến khi bạn bật lại.

Lịch sử được giữ 30, 90 (mặc định) hoặc 365 ngày, tối đa 10.000 lần chạy, trong thư mục dữ liệu của Manta.

### Query đã lưu

**Save** (`Ctrl+S`, trên macOS là `Cmd+S`) đặt tên và lưu query cho connection và database này. Query đã lưu hiện trong sidebar ở mục **Saved queries** và trong command palette. Menu lưu còn có **Save to File…** và **Open SQL File…**.

**Link SQL Folder…** trong menu của database liên kết một thư mục file `.sql` và hiện trạng thái Git của chúng.

### Explain

**Explain** (`Ctrl+E`, trên macOS là `Cmd+E`) hiện plan của một câu lệnh đọc. **Explain Analyze** (`Ctrl+Shift+E`, trên macOS là `Cmd+Shift+E`) chạy thật câu lệnh và có trên PostgreSQL và MySQL.

| Engine | Câu lệnh Manta chạy |
|---|---|
| PostgreSQL | `EXPLAIN (FORMAT JSON)`, hoặc `EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)` |
| MySQL | `EXPLAIN FORMAT=TREE`, hoặc `EXPLAIN ANALYZE` |
| MariaDB | `EXPLAIN` |
| SQLite | `EXPLAIN QUERY PLAN` |

Plan có các chế độ xem **Diagram**, **Tree**, **Raw** và **Compare**. Trong **Compare**, ghim một baseline rồi chạy Explain lần nữa để thấy thay đổi.

### Hỏi agent

Menu **AI** của editor gửi SQL đang chọn (hoặc toàn bộ editor) cho agent kèm một yêu cầu: **Explain SQL**, **Optimize SQL** hoặc **Fix Error**.

## Data grid

Mở một bảng sẽ hiện dữ liệu trong grid, 500 dòng mỗi trang.

### Sắp xếp và lọc

- Bấm tiêu đề cột để sắp xếp tăng, giảm, rồi tắt. Shift-click thêm một khóa sắp xếp.
- **Filter** mở trình tạo bộ lọc với nhóm AND/OR và các toán tử như `=`, `contains`, `starts with`, `in`, `between`, `is null`, `is empty` và `regex`. **SQL** cho phép gõ trực tiếp mệnh đề `WHERE`.
- Lưu bộ lọc và thêm tô sáng có điều kiện cho dòng hoặc ô.
- **Find & Replace**: `Ctrl+F` (trên macOS là `Cmd+F`).

### Chỉnh sửa

Thay đổi được giữ ở trạng thái chờ (staged) cho đến khi bạn commit.

- Sửa trực tiếp trong ô. Kiểu boolean, enum, set, ngày và giờ có bộ chọn ngay trong ô.
- **+ Row** thêm dòng. Menu của dòng có **Duplicate row**, **Delete row** và **Restore row**.
- **Preview SQL** hiện các câu lệnh sẽ chạy. **Discard** bỏ các thay đổi đang chờ. `Ctrl+Z` (`Cmd+Z`) hoàn tác thay đổi gần nhất.
- **Commit** (`Ctrl+S`, trên macOS là `Cmd+S`) áp dụng thay đổi. Khi có dòng bị xóa, nút chuyển sang màu đỏ và yêu cầu bạn xác nhận.

Manta xác định dòng bằng khóa chính. Nếu không có, Manta dùng index unique không null, `_rowid_` của SQLite, `ctid` của PostgreSQL, hoặc với MySQL và MariaDB là toàn bộ cột kèm `LIMIT 1`. View, bảng không có cách xác định dòng, kết quả query và bảng trên connection read-only thì không sửa được.

Trước mỗi lần commit, Manta lưu giá trị cũ của các dòng bị ảnh hưởng, đã mã hóa, trong 7 ngày. Mở **Rewind** từ menu **…** của bảng để khôi phục. Việc khôi phục không hoàn tác trigger hay cascade.

### Xem giá trị

Nhấn `Space` để bật tắt inspector cho ô hoặc dòng hiện tại. Giá trị JSON có chế độ **Tree** và **Raw**. Giá trị binary có chế độ **Image** và **Hex**, và có thể nạp từ file hoặc lưu ra file.

### Khóa ngoại

- **Peek**: `Ctrl+Enter` (trên macOS là `Cmd+Enter`) trong bảng, `Alt+Enter` trong kết quả query, hiện dòng được tham chiếu trong một popover.
- Menu của ô còn có **Open &lt;table&gt; in new tab** và **Referenced by**.

### Sao chép

Sao chép ô hoặc dòng dưới dạng TSV, CSV, JSON, Markdown, SQL `INSERT`, SQL `UPDATE`, hoặc danh sách `IN (...)` (chỉ với bảng).

## Structure editor

Mở cấu trúc của một bảng, hoặc tạo bảng mới bằng **New Table**. Các tab: **Columns**, **Indexes**, **Foreign Keys** và **DDL**.

- Cột: tên, kiểu, null, giá trị mặc định, khóa chính, auto-increment.
- Index: tên, cột, unique.
- Khóa ngoại: tên, cột, bảng được tham chiếu, `ON DELETE` và `ON UPDATE`.

Thay đổi được giữ ở trạng thái chờ. **Preview SQL** hiện DDL sẽ chạy, và tab **DDL** hiện câu `CREATE TABLE` kết quả. **Commit** áp dụng thay đổi; nút chuyển màu đỏ khi có thứ sắp bị drop. DDL được ghi vào lịch sử chạy.

Hỗ trợ PostgreSQL, MySQL, MariaDB và SQLite, và DuckDB khi tạo bảng mới. Không hỗ trợ đổi khóa chính hay auto-increment của bảng đã có. SQLite không đổi được kiểu hay tính nullable của cột, và không thêm hay xóa được khóa ngoại.

Menu bảng trong sidebar còn có **Rename table…**, **Truncate table…** và **Drop table…**.

## ER diagram

Mở bằng `Ctrl+Shift+D` (trên macOS là `Cmd+Shift+D`), **View ER Diagram** trong menu của database hoặc command palette, hoặc **ER Diagram** trong menu **+**.

- Bảng được sắp xếp tự động. Kéo để sắp xếp lại; vị trí được lưu. **Auto-layout** đặt lại.
- Hiện tất cả cột hoặc chỉ các khóa. **Find Table…**, **Focus Neighborhood** và **Cluster Tinting** giúp làm việc với schema lớn.
- **Refresh**: `Ctrl+R` (trên macOS là `Cmd+R`).
- Export ra PNG hoặc SVG, hoặc **Copy Mermaid**.

## Biểu đồ và bản đồ

Trong tab query, **Charts** vẽ một cột X và một cột Y dưới dạng biểu đồ cột, đường, miền hoặc phân tán, tối đa 50.000 dòng. **Export PNG…** lưu biểu đồ.

**Map** vẽ dữ liệu hình học từ WKT, EWKT, GeoJSON hoặc cặp cột vĩ độ/kinh độ, và có thể export GeoJSON.

## Export

**Export…** (`Ctrl+Shift+X`, trên macOS là `Cmd+Shift+X`) ghi một bảng hoặc kết quả query ra CSV, JSON, SQL, XLSX, Markdown, HTML, XML hoặc Parquet.

- Với bảng: mọi dòng khớp bộ lọc (giữ bộ lọc và thứ tự sắp xếp) hoặc trang hiện tại.
- Với query: mọi dòng (Manta chạy lại query ở chế độ chỉ đọc, không giới hạn số dòng) hoặc các dòng đang hiện.
- Tùy chọn CSV: dòng tiêu đề, ký tự phân cách, cách ghi `NULL`, UTF-8 BOM.
- Tùy chọn JSON: mảng object hoặc JSON Lines, định dạng đẹp.
- Tùy chọn SQL: tên bảng, số dòng mỗi `INSERT`, và `CREATE TABLE` tùy chọn.

## Import

**Import file…** (`Ctrl+Shift+I`, trên macOS là `Cmd+Shift+I`) nạp CSV, TSV, JSON, JSON Lines hoặc sheet đầu tiên của file XLSX vào bảng có sẵn hoặc bảng mới. Bạn có thể ghép cột, xem trước DDL, chạy trong một transaction, và chọn cách xử lý lỗi: rollback toàn bộ, dừng và giữ phần đã nạp, hoặc bỏ qua dòng lỗi. File `.sql` và `.sql.gz` mở trong hộp thoại import riêng.

**Open Data File (CSV / JSON / XLSX)…** mở một file trong grid mà không cần connection nào.

## Các công cụ database khác

Từ menu **⋯** của database:

- **Duplicate / Transfer Tables…** sao chép bảng giữa PostgreSQL, MySQL, MariaDB, SQLite và DuckDB, có chuyển đổi kiểu dữ liệu.
- **Backup database…** và **Restore database…** cho PostgreSQL, MySQL, MariaDB và SQLite. PostgreSQL và MySQL dùng `pg_dump`, `mysqldump` và các công cụ liên quan; SQLite không cần công cụ ngoài. Khi restore vào connection `prod`, bạn phải gõ tên database để xác nhận.
- **Server Dashboard**: các session với thao tác cancel và kill, lệnh bảo trì như `VACUUM` và `ANALYZE`, và user cùng quyền, mỗi thao tác có preview SQL trước khi chạy.
- **Compare & Sync…**: xem [So sánh và đồng bộ](../compare-sync/).

## Command palette

Mở bằng `Ctrl+K` hoặc `Ctrl+Shift+P` (macOS dùng cùng phím). `Ctrl+O` mở palette chỉ lọc bảng.

Palette tìm connection, database, bảng, view, routine, query đã lưu, tab đang mở và agent, đồng thời chạy các action như **New Query**, **View ER Diagram**, **Launch &lt;agent&gt;**, **Open Approvals**, **MCP Server…**, **Import Connections from Client…**, đổi theme và **Settings…**.
