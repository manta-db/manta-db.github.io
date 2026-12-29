---
title: Workspace
description: SQL editor, data grid, structure editor, ER diagram, biểu đồ, export và import, và command palette.
sidebar:
  order: 4
---

Mỗi database đang mở có workspace riêng. Tab chứa bảng, query, agent và các công cụ, và bạn có thể chia tab thành nhiều pane. Schema explorer bên trái liệt kê các connection và object của chúng.

## Tab và pane

### Menu +

Nút **+** ở cuối hàng tab (tooltip **New tab…**) mở một menu có ô tìm kiếm. Menu gồm:

| Mục | Phím tắt | Mở |
|---|---|---|
| **New Query** | `Ctrl+N` | Một SQL editor trống |
| **Open Table…** | `Ctrl+O` | Command palette, chỉ lọc bảng |
| **New Table** | không có | Structure editor cho bảng mới. Bị tắt trên connection read-only. |
| **Approvals** | `Ctrl+Shift+A` | Panel Approvals. Xem [Approval](/vi/docs/guides/approvals/). |
| **DB CLI Terminal** | không có | CLI riêng của engine, như `psql`, `mysql`, `sqlite3`, `duckdb`, `mongosh`, `redis-cli` hoặc `snow` |
| **ER Diagram** | `Ctrl+Shift+D` | ER diagram của database |
| **Compare & Sync** | `Ctrl+Shift+Y` | Xem [So sánh và đồng bộ](/vi/docs/guides/compare-sync/) |
| **Server Dashboard** | không có | Session, bảo trì, user và role |

Bên dưới là các agent đã cài và **Custom command**. Nếu chưa cài agent nào, **Claude Code** và **Codex** hiện ở trạng thái tắt kèm `not found`, tiếp theo là **Configure AI Agents…**. Xem [Agent](/vi/docs/guides/agents/).

New tab, split right và split down mở cùng menu này, để bạn chọn thứ sẽ mở ở vị trí mới. Xem [Phím tắt](/vi/docs/reference/shortcuts/).

### Menu của tab và pane

- Chuột phải vào tab để có **Rename**, **New Tab**, **Settle**, **Close Other Tabs** và **Close**. Double-click vào tab, hoặc nhấn `F2`, để đổi tên. Các tab đã settle được gom vào chip `<n> settled`.
- Header của pane có các nút **Split Right**, **Split Down**, **Zoom** (**Unzoom**) và **Close** khi rê chuột. Menu chuột phải của nó có **Move to New Tab**, **Close** và **Close Others**.

### Khôi phục khi khởi động lại

Tab và bố cục được lưu trong `workspace.json` ở thư mục dữ liệu của Manta, khoảng mỗi giây một lần và khi bạn thoát.

- Tab query được khôi phục cùng nội dung chưa lưu. Nếu tab query liên kết với một file `.sql` không còn tồn tại, nội dung được giữ và liên kết bị bỏ.
- Tab agent và CLI được khôi phục ở trạng thái ngủ và khởi động lại khi bạn mở chúng.
- Tab kết quả riêng và tab **New Table** chưa lưu không được khôi phục.
- Nếu đang mở một cửa sổ Manta thứ hai, cửa sổ đó cảnh báo: `Another Manta window is open. Tabs in this window won't be restored next time.`

## Schema explorer

Sidebar liệt kê connection, rồi database, rồi các object của từng database:

- **Saved queries**, thư mục SQL đã liên kết và thư mục bảng, nếu database có.
- Schema. Cấp schema bị ẩn khi database không có schema, hoặc chỉ có một schema trùng tên database, như SQLite và MySQL.
- Nhóm object viết hoa kèm số lượng: **TABLES**, rồi **VIEWS**, rồi các loại khác theo thứ tự chữ cái, như **MATERIALIZED VIEWS** và **FOREIGN TABLES**. MongoDB liệt kê collection, Redis liệt kê keyspace.
- Routine nhóm theo loại: function, procedure, trigger, sequence, event và macro. Routine hiện signature của nó, hoặc bảng mà trigger gắn vào.

Bảng và view không có node con. Mở structure editor để xem cột, index và khóa ngoại. Trên PostgreSQL, các schema `pg_catalog`, `information_schema` và `pg_toast` không bao giờ được liệt kê.

Database được nạp khi bạn mở rộng một connection, và object được nạp khi bạn mở rộng một database. Trong lúc nạp, cây hiện `Connecting…` hoặc `Loading objects…`. Nếu nạp lỗi, dòng đó hiện lỗi và nút **Retry**.

Connection và database ban đầu được thu gọn. Schema và nhóm object ban đầu được mở rộng, trừ sequence.

### Bấm chuột

- Bấm vào bảng hoặc view để mở dữ liệu. Bấm vào routine để mở nó.
- Bấm vào connection hoặc database để chọn làm active. Bấm vào một mục đang active và đang mở rộng để thu gọn nó.
- Rê chuột lên bảng hoặc view để thấy biểu tượng **Open Data** và **Open Structure**. Rê chuột lên database để thấy **New query** và **Database actions**.

### Lọc

Ô lọc ở trên cùng (`Filter connections, databases, tables…`) tìm tên chứa chuỗi bạn gõ, không phân biệt hoa thường. Object và routine cũng khớp theo dạng `schema.name`. Query đã lưu, đường dẫn file đã liên kết, thư mục bảng, connection và database cũng được tìm.

- Dòng khớp sẽ mở các mục cha và tô sáng phần chữ khớp.
- Chỉ những database bạn đã mở mới được tìm. Cây ghi chú `Only searching open databases`.
- Khi không có kết quả, cây hiện `No matching connections` và nút **Clear filters**.

Popover **Display** nhóm và sắp xếp connection, và có thể chỉ hiện mục yêu thích. Xem [Connection](/vi/docs/guides/connections/).

### Bàn phím

| Phím | Tác dụng |
|---|---|
| `↓` trong ô lọc | Chuyển vào cây |
| `↑` / `↓` | Di chuyển giữa các dòng. `↑` ở dòng đầu quay về ô lọc. |
| `→` | Mở một dòng, hoặc chuyển tới con đầu tiên |
| `←` | Đóng một dòng, hoặc chuyển về mục cha |
| `Enter` | Kích hoạt dòng |
| `Enter` trong ô lọc | Mở object khớp đầu tiên, nếu không có thì database, rồi connection |

### Menu ngữ cảnh

**Database** (chuột phải, hoặc nút **⋯**):

| Nhóm | Mục |
|---|---|
| Tạo | **New Query**, **New Table** (ẩn trên connection read-only) |
| Công cụ | **View ER Diagram**, **Compare & Sync…**, **Duplicate / Transfer Tables…**, **Server Dashboard** |
| Dữ liệu | **Import file…** (ẩn trên connection read-only và khi đang có import chạy), **Backup database…**, **Restore database…** (ẩn trên connection read-only) |
| File | **Link SQL folder…**, **Refresh** |
| Connection | **Reconnect**, **Edit Connection…**, **Connection Hub** |

**Schema** (không có trên MongoDB, Redis, Valkey, KeyDB và Dragonfly): **View ER Diagram**, **Compare & Sync…** và **Duplicate / Transfer Tables…**, giới hạn trong schema đó.

**Bảng hoặc view**:

- **Open Data**, **Open Beside Focused Pane**, **Open Structure**, và **New Query**, mở `SELECT * FROM <table> LIMIT 100;`.
- Chỉ với bảng: **Export Table…**, **Import data…** (tắt trên connection read-only) và **Copy table to…**.
- Chỉ với bảng: thư mục bảng. Chọn một thư mục có sẵn hoặc thư mục mẫu (Core, Analytics, Archive), **New folder…**, hoặc **Remove from folder**. Thư mục là ảo. Chúng chỉ nhóm bảng trong sidebar.
- Chỉ với bảng: **Rename table…**, **Truncate table…** và **Drop table…**, tắt trên connection read-only. Xem [Đổi tên, truncate và drop](#đổi-tên-truncate-và-drop).

**Routine**: **Open**, **Open in Query**, **Copy name** và **Copy DDL**.

**Query đã lưu**: bấm để mở. Rê chuột để thấy nút xóa, nút này hỏi `Delete?` trước khi xóa.

## SQL editor

Mở bằng **New Query** (`Ctrl+N`).

### Soạn thảo

- **Tô màu cú pháp** bằng Tree-sitter.
- **Autocomplete** mở ra khi bạn gõ một ký tự chữ, số, `_` hoặc `.`. Nó không mở trong chuỗi, comment hay số. `Enter` chọn gợi ý, `Esc` đóng danh sách, `↑` / `↓` di chuyển trong danh sách.
- **Format** (`Ctrl+Shift+L`, trên macOS là `Cmd+Shift+L`) định dạng phần đang chọn, hoặc toàn bộ editor. Xem [Quy tắc format](#quy-tắc-format).
- **Vim mode**: tùy chọn, bật từ menu **…**. Xem [Phím tắt](/vi/docs/reference/shortcuts/).

#### Autocomplete gợi ý gì

Gợi ý chỉ lấy từ câu lệnh tại con trỏ, nên alias và CTE ở câu lệnh khác không lẫn vào. Từ khóa và hàm được gợi ý và chèn ở dạng viết hoa. Tối đa 50 gợi ý, gợi ý khớp tiền tố đứng trước gợi ý khớp giữa chừng.

| Vị trí con trỏ | Gợi ý trước tiên |
|---|---|
| Sau `FROM`, `JOIN`, `INTO`, `UPDATE`, `TRUNCATE`, `TABLE` hoặc `DESCRIBE` | CTE, rồi bảng và view, rồi schema, rồi từ khóa |
| Sau `SELECT`, `WHERE`, `AND`, `OR`, `ON`, `HAVING`, `GROUP BY`, `ORDER BY`, `SET`, `RETURNING`, các nhánh `CASE`, `IN`, `LIKE`, `BETWEEN`, `VALUES` và tương tự | Cột của các bảng trong câu lệnh, rồi alias, rồi hàm, rồi từ khóa. Nếu chưa có bảng nào, gợi ý mọi cột rồi mọi bảng. |
| Sau `alias.`, `table.`, `schema.` hoặc `schema.table.` | Cột hoặc bảng mà nó chỉ tới |
| Các chỗ khác | Từ khóa, CTE, bảng, schema, hàm |

Mỗi gợi ý hiện loại của nó. Cột hiện kiểu dữ liệu và `PK` với cột khóa chính. Trên PostgreSQL, bảng ngoài `public` được gợi ý dạng `schema.table`.

#### Quy tắc format

- Từ khóa viết hoa. Mệnh đề và subquery thụt lề hai dấu cách, các câu lệnh cách nhau một dòng trống.
- `SELECT`, `WITH`, `FROM`, `WHERE`, `GROUP BY`, `ORDER BY`, `HAVING`, `LIMIT`, `OFFSET`, `FETCH`, `RETURNING`, `SET`, `VALUES`, toán tử tập hợp như `UNION`, và mọi `JOIN` bắt đầu dòng mới.
- `ON` của join nằm trên dòng riêng, thụt lề. `AND` và `OR` trong `WHERE`, `HAVING` và `ON` bắt đầu dòng mới có thụt lề, trừ `AND` của `BETWEEN`.
- Các phần tử của danh sách `SELECT`, `SET` và `WITH` nằm mỗi phần tử một dòng.
- Comment, placeholder `:param`, ép kiểu `::`, chuỗi, định danh trong ngoặc kép và thân `$tag$` được giữ nguyên. Format hai lần cho cùng kết quả.

### Thanh công cụ

Thanh công cụ của query có **Run** (thành **Cancel** khi đang chạy), **Explain** ▾, **AI** ▾, **Format**, **Save** ▾, **Export**, chế độ truy cập của connection, **Inspector** và **Columns**. Khi pane hẹp, các mục chuyển vào menu **…** (**More actions**). Menu **…** luôn có **Vim Mode** và **Compact Rows**.

### Chạy query

| Thao tác | Phím tắt | Chạy |
|---|---|---|
| **Run** | `Ctrl+Enter` (trên macOS là `Cmd+Enter`) | Phần đang chọn, hoặc câu lệnh tại con trỏ |
| **Run all** | `Ctrl+Shift+Enter` (trên macOS là `Cmd+Shift+Enter`) | Mọi câu lệnh trong editor |

Cả hai cũng có trong menu của nút **Run**, là **Run statement** và **Run all**.

- **Câu lệnh tại con trỏ**: câu lệnh được tách theo `;`, và Manta hiểu `DELIMITER` của MySQL. Con trỏ ngay sau `;` thuộc câu lệnh trước đó. Con trỏ ở dòng trống giữa hai câu lệnh thuộc câu lệnh sau, và con trỏ sau câu lệnh cuối sẽ chạy câu lệnh cuối.
- **Phần đang chọn** có một câu lệnh thì chạy câu lệnh đó. Phần đang chọn có nhiều câu lệnh thì chạy như một script.
- **Cancel**: khi query đang chạy, **Run** đổi thành **Cancel**. Trạng thái hiện `Cancelled` và lần chạy được ghi vào lịch sử như một lỗi.

#### Script

Mọi câu lệnh trong script được kiểm tra theo policy của connection trước khi câu nào được chạy.

- Script chỉ có lệnh đọc chạy từng câu như một lệnh đọc riêng.
- Script có lệnh ghi chạy trên một connection, trong một transaction. Manta không thêm transaction khi script tự điều khiển transaction (`BEGIN`, `START TRANSACTION`, `COMMIT`, `ROLLBACK`, `END`, `SAVEPOINT`, `RELEASE`), hoặc có câu lệnh không chạy được trong transaction, như `VACUUM`, `CREATE DATABASE`, `ALTER SYSTEM` hoặc mọi thứ có `CONCURRENTLY`.
- Trên SQL Server, ClickHouse, MongoDB, Redis, Valkey, KeyDB và Dragonfly, script có lệnh ghi chạy từng câu một, không có transaction.

Câu lệnh lỗi được báo là `Statement #<n> failed: <error>`.

#### Giới hạn số dòng

Nút **Limit** ở chân kết quả giới hạn số dòng một query lấy về: **1K rows** (mặc định), **10K rows**, **50K rows**, **100K rows** hoặc **500K rows**. Lựa chọn áp dụng cho mọi tab query và được ghi nhớ.

#### Dòng trạng thái

| Kết quả | Trạng thái |
|---|---|
| Đọc | `<n> rows · <t> ms` |
| Ghi | `<n> rows affected · <t> ms` |
| Script | `<n> statements · <n> rows · <t> ms`, hoặc `… rows affected …` |
| Đang chạy | `Running…` |

Kết quả bị cắt do giới hạn có thêm `truncated`. Lỗi hiện thành một dòng đỏ phía trên kết quả.

### Tham số

Viết tham số có tên dạng `:name`:

```sql
SELECT * FROM orders WHERE customer_id = :customer AND status = :status;
```

Thanh **Parameters** hiện một ô `value` cho mỗi tên, theo thứ tự xuất hiện đầu tiên. Nhấn `Enter` trong một ô sẽ chạy query.

- Tên bắt đầu bằng chữ cái hoặc `_`, tiếp theo là chữ cái, chữ số hoặc `_`.
- `:name` trong chuỗi, định danh trong ngoặc kép, comment và thân `$tag$` bị bỏ qua. Ép kiểu `::` và dấu `:` đứng liền sau một từ cũng vậy.
- `$1` và `?` không được coi là tham số.

Giá trị được chèn vào SQL trước khi chạy:

| Giá trị | Được chèn thành |
|---|---|
| Một số đơn giản như `42`, `-3.5` hoặc `0.25` | Giữ nguyên |
| `null`, viết hoa hay thường | `NULL` |
| Mọi giá trị khác | Chuỗi trong dấu nháy. Dấu nháy được nhân đôi, và trên MySQL và MariaDB cả dấu gạch chéo ngược. |

Ô trống sẽ dừng lần chạy với `Set a value for :name`. Giá trị được giữ trong tab khi tab còn mở và không được lưu lại. Lịch sử lưu SQL kèm placeholder, không lưu giá trị.

### Panel kết quả

Kết quả hiện bên dưới editor với các tab **Results**, **Charts**, **Map**, **Explain** và **History**. Tab **Results** hiện số dòng và thời gian. **Maximize results pane** cho kết quả chiếm toàn bộ chiều cao, và **Restore editor and results split** đưa editor trở lại.

Script trả về dòng từ hai câu lệnh trở lên sẽ hiện một chip cho mỗi kết quả phía trên grid, như `#2 SELECT * FROM orders… (120 rows · 8 ms)`, và một chip **Summary**. Summary là bảng liệt kê mọi câu lệnh cùng kết quả và thời gian.

Kết quả query dùng cùng grid với bảng, nhưng chỉ đọc. Xem [Data grid](#data-grid).

**Grid**, **JSON**, **CSV** và **XML** phía trên kết quả chuyển giữa grid và toàn bộ kết quả dạng văn bản, theo thứ tự cột của grid. JSON là một mảng object, và CSV luôn có dòng tiêu đề. Văn bản chỉ đọc, nhưng bạn có thể chọn, copy và tìm trong đó. Lựa chọn tương tự có trong **View as** ở menu kết quả. Nút chuyển bị ẩn ở **Summary** của script.

### Lịch sử chạy

Mỗi lần chạy được ghi lại cùng connection, database, SQL, thời điểm, thời lượng và kết quả. Mở lịch sử bằng `Ctrl+Shift+H` (trên macOS là `Cmd+Y`) hoặc tab **History**.

| Điều khiển | Lựa chọn |
|---|---|
| Phạm vi | **This database**, **This connection**, **All** |
| Kết quả | **All results**, **Succeeded**, **Failed** |
| Thời gian | **All time**, **Last hour**, **Today**, **Last 7 days**, **Last 4 weeks** |
| Tìm kiếm | `Search history` |

Lần chạy từ Explain được gắn tag **Explain** hoặc **Explain Analyze**, và thay đổi cấu trúc được gắn tag **Schema**.

Chọn một lần chạy để xem database, thời điểm, thời lượng và kết quả, cùng các thao tác:

- **Load** (`Enter`) đưa SQL vào editor.
- **Run in new tab** mở và chạy nó. SQL có tham số sẽ không tự chạy.
- **Copy** (`Ctrl+C`, trên macOS là `Cmd+C`).
- **Save…** lưu thành query đã lưu.
- **Delete** (`Delete`).

**Run in new tab** và **Save…** bị tắt với lần chạy từ database khác. **Delete the runs shown** xóa mọi lần chạy trong bộ lọc hiện tại sau khi bạn xác nhận.

**Insights** gom các lần chạy của cùng một query và xếp hạng theo **Slowest (P95)** (mặc định), **Total time**, **Most errors** hoặc **Most frequent**. Chọn khoảng thời gian: **24h vs prev 24h**, **7d vs prev 7d** (mặc định), **30d vs prev 30d** hoặc **All time**. Các thẻ hiện số lần chạy, tỉ lệ lỗi, thời lượng trung bình và P95. Mỗi nhóm có thể nạp hoặc sao chép, và hiện lỗi gần nhất.

**Pause recording** dừng ghi cho đến khi bạn bấm **Resume recording**. Trong lúc đó, drawer hiện `Paused — runs are not recorded`.

Lịch sử được lưu trong `history.db` ở thư mục dữ liệu của Manta, tối đa 10.000 lần chạy. Trong **Settings**, mục **History**, **Record queries** bật hoặc tắt việc ghi, và **Keep for** đặt 30, 90 (mặc định) hoặc 365 ngày.

### Query đã lưu và file

**Save** (`Ctrl+S`, trên macOS là `Cmd+S`) làm một trong ba việc:

- Trong tab liên kết với file `.sql`, nó ghi vào file.
- Trong tab mở từ query đã lưu, nó ghi đè query đó.
- Còn lại, một thanh nhập hiện ra yêu cầu `Name this query`. Tên phải là duy nhất trong mỗi database.

Query đã lưu thuộc về một connection và database. Chúng hiện trong sidebar ở mục **Saved queries** và trong command palette. Chúng được lưu trong `queries.json` ở thư mục dữ liệu của Manta.

Menu **Save** ▾ còn có:

- **Save to File…**, gợi ý tên `query.sql` và liên kết tab với file.
- **Open SQL File…**, nạp file vào tab hiện tại nếu tab trống, hoặc vào tab mới. File trên 5 MB không mở trong editor. Hãy chạy chúng bằng import file SQL. Xem [Import file SQL](#import-file-sql).

Đóng tab query còn thay đổi chưa lưu sẽ hỏi `Discard unsaved changes?`.

#### Thư mục SQL liên kết

**Link SQL folder…** trong menu của database (hoặc **Link SQL Folder…** trong command palette) liên kết một thư mục file `.sql` với database. Sidebar hiện nó dạng `SQL · <folder>` cùng trạng thái Git của từng file: `M` đã sửa, `A` đã thêm, `?` chưa theo dõi, `D` đã xóa.

Các nút của thư mục là **New .sql file**, **Refresh linked SQL folder** và **Unlink SQL folder**.

### Hỏi agent

Menu **AI** gửi SQL đang chọn, hoặc toàn bộ editor, cho agent kèm một yêu cầu:

- **Explain SQL**
- **Optimize SQL**
- **Fix Error**, có sau khi query lỗi

Khi editor trống, nó báo `Write or select SQL first to send to AI Agent`. Xem [Agent](/vi/docs/guides/agents/).

## EXPLAIN viewer

**Explain** (`Ctrl+E`, trên macOS là `Cmd+E`) hiện plan của một câu lệnh đọc. **Explain Analyze** (`Ctrl+Shift+E`, trên macOS là `Cmd+Shift+E`) chạy thật câu lệnh để đo, và có trên PostgreSQL, MySQL, Trino, Presto, BigQuery và MongoDB. Cả hai nằm trong nút **Explain** ▾. Plan mở trong tab **Explain** của panel kết quả.

| Engine | Câu lệnh Manta chạy |
|---|---|
| PostgreSQL | `EXPLAIN (FORMAT JSON)`, hoặc `EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)` |
| MySQL | `EXPLAIN FORMAT=TREE`, hoặc `EXPLAIN ANALYZE` |
| SQLite | `EXPLAIN QUERY PLAN` |
| Trino, Presto | `EXPLAIN`, hoặc `EXPLAIN ANALYZE` |
| Druid, Pinot | `EXPLAIN PLAN FOR` |
| Snowflake | `EXPLAIN USING TABULAR` |
| BigQuery | Chạy thử (dry run), miễn phí và cho biết query sẽ quét bao nhiêu byte. **Explain Analyze** chạy thật query và hiện các stage. |
| MongoDB | `.explain("queryPlanner")`, hoặc `.explain("executionStats")` |
| MariaDB và các engine SQL khác | `EXPLAIN` |

Nếu câu lệnh của bạn đã bắt đầu bằng `EXPLAIN`, Manta bỏ tiền tố đó và giữ `ANALYZE` nếu bạn có viết. Explain báo lỗi `Explain needs exactly one statement (select it first)` khi chọn nhiều câu lệnh, và `Explain works on read queries only` với lệnh ghi.

### Chế độ xem

| Chế độ | Hiện |
|---|---|
| **Diagram** | Plan dạng cây các thẻ. Phóng to bằng các nút, **Fit**, hoặc `Ctrl`+lăn chuột (trên macOS là `Cmd`+lăn chuột). |
| **Tree** | Cùng plan đó dạng danh sách thụt lề |
| **Raw** | Các dòng plan đúng như database trả về |
| **Compare** | Plan hiện tại cạnh một baseline. Chỉ hiện khi đã có baseline. |

Mỗi node hiện thao tác và object của nó, khoảng cost, số dòng (ước tính, hoặc thực tế × số vòng lặp sau Analyze), thời gian, và tỉ lệ trên tổng, hoặc `cost <n>%` khi không có Analyze.

- Badge `rows ×<n> over` hoặc `rows ×<n> under` đánh dấu ước tính lệch từ 10 lần trở lên.
- Node nặng được tô màu: tỉ lệ từ 30% là cao, từ 10% là trung bình. Khi không có thời gian, full scan, bảng tạm và filesort được tô màu.
- Chọn một node để xem chi tiết: **TIME** (self, total, loops), **ROWS**, **COST**, **CONDITIONS** và **OTHER**.

### So sánh plan

1. Chạy Explain và bấm **Pin baseline**.
2. Sửa query, hoặc thêm index, rồi chạy Explain lần nữa.
3. Mở **Compare**. Node được đánh dấu `added`, `removed` hoặc `op changed`, và thời gian thực thi, thời gian lập plan, cost, số dòng và số node được so sánh. Thay đổi dưới 15% được coi là nhiễu.

Khi chưa ghim baseline, Compare dùng lần chạy trước. **Clear baseline** xóa baseline. Compare cảnh báo khi một plan có thời gian Analyze còn plan kia không có, hoặc khi engine hay database đã đổi.

## Data grid

Mở một bảng sẽ hiện dữ liệu trong grid. Kết quả query dùng cùng grid nhưng không phân trang, không sắp xếp và không sửa được.

### Phân trang

- **Số dòng mỗi trang**: **100**, **500** (mặc định) hoặc **1,000**, chọn từ nút `<n> / page`. Đổi số dòng sẽ quay về trang 1.
- **Previous page** và **Next page**, và ô số trang cạnh `/ <total>`. Số ngoài phạm vi được đưa về trang đầu hoặc trang cuối.
- Chân grid hiện `rows <first>–<last> of <total> · <n> cols · <t> ms`. Tổng số dòng lấy từ một `SELECT COUNT(*)` cùng bộ lọc, chạy song song với query của trang.
- **Refresh** nằm trong menu **…** của bảng.

### Sắp xếp

Bấm tiêu đề cột để sắp xếp tăng, rồi giảm, rồi tắt. Bấm thường chỉ sắp theo cột đó. Shift-click thêm cột làm một khóa sắp xếp nữa. Menu tiêu đề cột cũng có **Sort Ascending**, **Sort Descending** và **Clear Sort**. Sắp xếp sẽ quay về trang 1.

### Cột

- **Columns** trên thanh công cụ liệt kê mọi cột với checkbox hiện/ẩn, **Move column up**, **Move column down** và **Pin to left**. Nó có ô tìm (`Find column…`) và các nút **Show All**, **Pin PK**, **Hide NULL** (ẩn các cột toàn `NULL` trên trang này) và **Reset**.
- Kéo cạnh phải của tiêu đề để đổi độ rộng, double-click vào cạnh để vừa nội dung, và kéo tiêu đề để đổi thứ tự.
- Menu tiêu đề cột có **Pin Left** (**Unpin**), **Hide Column**, **Reset Column Width**, **Filter by Column…** và **Copy Column Name**.

### Lọc

**Filter** (hoặc **Filter Rows** trong menu **…**) mở **Filter Builder**. Thêm điều kiện bằng **Add rule**, rồi **Apply** (`Enter`). **Clear** hiện lại mọi dòng. Builder hiện trước mệnh đề `WHERE` sẽ dùng.

| Toán tử |
|---|
| `=`, `!=`, `<`, `<=`, `>`, `>=` |
| `contains`, `not contains`, `starts with`, `ends with` |
| `in`, `not in`, `between` |
| `is null`, `is not null`, `is empty`, `is not empty` |
| `regex` |

Mỗi điều kiện sau điều kiện đầu được nối bằng **AND** hoặc **OR**. Không có nhóm lồng nhau. Điều kiện được ghép từ trái sang phải, nên `a OR b AND c` chạy thành `(a OR b) AND c`.

**SQL** chuyển sang ô nhập mệnh đề `WHERE` trực tiếp, điền sẵn bộ lọc hiện tại. Việc chuyển chỉ theo một chiều: áp dụng mệnh đề SQL sẽ thay thế các điều kiện của builder, và **Visual** không chuyển mệnh đề ngược lại thành điều kiện. Manta kiểm tra mệnh đề như một phần của `SELECT` chỉ đọc, nên `1=1; DELETE …` bị từ chối với `Filter rejected: <error>`.

**Saved** lưu bộ lọc hiện tại của bảng dưới một tên. **Save current filter…** bị tắt cho đến khi có bộ lọc để lưu. Mỗi bộ lọc đã lưu hiện là **SQL** hay **Visual**.

**Highlights** tô màu dòng hoặc ô khớp một điều kiện: Red, Amber, Green, Blue, Purple, Cyan hoặc Pink. Điều kiện cho ô được ưu tiên hơn điều kiện cho dòng, và điều kiện khớp đầu tiên được dùng. Có thể đổi thứ tự hoặc tắt điều kiện, và chúng được lưu tự động. Chúng áp dụng cho các dòng trên trang hiện tại.

### Tìm và thay thế

`Ctrl+F` (trên macOS là `Cmd+F`), hoặc **Find** trong menu **…**, mở thanh tìm kiếm trong tab bảng. Trong kết quả query, `Ctrl+F` mở cùng thanh này nhưng không có **Replace**, và `Esc` đóng nó.

- Nó tìm trên trang hiện tại, trong các cột đang hiện, không phân biệt hoa thường. Ô `NULL` và ô binary không bao giờ khớp.
- `Enter` tới kết quả tiếp theo và `Shift+Enter` về kết quả trước. Thanh hiện `<i> of <n>`.
- **Replace** và **Replace All** tạo thay đổi chờ như mọi lần sửa khác. Ô không sửa được bị bỏ qua, và thanh báo `Replaced <n> · skipped <m>: <reason>`.

### Chỉnh sửa

Thay đổi được giữ ở trạng thái chờ (staged) cho đến khi bạn commit.

- **Sửa ô**: double-click hoặc nhấn `Enter`. `Enter` ghi nhận giá trị, `Esc` hủy.
- **Bộ chọn**: boolean, enum, set, ngày, giờ và timestamp mở bộ chọn ngay trong ô với **Set NULL**, **Apply** và **Cancel**. Bộ chọn ngày giờ có thêm **Today** hoặc **Now**, và nút chuyển **UTC** / **Local**.
- **JSON, mảng và binary** mở trong inspector.
- **Giá trị có kiểu**: số nguyên, số thập phân, boolean và JSON được kiểm tra khi bạn gõ.
- **Chuỗi rỗng** được lưu thành chuỗi rỗng, không phải `NULL`. Dùng **Set NULL** trong bộ chọn hoặc inspector để có `NULL`, và **Use DEFAULT** cho dòng mới.
- **+ Row** (hoặc **Add Row** trong menu **…**) thêm một dòng nháp.
- Chuột phải vào dòng để có **Duplicate row**, **Delete row** và **Restore row**. `Delete` (trên macOS là `Cmd+Backspace`) xóa các dòng đang chọn. Dòng nháp có **Remove draft** thay vào đó.

Thay đổi đang chờ được tô màu: dòng mới màu xanh lá có dấu `+`, dòng bị xóa màu đỏ và gạch ngang, ô đã sửa được tô sáng. Chân grid đếm số thay đổi.

- **Preview SQL** hiện các câu lệnh sẽ chạy.
- **Discard** (**Discard Staged Edits** trong menu **…**) bỏ mọi thay đổi đang chờ.
- `Ctrl+Z` (trên macOS là `Cmd+Z`) hoàn tác thay đổi gần nhất, tối đa 100 bước.

#### Commit

**Commit** (`Ctrl+S`, trên macOS là `Cmd+S`) áp dụng mọi thay đổi đang chờ trong một transaction.

Khi có dòng chờ xóa, nút chuyển sang màu đỏ và ghi `Commit (<n> deletes)`. Khi đó, commit sẽ mở hộp thoại `Commit <n> deletes?` kèm SQL để bạn xem lại trước khi chạy. Điều này đúng cho cả nút, mục **Commit** trong menu **…** và `Ctrl+S`.

Sau khi commit, chân grid hiện `Committed: <n> changes (<m> rows affected)`. Nếu có thay đổi không khớp dòng nào, nó báo `<x> of <n> edits matched no row — the row may have changed`. Khi lỗi, nó hiện `Commit failed: <error>` và giữ nguyên các thay đổi đang chờ.

#### Cách xác định dòng

Lệnh update và delete tìm dòng bằng cách đầu tiên mà bảng có trong danh sách sau:

| Cách xác định | Ghi chú ở chân grid |
|---|---|
| Khóa chính | không có |
| Index unique trên các cột `NOT NULL` | `No PK · using unique index <name>` |
| `_rowid_` của SQLite | `No PK · using rowid` |
| `ctid` của PostgreSQL | `No PK · using ctid` |
| MySQL và MariaDB: mọi cột, kèm `LIMIT 1` | `No PK · matching all columns (LIMIT 1)` |

Không sửa được cột khóa chính, cột unique key và cột generated. Thêm dòng không cần cách xác định dòng.

Khi bảng không sửa được, chân grid hiện `Editing disabled: <reason>`:

- `Views are read-only`
- `The connection is read-only`
- `Table has no editable row identity`
- `Table has no rowid/ctid and no primary key`

### Rewind

Trước mỗi lần commit, Manta lưu giá trị cũ của các dòng bị sửa và bản sao đầy đủ của các dòng bị xóa. Mở **Rewind** từ menu **…** của bảng để khôi phục. Mục này hiện `Rewind (<n>)` khi có bản lưu.

- Rewind có với bảng có khóa chính.
- Bản lưu được giữ 7 ngày, tối đa 50 bản mỗi bảng và tổng cộng 32 MiB, trong `rewind.db` ở thư mục dữ liệu của Manta.
- Chúng được mã hóa bằng AES-256-GCM. Khóa được giữ trong keyring của hệ điều hành.
- Giá trị trên 1 MiB không được lưu, và việc khôi phục không xóa các dòng đã insert.

Hộp thoại **Data Rewind** liệt kê các bản lưu trong 7 ngày gần nhất. Với mỗi dòng, nó so sánh **Current in DB** với **Restore to** và hiện trạng thái: **Clean**, **Drifted** (đã đổi từ đó), **Restored**, **Missing** hoặc **PK exists**. Dòng Drifted ban đầu không được chọn. **Restore <n> rows** chạy trong một transaction và không hoàn tác trigger hay cascade. Trên connection read-only, khôi phục bị tắt.

### Xem giá trị

Nhấn `Space` để bật tắt inspector. Inspector có tab **Cell** và tab **Row**.

- **JSON**: chế độ **Tree** và **Raw**, **Format**, và **Stage JSON Edit** để ghi nhận thay đổi.
- **Binary**: chế độ **Image** và **Hex**, **Load from file…** (tối đa 16 MiB), **Save to file…** và **Copy Hex**. Ảnh trên 10 MiB không được xem trước.
- **Văn bản**: **Copy**, và `Set ""` để đặt chuỗi rỗng.
- **Dòng**: **Copy** (mặc định TSV, có menu chọn định dạng), **Duplicate**, **Restore** và **Delete**.

### Khóa ngoại

Ô khóa ngoại có một mũi tên để mở dòng được tham chiếu (`Open <table> where <condition>`).

- **Peek** hiện dòng được tham chiếu trong một popover: `Ctrl+Enter` (trên macOS là `Cmd+Enter`) trong bảng, `Alt+Enter` (trên macOS là `Option+Enter`) trong kết quả query. Popover có **Open in new tab**, và `Esc` đóng nó.
- Menu của ô có **Preview &lt;table&gt; row**, **Open &lt;table&gt; in new tab** và, trong bảng, **Referenced by**, liệt kê các bảng trỏ tới dòng này.

Đi theo khóa ngoại sẽ mở tab mới.

### Sao chép

Kéo qua các ô để chọn một vùng. Kéo vượt quá mép sẽ cuộn grid. `Shift`+phím mũi tên mở rộng vùng từ ô hiện tại, và `Ctrl+A` (trên macOS là `Cmd+A`) chọn mọi ô.

`Ctrl+C` (trên macOS là `Cmd+C`) sao chép ô hiện tại, vùng đang chọn dạng TSV, hoặc các dòng đang chọn dạng TSV. Shift-click chọn một dải dòng, `Ctrl`-click (trên macOS là `Cmd`-click) chọn hoặc bỏ chọn một dòng.

Menu **Copy row** sao chép dòng dạng:

| Định dạng | Ghi chú |
|---|---|
| TSV, CSV | Có dòng tiêu đề chỉ khi sao chép từ hai dòng trở lên |
| JSON | |
| Markdown | Luôn có dòng tiêu đề |
| XML | `<rows><row>…`, với `nil="true"` cho `NULL` |
| SQL `INSERT`, SQL `UPDATE` | Trong kết quả query, dùng tên bảng nguồn, hoặc `results` |
| `IN (...)` | Chỉ với bảng. Kết quả query có **Copy column as IN (…)** thay vào đó. |

Khi chọn từ hai dòng trở lên, một thanh hiện `<n> rows selected` với **Copy Markdown**, **Copy IN(&lt;column&gt;)**, **Copy UPDATE**, **More** (TSV, CSV, JSON, XML, SQL `INSERT`), **Delete** hoặc **Restore**, và **Clear selection**.

Grid không hỗ trợ dán.

## Structure editor

Mở cấu trúc của một bảng bằng **Open Structure**, hoặc tạo bảng bằng **New Table**. Editor có bốn tab: **Columns**, **Indexes**, **Foreign Keys** và **DDL**. Ba tab đầu hiện số lượng và một dấu chấm khi có thay đổi. Thêm dòng bằng **Column**, **Index** hoặc **Foreign Key**.

| Tab | Trường |
|---|---|
| **Columns** | Name, Type, Null, Default, Auto (auto-increment), khóa chính |
| **Indexes** | Index Name, Columns, Unique, Primary |
| **Foreign Keys** | Constraint Name, Columns, References (bảng và cột), On Delete, On Update |

- **Type** có các kiểu mẫu theo engine, như `bigint`, `text`, `timestamptz` và `jsonb` trên PostgreSQL, hoặc bất kỳ kiểu nào bạn gõ.
- **On Delete** và **On Update** nhận `NO ACTION`, `RESTRICT`, `CASCADE`, `SET NULL` hoặc `SET DEFAULT`.
- Bảng mới bắt đầu với cột `id`, kiểu `INTEGER` trên SQLite và `bigint` ở các engine khác.
- Trước khi commit, **Restore column** khôi phục một cột đã xóa và **Revert column changes** hoàn tác thay đổi trên một cột.

### Engine được hỗ trợ

| Engine | Bảng mới | Sửa bảng có sẵn |
|---|---|---|
| PostgreSQL, MySQL, MariaDB | Có | Cột, index và khóa ngoại. Không đổi được khóa chính hay auto-increment. |
| SQLite | Có | Thêm, đổi tên và xóa cột, và index. Không đổi được kiểu cột, tính nullable, giá trị mặc định, khóa chính, auto-increment hay khóa ngoại. |
| DuckDB | Có, không có auto-increment | Không |
| ClickHouse, Redshift, Doris, StarRocks, Snowflake, BigQuery | Có | Chỉ cột. |
| QuestDB, Trino, Presto, Databricks SQL, Athena | Có | Thêm, đổi tên và xóa cột. Không đổi được kiểu cột. |

SQL Server, Druid, Pinot, MongoDB, Redis, Valkey, KeyDB và Dragonfly không có structure editor. Index của MongoDB nằm trong [tab collection](#collection-mongodb). Điều khiển bị khóa sẽ giải thích lý do khi rê chuột, ví dụ `SQLite cannot alter existing column types natively`. Trên SQLite, **Open Query** mở một tab query cho những thay đổi editor không làm được. View chỉ đọc.

### Xem trước và commit

- **Preview SQL** (trong **More actions**) hiện DDL sẽ chạy. Nếu có gì không hợp lệ, nó liệt kê các vấn đề, ví dụ `SQLite ADD COLUMN with NOT NULL requires a DEFAULT value.`
- **DDL** hiện toàn bộ `CREATE TABLE`: bản xem trước trực tiếp với bảng mới, hoặc bản dựng lại từ metadata với bảng có sẵn. **Copy DDL** sao chép nó.
- **Discard** bỏ mọi thay đổi đang chờ.
- **Create Table** hoặc **Commit** áp dụng thay đổi. Khi có thứ sắp bị drop, nút ghi `Commit (<n> drops)` và chuyển màu đỏ. Không có bước xác nhận thêm.

Trên PostgreSQL và SQLite, các câu lệnh chạy trong một transaction. Trên MySQL và MariaDB, chúng được gộp thành một `ALTER TABLE`, vì MySQL tự commit mỗi câu lệnh DDL. Khi đang commit, nút đổi thành **Cancel**. Hủy sẽ giữ lại các thay đổi đang chờ.

DDL được ghi vào lịch sử chạy với tag **Schema**.

### Đổi tên, truncate và drop

Menu bảng trong sidebar có thêm ba thao tác, bị tắt trên connection read-only. Mỗi thao tác mở một hộp thoại:

| Mục | Hộp thoại | SQL |
|---|---|---|
| **Rename table…** | Hỏi tên mới | `ALTER TABLE … RENAME TO …`, hoặc `RENAME TABLE` trên MySQL và MariaDB |
| **Truncate table…** | `Removes every row from the table while keeping its structure. This cannot be undone.` | `TRUNCATE TABLE`, hoặc `DELETE FROM` trên SQLite |
| **Drop table…** | `Permanently deletes the table and all of its data. This cannot be undone.` | `DROP TABLE`, không có `CASCADE` |

Trên connection gắn tag `prod`, truncate và drop còn yêu cầu bạn gõ tên bảng. Các thao tác này cũng được ghi vào lịch sử chạy.

## ER diagram

Mở bằng `Ctrl+Shift+D` (trên macOS là `Cmd+Shift+D`), **View ER Diagram** trong menu của database hoặc schema hoặc trong command palette, hoặc **ER Diagram** trong menu **+**. Diagram hiện một schema mỗi lần: `public` nếu có, nếu không thì schema đầu tiên. Chọn schema khác từ **Schema** trong menu **More actions**.

### Bố cục

- Bảng được xếp thành các lớp theo khóa ngoại, các bảng liên quan được nhóm lại.
- Bảng không có khóa ngoại là bảng cô lập. Chúng được hiện thành lưới khi schema có từ 40 bảng trở xuống, hoặc không có quan hệ nào. Nếu không, chúng bị ẩn. **Show Isolated (n)** trong menu **More actions** bật tắt chúng.
- Đường quan hệ nối đúng các cột, đầu mút kiểu crow's foot.
- Kéo một bảng để di chuyển nó. Kéo vùng trống để cuộn. `Ctrl`+lăn chuột (trên macOS là `Cmd`+lăn chuột) phóng to từ 25% tới 200%, và các nút zoom có **Fit**.
- **Auto-layout** bỏ vị trí bạn đã sắp và xếp lại diagram.

Vị trí, mức chi tiết, bảng cô lập và cluster tinting được lưu theo từng connection, database và schema trong `er_layouts.json` ở thư mục cấu hình của Manta.

### Thanh công cụ và menu

| Điều khiển | Tác dụng |
|---|---|
| **All cols** / **Keys** | Hiện mọi cột, hoặc chỉ các khóa. Cột bị ẩn hiện thành `+<n> more columns`. |
| **Focus** (**Focus Neighborhood**) | Chỉ hiện bảng đang chọn và các bảng cách nó một quan hệ |
| Cluster tinting (**Cluster Tinting**) | Tô màu các nhóm bảng liên quan |
| **Find Table…** | Tìm bảng theo tên và nhảy tới |
| Refresh | Nạp lại schema: `Ctrl+R` (trên macOS là `Cmd+R`) |
| **Toggle Inspector** | Hiện chi tiết của bảng đang chọn |
| **Export** ▾ | Xem bên dưới |

`Esc` bỏ chọn.

### Export

- **Export PNG (2×)…** xuất ảnh với kích thước gấp đôi, tối đa 8192 pixel mỗi cạnh, trên màu nền của theme.
- **Export SVG…**
- **Copy Mermaid** sao chép một `erDiagram` gồm các bảng đang có trên canvas.

Hộp thoại lưu gợi ý tên `<database>_<schema>_er.png` hoặc `.svg` và nhớ thư mục lần trước.

## Biểu đồ và bản đồ

Trong tab query, **Charts** vẽ một cột theo một cột khác.

- Chọn loại (**Bar**, **Line**, **Area** hoặc **Scatter**) và các cột bằng **X** và **Y**. Chỉ cột số mới được chọn làm **Y**.
- Mặc định là biểu đồ đường khi có hơn 40 dòng, còn lại là biểu đồ cột.
- Đọc tối đa 50.000 dòng. Giá trị không được gộp. Kết quả lớn được lấy mẫu đều, tối đa 200 cột hoặc 2.000 điểm, và chân biểu đồ hiện `<n> pts (sampled from <m> rows)`.
- **Export PNG…** lưu biểu đồ, tên mặc định là `chart.png`.

**Map** vẽ dữ liệu hình học từ một cột hoặc một cặp cột:

- WKT hoặc EWKT `POINT`, `LINESTRING`, `POLYGON` và `MULTIPOINT`, có thể kèm tiền tố `SRID=…;`.
- GeoJSON `Point`, `MultiPoint`, `LineString`, `Polygon`, `Feature` và `FeatureCollection`.
- Cột vĩ độ và kinh độ tên `lat`, `latitude`, `geo_lat` hoặc `y_lat`, và `lon`, `lng`, `long`, `longitude`, `geo_lon` hoặc `geo_lng`.

Vẽ tối đa 20.000 đối tượng. **Export GeoJSON…** ghi một `FeatureCollection`, tên mặc định là `query_map.geojson`.

## Export

**Export…** (`Ctrl+Shift+X`, trên macOS là `Cmd+Shift+X`) ghi một bảng hoặc kết quả query ra file. Mục này có trong menu **…** của bảng, thanh công cụ của query, mục **Export Table…** trong sidebar và command palette. Chỉ kết quả đọc mới export được.

Hộp thoại có **Format**, **Rows** và **Options**, và xem trước ba dòng đầu. `Enter` export, `Esc` hủy.

### Dòng

| Nguồn | Lựa chọn |
|---|---|
| Bảng | **All matching rows**, giữ bộ lọc và thứ tự sắp xếp, hoặc **This page only** |
| Query bị cắt do giới hạn số dòng | **All rows**, chạy lại query ở chế độ chỉ đọc và không giới hạn, hoặc **The &lt;n&gt; rows shown** |
| Query đầy đủ | Các dòng đã nạp. Không có lựa chọn. |

Thay đổi đang chờ không được đưa vào.

### Định dạng và tùy chọn

Mặc định là CSV. Định dạng và tùy chọn của bạn được ghi nhớ.

| Định dạng | Tùy chọn (mặc định) |
|---|---|
| CSV | **Header row** (bật), **Delimiter**: Comma, Semicolon hoặc Tab (Comma), **NULL as**: Empty hoặc `NULL` (Empty), **UTF-8 BOM** cho Excel trên Windows (tắt). Giá trị chứa ký tự phân cách, dấu nháy hoặc xuống dòng được đặt trong dấu nháy. |
| JSON | **Shape**: Array of objects hoặc JSON Lines (Array of objects), **Pretty print** (bật) |
| SQL | **Table name** (tên bảng; bắt buộc với query), **Rows per INSERT**: 1, 100 hoặc 1000 (100), **Start with CREATE TABLE** (tắt; chỉ với bảng) |
| XLSX | Không có. Một sheet tên `Data` có dòng tiêu đề, số và boolean giữ đúng kiểu. |
| Markdown | Không có. Bảng kiểu GitHub. |
| HTML | Không có. Một trang độc lập chứa bảng. |
| XML | Không có. `<rows><row>…`, với `nil="true"` cho `NULL`. |
| Parquet | Không có. Cột có kiểu, ghi bằng DuckDB nhúng. |

Tên file mặc định là tên bảng, hoặc `query`, kèm phần mở rộng của định dạng.

### Tiến độ

Một thanh hiện tiến độ và nút **Cancel**. Manta ghi ra file tạm rồi chuyển vào đúng chỗ khi xong, nên export lỗi hay bị hủy không để lại file dở dang. Khi xong, **Show in folder** mở thư mục chứa file. Export lỗi có nút **Retry**.

## Import

**Import file…** (`Ctrl+Shift+I`, trên macOS là `Cmd+Shift+I`) import một file vào database đang active. **Import data…** trong menu của bảng import vào bảng đó. Không import được trên connection read-only.

| File | Được đọc dạng |
|---|---|
| `.csv` | CSV, tự nhận ký tự phân cách |
| `.tsv` | Phân cách bằng tab |
| `.json` | Mảng các object |
| `.jsonl`, `.ndjson` | JSON Lines |
| `.xlsx` | Sheet đầu tiên. Dòng không trống đầu tiên là tiêu đề. |
| `.sql`, `.sql.gz` | Script SQL. Xem [Import file SQL](#import-file-sql). |

File phải là UTF-8. Byte order mark được bỏ qua.

### Import vào bảng

1. **Target**: **Existing table** hoặc **New table**. Mở từ menu của bảng thì chọn sẵn bảng đó. Nếu không, mặc định là bảng mới đặt tên theo file.
2. **CSV options**: **Delimiter**, **Header row** (bật), **Empty → NULL** (bật) và **Trim** (tắt). Manta ghi nhớ mọi tùy chọn trừ ký tự phân cách.
3. **Column mapping** (bảng có sẵn): chọn cột đích cho mỗi cột nguồn, hoặc **— Skip —**. **Auto-match** ghép theo tên, không phân biệt hoa thường. Cách ghép được ghi nhớ theo từng bảng. Một cảnh báo liệt kê các cột `NOT NULL` không có giá trị mặc định mà chưa được ghép.
4. **Inferred columns** (bảng mới): Manta lấy mẫu 200 dòng và đề xuất tên, kiểu và **Nullable** cho mỗi cột. **Show Preview DDL** hiện câu `CREATE TABLE`.
5. **Data preview** hiện các dòng đầu và đếm số dòng lỗi định dạng trong mẫu.
6. **Safety**: **Run in a single transaction** (bật), và **On error**:

| On error | Tác dụng |
|---|---|
| **Roll back all** | Mặc định. Hoàn tác toàn bộ lần import. Chỉ khi có transaction. |
| **Stop & keep** | Dừng và giữ các dòng đã import. Chỉ khi không có transaction. |
| **Skip failed rows** | Import phần còn lại. **Save failed rows…** lưu các dòng lỗi vào `<file>.failed.csv`. |

Dòng được insert theo lô 500 dòng. Trên connection `prod`, bạn gõ tên bảng để xác nhận. Một thanh hiện tiến độ và nút **Cancel**. Khi xong, một thông báo cho biết số dòng đã import và số dòng lỗi.

Kiểu được suy ra cho bảng mới:

| Engine | Boolean | Số nguyên | Số thập phân | Ngày | Timestamp | JSON | Văn bản |
|---|---|---|---|---|---|---|---|
| PostgreSQL | `BOOLEAN` | `BIGINT` | `DOUBLE PRECISION` | `DATE` | `TIMESTAMPTZ` | `JSONB` | `TEXT` |
| MySQL, MariaDB | `BOOLEAN` | `BIGINT` | `DOUBLE` | `DATE` | `DATETIME` | `JSON` | `TEXT` |
| DuckDB | `BOOLEAN` | `BIGINT` | `DOUBLE` | `DATE` | `TEXT` | `TEXT` | `TEXT` |
| Khác | `INTEGER` | `INTEGER` | `REAL` | `TEXT` | `TEXT` | `TEXT` | `TEXT` |

Bạn có thể đổi bất kỳ tên hay kiểu nào trước khi import.

### Import file SQL

File `.sql` hoặc `.sql.gz` chọn bằng **Import file…** mở hộp thoại **Import SQL file**, xem trước 30 dòng đầu.

- **Wrap in a single transaction** mặc định tắt, vì file dump thường đã có `BEGIN`/`COMMIT` hoặc DDL riêng.
- **On error**: **Stop immediately** (mặc định) hoặc **Continue on error**. Không chọn được Continue khi có transaction.
- **Run SQL** bắt đầu chạy.

Câu lệnh được tách đúng quanh dấu nháy, comment, dollar quoting của PostgreSQL và `DELIMITER` của MySQL. `\c`, `\connect`, `ATTACH DATABASE` và `USE` sang database khác bị chặn. `COPY … FROM stdin` chưa được hỗ trợ. Với các file dump đó, hãy dùng Backup & Restore hoặc `psql`.

Trên connection `prod`, bạn gõ tên database để xác nhận. Khi xong, thông báo cho biết `Executed <n> statements`, và các lỗi nếu có. **Save error log…** lưu chúng vào `<file>.errors.log`.

### Mở file dữ liệu

**Open Data File (CSV / JSON / XLSX)…** trong command palette, hoặc **Open Data File…** trong sidebar, mở một file CSV, TSV, JSON, JSON Lines hoặc XLSX trong grid. Không cần connection database nào.

- Nạp tối đa 100.000 dòng. File lớn hơn bị cắt bớt và không lưu đè được. Hãy dùng **Save As…**.
- **Filter rows** tìm trong mọi cột, hoặc trong một cột với `column:term`.
- **Find & Replace**, **Deduplicate** và **Column Stats** (số dòng, null, giá trị khác nhau, min, max, trung bình, tổng và các giá trị phổ biến nhất).
- **SQL Query** chạy SQL của DuckDB trên file như bảng `data`.
- **Import to DB** import các dòng, hoặc kết quả SQL, vào một connection.
- **Save** ghi file theo định dạng gốc. **Save As…** chọn định dạng theo phần mở rộng. **Save Filtered…** lưu các dòng đã lọc ra CSV.

File XLSX mở ở chế độ chỉ đọc. Dùng **Save As…** để ghi ra CSV hoặc JSON.

## Collection MongoDB

Mở một collection MongoDB sẽ mở một tab có bốn phần:

- **Documents** hiện document dạng **Table**, **Tree** hoặc **JSON**. **Filter**, **Project** và **Sort** nhận JSON, và bạn lưu được filter cho từng collection.
- **Indexes** liệt kê index, và tạo hoặc xóa index.
- **Schema** lấy mẫu document và hiện các trường cùng kiểu tìm thấy.
- **Aggregations** dựng pipeline theo từng stage. Bạn tắt được một stage, đổi chỗ stage, và mở pipeline trong tab query.

Mọi chỉnh sửa đều chờ commit. **Commit** chỉ gửi cập nhật cho những trường bạn đã đổi, **Discard** bỏ các thay đổi. Hãy commit hoặc discard trước khi đổi filter, sort hay trang. Trên connection `prod`, lệnh xóa và pipeline có ghi sẽ hỏi xác nhận.

Import nhận file JSON, NDJSON, CSV và XLSX. Export ghi document ra JSON, NDJSON hoặc CSV.

## Key Redis

Trên Redis, Valkey, KeyDB và Dragonfly, key mở trong tab riêng.

- **Duyệt** key dạng cây hoặc danh sách. Tìm theo chữ hoặc theo pattern như `user:*`, và lọc theo kiểu. Key được nạp theo từng trang, thời gian hết hạn đếm ngược ngay trên màn hình.
- **Xem và sửa** string (dạng text, JSON hoặc hex), hash, list, set, sorted set và document RedisJSON. Với stream, bạn thêm và xóa được entry.
- **Tạo, đổi tên và xóa** key, đặt hoặc bỏ thời gian hết hạn bằng **Edit TTL…**, và copy một key thành câu lệnh.
- **Delete matching keys…** xóa mọi key khớp pattern, có tiến độ và nút **Stop**. **Flush Database…** ở sidebar xóa sạch cả database. Trên connection `prod`, bạn phải gõ pattern hoặc tên database trước.
- **Export…** ghi các key khớp pattern ra mọi định dạng export trừ SQL.

Mọi chỉnh sửa đều chờ lưu. **Preview** hiện các câu lệnh, **Save** chỉ ghi những gì bạn đã đổi. Nếu trong lúc đó có người khác sửa cùng dữ liệu, Manta báo xung đột và không lưu gì.

Trong query editor, tên lệnh, option và key được gợi ý khi bạn gõ. Các lệnh chặn hoặc đổi session như `BLPOP`, `MULTI` và `SELECT` bị từ chối ở đây. Hãy chạy chúng trong **DB CLI Terminal**, vốn không có trên connection read-only.

Dragonfly không có memory doctor, ghi lại AOF, thời điểm lưu gần nhất và encoding của key, nên Manta không hiện các mục đó.

## Các công cụ database khác

Từ menu **⋯** của database:

- **Duplicate / Transfer Tables…** sao chép bảng giữa các engine SQL, có chuyển đổi kiểu dữ liệu và cảnh báo khi một kiểu bị mất chi tiết.
- **Backup database…** và **Restore database…** cho PostgreSQL, MySQL, MariaDB, SQLite, DuckDB, MongoDB, Redis, Valkey, KeyDB và Dragonfly. PostgreSQL, MySQL và MongoDB dùng `pg_dump`, `mysqldump`, `mongodump` và các công cụ liên quan; các engine còn lại không cần công cụ ngoài. Khi restore vào connection `prod`, bạn phải gõ tên database để xác nhận.
- **Server Dashboard**: **Sessions** với thao tác cancel và kill, lệnh bảo trì trong **Maintenance** như `VACUUM` và `ANALYZE`, và **Users & Roles** cùng quyền của họ, mỗi thao tác có preview câu lệnh trước khi chạy. Trên Redis, Valkey, KeyDB và Dragonfly, **Maintenance** có slow log, memory doctor và lưu nền. Nội dung tùy theo engine; SQL Server, QuestDB, Pinot và Athena không có dashboard.
- **Compare & Sync…**: xem [So sánh và đồng bộ](/vi/docs/guides/compare-sync/).

## Command palette

Mở bằng `Ctrl+K` hoặc `Ctrl+Shift+P` (macOS dùng cùng phím), hoặc bấm ô tìm kiếm ở đầu sidebar. Nhấn phím tắt lần nữa để đóng. `Ctrl+O` mở palette chỉ lọc bảng.

Gõ để tìm. Cách khớp là fuzzy: các chữ phải xuất hiện đúng thứ tự, không cần liền nhau. Khớp tiền tố chính xác xếp đầu, rồi khớp đầu từ. Hiện tối đa 50 kết quả. `↑` / `↓` di chuyển, `Enter` mở, `Esc` đóng.

Khi ô tìm trống, palette liệt kê action trước, rồi các nhóm: **Tabs**, **Agents**, **Connections**, **Databases**, **Tables**, **Views** và **Routines**. Palette tìm trong:

- tab và agent đang mở,
- connection, và database bạn đã mở,
- bảng, view và routine của các database bạn đã mở,
- query đã lưu và file `.sql` đã liên kết của database đang active.

Các action gồm:

| Nhóm | Action |
|---|---|
| Database đang active | **New Query**, **New Table**, **View ER Diagram**, **Compare & Sync Databases…**, **Server Dashboard & Maintenance**, **Open DB CLI Terminal**, **Link SQL Folder…**, **Export…**, **Import file…**, **Backup Database…**, **Restore Database…**, **Reconnect**, **Refresh Tables and Views** |
| Connection | **New Connection…**, **Import Connections from Client…**, **Detect Connections from Project Folder…**, **Credential & SSH Tunnel Profiles…**, **Cloud Auth & AWS RDS Discovery…**, **Team Sync & .manta Bundles…**, **Open Connection Hub**, **Open Data File (CSV / JSON / XLSX)…** |
| Agent | **Launch &lt;agent&gt;**, **Configure AI Agents…**, **Open Approvals**, **MCP Server…**, **Show Settled Tabs** |
| Giao diện | **Theme: Light**, **Theme: Dark**, **Theme: System**, **Appearance: Switch Theme…**, **Appearance: Import Theme…**, **Zoom In (UI Scale)**, **Zoom Out (UI Scale)**, **Reset UI Scale (100%)**, **Toggle Compact Grid Density** |
| Cửa sổ | **Toggle Explorer**, **Toggle Right Dock**, **Settings…**, **Keyboard Shortcuts** |

Action cần database chỉ hiện khi có database đang active. **New Table**, **Import file…** và **Restore Database…** bị ẩn trên connection read-only. **Export…** hiện khi tab đang active là bảng hoặc query.
