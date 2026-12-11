---
title: So sánh và đồng bộ
description: So sánh schema hoặc dữ liệu của hai database và tạo SQL để đưa database đích về giống database nguồn.
sidebar:
  order: 5
---

Compare & Sync so sánh database nguồn (source) với database đích (target) và tạo SQL để đích khớp với nguồn. Có hai chế độ: **Schema** so sánh cấu trúc, và **Rows** so sánh dữ liệu của một bảng.

Mở bằng `Ctrl+Shift+Y` (trên macOS là `Cmd+Shift+Y`), **Compare & Sync…** trong menu của database, **Compare & Sync** trong menu **+**, hoặc **Compare & Sync Databases…** trong command palette. Nó mở thành một tab, lấy database bạn mở nó từ đó làm nguồn.

:::note
Compare & Sync là công cụ cho bạn, không phải cho agent. **Apply Sync** chạy trực tiếp sau khi bạn xác nhận và không đi qua ngăn approval. Thiết lập read-only của connection đích vẫn được áp dụng.
:::

## Endpoint

Phần đầu tab có endpoint **Src** và **Tgt**. Mỗi endpoint có:

| Điều khiển | Ghi chú |
|---|---|
| Connection | Bất kỳ connection đã lưu nào, liệt kê kèm engine và environment. Hiển thị **Select connection** cho tới khi bạn chọn. |
| **Database** | Các database trên connection đó. Khi tải lỗi, menu hiển thị lỗi và **Retry**. |
| Schema | Chỉ PostgreSQL. Mặc định là `public`. |

Khi bạn chọn một connection, Manta chọn database mặc định đã lưu của nó. Nếu không có, PostgreSQL dùng `postgres`, MySQL và MariaDB dùng database đầu tiên không phải database hệ thống, còn SQLite và DuckDB dùng `main`.

Nhãn **READ-ONLY** đánh dấu endpoint có connection read-only, và nhãn **PROD** đánh dấu endpoint gắn tag `prod`.

**Swap Source and Target** trong menu **⋯**, hoặc nút hoán đổi giữa hai endpoint, đổi chỗ hai phía.

Click **Compare** để chạy so sánh và **Cancel** để dừng. Compare bị tắt cho tới khi cả hai phía được chọn, kèm gợi ý như `Select Source and Target connections` hoặc `Select Source and Target databases`.

## Trạng thái khác biệt

Mỗi bảng, view, routine và dòng nhận một trong bốn trạng thái:

| Trạng thái | Ý nghĩa | Đồng bộ sẽ làm gì |
|---|---|---|
| **Only Source** | Chỉ có ở nguồn | Tạo hoặc chèn nó vào đích |
| **Different** | Có ở cả hai phía nhưng khác nhau | Sửa đích cho khớp |
| **Only Target** | Chỉ có ở đích | Drop hoặc xóa nó khỏi đích |
| **Identical** | Giống nhau ở cả hai phía | Không làm gì |

Các chip trạng thái phía trên danh sách hiển thị số lượng của từng trạng thái và dùng để lọc danh sách. **Identical** bị ẩn theo mặc định. Ô tìm kiếm lọc theo tên.

Tên chỉ được so khớp có phân biệt hoa thường khi cả hai phía đều là PostgreSQL. Giữa các engine khác, `Users` và `users` là cùng một bảng.

## Chế độ Schema

Chế độ Schema so sánh:

- **Bảng**: cột, index và khóa ngoại. Trên PostgreSQL chỉ schema đang chọn được so sánh.
- **View**, **Routines & Triggers**: function, procedure và trigger, so sánh theo nội dung định nghĩa. Ký tự xuống dòng, khoảng trắng cuối dòng, dòng trống bao quanh định nghĩa và dấu `;` cuối cùng được bỏ qua.

Lọc danh sách bằng **All**, **Tables**, **Views** hoặc **Routines**. Chọn một bảng để xem **Columns**, **Indexes** và **Foreign Keys** song song với các cột **Source**, **Target** và **Notes**. Chọn một view hoặc routine để xem diff theo dòng của hai định nghĩa.

### Thế nào là khác biệt

| Thành phần | So sánh theo |
|---|---|
| Cột | Kiểu (chuẩn hóa theo engine), nullability, giá trị mặc định, thuộc primary key, auto-increment, generated, `ON UPDATE` của MySQL |
| Index | Các cột và tính unique. Index của primary key không được tính. Index có cùng cột nhưng khác tên được coi là giống nhau. |
| Khóa ngoại | Các cột, bảng và cột được tham chiếu, hành động `ON DELETE` và `ON UPDATE` |

### Chọn thay đổi

Mỗi thay đổi có một checkbox. Mặc định sau khi so sánh:

- Bảng mới và view hoặc routine mới (**Only Source**) được chọn.
- View và routine đã thay đổi (**Different**) được chọn.
- Trong bảng đã thay đổi, các thay đổi an toàn được chọn: thêm cột, sửa cột, thêm index hoặc khóa ngoại.
- Thay đổi phá hủy không được chọn: drop bảng, view hoặc routine (**Only Target**), drop cột, và drop hoặc tạo lại index hay khóa ngoại.

Thay đổi phá hủy có nhãn **DROP** hoặc **RECREATE**, và bảng sẽ bị drop có nhãn **DROP TABLE**.

Chọn hàng loạt:

| Nút | Chọn |
|---|---|
| **Safe** | Mọi thay đổi được hỗ trợ mà không phá hủy |
| **All** | Mọi thay đổi được hỗ trợ, kể cả drop |
| **None** | Không chọn gì |

Click checkbox của một bảng đã thay đổi sẽ bỏ chọn các mục của nó nếu đang có mục được chọn. Nếu không, nó chọn các mục an toàn của bảng, hoặc tất cả nếu bảng chỉ có thay đổi phá hủy.

### Thay đổi Manta không tạo SQL

Một số thay đổi được hiển thị nhưng không chọn được. Chúng có nhãn **Locked**, và tooltip của nhãn cho biết lý do:

| Trường hợp | Lý do hiển thị |
|---|---|
| Bảng mới có cột generated | `Table contains generated column(s) whose expression is unavailable in schema metadata` |
| Cột generated mới hoặc đã thay đổi | `Generated column expression is unavailable in schema metadata` / `Generated columns cannot be altered (generation expression unavailable)` |
| Cột primary key hoặc auto-increment mới trên bảng có sẵn | `Adding a primary-key or auto-generated column to an existing table is not supported` |
| Thay đổi thành viên của primary key | `Primary key membership changes on existing tables require manual SQL migration` |
| Thay đổi auto-increment hoặc identity | `Auto-increment / identity changes on existing tables require manual SQL migration` |
| Chỉ biểu thức `ON UPDATE` của MySQL thay đổi | `Standalone MySQL ON UPDATE expression changes require manual SQL migration` |
| Index do engine quản lý | `Immutable or engine-managed index cannot be modified automatically` |
| View hoặc routine không đọc được định nghĩa ở nguồn | `Object definition is hidden or unavailable on Source` |
| Đích SQLite: cột đã thay đổi | `SQLite does not support ALTER COLUMN on existing tables` |
| Đích SQLite: cột `NOT NULL` mới không có giá trị mặc định | `SQLite ADD COLUMN with NOT NULL requires a DEFAULT value` |
| Đích SQLite: thêm hoặc bỏ khóa ngoại trên bảng có sẵn | `SQLite does not support adding or dropping foreign keys on existing tables` |

Phần tóm tắt script đếm các mục này là unsupported.

### Thứ tự câu lệnh

Manta sắp xếp các câu lệnh được tạo sao cho từng câu chạy được:

1. Drop trigger, rồi function và procedure, rồi view.
2. Drop các khóa ngoại đã thay đổi hoặc bị bỏ trên bảng có sẵn.
3. Tạo bảng mới, bảng cha trước bảng tham chiếu tới nó.
4. Sửa bảng có sẵn.
5. Thêm khóa ngoại, kể cả những khóa được giữ lại từ bước 3 vì các bảng tham chiếu lẫn nhau.
6. Drop bảng, bảng con trước bảng cha. Manta không bao giờ dùng `CASCADE`.
7. Tạo hoặc thay thế view.
8. Tạo hoặc thay thế function và procedure, rồi trigger.

Dòng **Sync** trong chi tiết của view hoặc routine cho biết nó sẽ được thay đổi thế nào:

| Trạng thái | Câu lệnh |
|---|---|
| **Only Source** | `CREATE` |
| **Only Target** | `DROP IF EXISTS` |
| View **Different** | `CREATE OR REPLACE VIEW`, hoặc `DROP + CREATE VIEW` trên SQLite |
| Trigger **Different** | `DROP + CREATE TRIGGER` |
| Function hoặc procedure **Different** | `CREATE OR REPLACE` trên PostgreSQL khi định nghĩa nguồn dùng nó, ngược lại là `DROP + CREATE` |

### Xung đột

Một số lựa chọn không tự đứng được: tạo một bảng mà bảng cha được tham chiếu chưa được chọn hoặc đang được đánh dấu để drop, drop một bảng mà bảng khác vẫn tham chiếu tới, hoặc trên SQLite, tạo các bảng mới tham chiếu lẫn nhau. Khi đó phần đầu **Live SQL** hiển thị `<n> conflict(s)` và một banner liệt kê chúng. Apply Sync bị tắt cho tới khi bạn đổi lựa chọn.

### Engine hỗ trợ đồng bộ schema

Đồng bộ schema chỉ tạo SQL giữa các database cùng họ:

| Nguồn và đích | So sánh schema | Đồng bộ schema |
|---|---|---|
| PostgreSQL với PostgreSQL | Có | Có |
| SQLite với SQLite | Có | Có, với các giới hạn của SQLite ở trên |
| MySQL hoặc MariaDB với MySQL hoặc MariaDB | Có | Có |
| Mọi cặp khác | Có | Không |

Với các cặp khác, kết quả hiển thị `Cross-engine schema comparison (<source> → <target>) is read-only — automated DDL generation and Apply Sync are disabled.` và pane Live SQL ghi chú `Cross-engine schema sync is read-only; write migration SQL manually`.

## Chế độ Rows

Chế độ Rows so sánh dữ liệu của một bảng có ở cả hai phía.

| Điều khiển | Ghi chú |
|---|---|
| Bảng | Các bảng có ở cả hai phía với ít nhất một cột chung. Hiển thị `No common tables` khi không có bảng nào. |
| **Keys** | Các cột xác định một dòng. Mặc định là primary key của bảng đích, hoặc của bảng nguồn nếu bảng đích không có. |
| **WHERE** | Bộ lọc tùy chọn, áp dụng cho cả hai phía. Ví dụ `id > 0`. |

Click **Compare Rows** (hoặc **Compare**). Nếu bảng không có primary key, hãy chọn cột khóa trước: `Table has no primary key — select key column(s) above to compare rows.` Bộ lọc **WHERE** không phải một điều kiện chỉ đọc đơn thuần sẽ bị từ chối với `Invalid WHERE filter: ...`.

### Cách so sánh dòng

- Manta đọc tối đa 50.000 dòng mỗi phía, theo thứ tự khóa.
- Dòng được ghép theo giá trị khóa. Khóa xuất hiện nhiều lần ở một phía bị loại khỏi diff và khỏi đồng bộ: `Excluded <n> source and <n> target duplicate key(s) from diff & sync.`
- Chỉ các cột có ở cả hai phía được so sánh. Các cột còn lại được liệt kê: `Excluded non-common columns — Source only: ... · Target only: ...`.
- Giá trị được so sánh theo kiểu của cột đích, nên các giá trị bằng nhau nhưng biểu diễn khác nhau giữa các engine vẫn khớp. Ví dụ `true` và `1` trong cột boolean hoặc `tinyint(1)`, hay JSON có thứ tự key khác nhau.
- Rê chuột lên một ô đã thay đổi để xem `Target (current)` và `Source (incoming)`.

Nếu mọi dòng đều khớp, danh sách hiển thị `All compared rows are identical — toggle '= Identical' above to inspect them`.

### Kết quả bị cắt bớt

Khi một trong hai phía có hơn 50.000 dòng trong phạm vi, kết quả bị cắt bớt: `Capped at 50,000 rows per side — Apply Sync is disabled. Add a WHERE filter for complete results.` Bạn vẫn xem và sao chép được SQL, nhưng không áp dụng được.

### Chọn dòng

| Trạng thái | Mặc định | Câu lệnh |
|---|---|---|
| **Only Source** | Được chọn | `INSERT` với mọi cột ghi được |
| **Different** | Được chọn | `UPDATE` các cột đã thay đổi, theo khóa |
| **Only Target** | Không chọn | `DELETE`, theo khóa |

**Safe** chọn insert và update. **All** chọn thêm cả delete. **None** bỏ chọn tất cả. Cột generated ở đích không bao giờ được ghi.

### Engine hỗ trợ đồng bộ dòng

Chế độ Rows so sánh và đồng bộ được giữa các engine: nguồn và đích có thể là engine khác nhau. Giá trị được chuyển thành literal cho engine đích. Script dòng luôn chạy trong một transaction.

## Script đồng bộ

Pane **Live SQL** ở dưới cùng hiển thị script khi bạn chọn thay đổi. Phần đầu pane ghi **Sync Script (\<n\> statements)** và hiển thị số câu lệnh phá hủy, các xung đột nếu có, cùng một ghi chú:

| Ghi chú | Khi nào |
|---|---|
| `Runs atomically in one transaction` | Đồng bộ schema tới PostgreSQL hoặc SQLite, và mọi lần đồng bộ dòng |
| `MySQL/MariaDB DDL commits implicitly per statement` | Đồng bộ schema tới MySQL hoặc MariaDB |

Khi script chạy trong transaction và có nhiều hơn một câu lệnh, nó được hiển thị giữa `BEGIN;` và `COMMIT;`. Pane xem trước 300 câu lệnh đầu tiên. **Copy SQL**, **Open in Query** và **Apply Sync** luôn dùng toàn bộ script.

Phần tóm tắt ở chân tab ghi `<n> selected · <n> statements`, kèm `<n> unsupported` khi có thay đổi bị khóa. Kéo mép trên của pane để đổi kích thước, hoặc thu gọn nó.

## Áp dụng script

Bạn có ba cách dùng script:

- **Copy SQL** sao chép nó vào clipboard.
- **Open in Query** (trong menu **⋯** ở chân tab) mở nó trong một tab query trên database đích, để bạn tự sửa và chạy.
- **Apply Sync…** chạy nó trên đích sau khi bạn xác nhận.

### Khi Apply Sync bị tắt

Tooltip của nút cho biết lý do:

| Thông báo | Nguyên nhân |
|---|---|
| `Comparison in progress…` | Đang chạy so sánh |
| `Applying sync…` | Đang chạy một lần đồng bộ |
| `Select a Target connection` / `Select a Target database` | Chưa có đích |
| `Target is Read-Only` | Connection đích là read-only |
| `Cross-engine schema sync disabled` | Chế độ Schema giữa hai họ engine khác nhau |
| `Truncated at 50,000 rows — add a WHERE filter to apply sync` | Kết quả so sánh dòng bị cắt bớt |
| `Resolve validation conflicts before applying sync` | Lựa chọn có xung đột |
| `No executable statements selected` | Không có gì để chạy |

### Xác nhận

**Apply Sync to Target?** hiển thị connection và database đích, `Statements to execute: <n>`, và SQL.

- Nếu script drop hoặc xóa bất cứ thứ gì: `Includes <n> destructive DROP/DELETE statement(s). Verify before applying.`
- Nếu đích gắn tag `prod`, phần **Production target confirmation** yêu cầu bạn gõ tên database (hoặc tên connection khi chưa đặt database): `Type "<name>" to enable Apply Sync:`. Nút bị tắt cho tới khi tên khớp.

### Kết quả

Trước khi chạy, Manta kiểm tra lại từng câu lệnh theo policy truy cập của đích. Sau đó nó chạy script trên đích.

- Khi thành công: `Applied <n> statements (<n> rows) in <n> ms`, kèm **Re-compare**. Thông báo tự đóng sau 8 giây. Manta tải lại schema của đích.
- Khi thất bại: **Sync failed** kèm lỗi và một trong hai:
  - `Rolled back — no changes committed.` khi script chạy trong transaction.
  - `MySQL/MariaDB DDL commits implicitly per statement — earlier statements may have committed.` với đồng bộ schema trên MySQL hoặc MariaDB.

  Thông báo lỗi giữ nguyên cho tới khi bạn đóng nó.

:::caution
Đồng bộ schema tới MySQL hoặc MariaDB không thể rollback. Nếu một câu lệnh thất bại, các câu lệnh trước đó vẫn được giữ. Hãy xem kỹ script, hoặc tự chạy nó bằng **Open in Query**.
:::

## Preset

Preset lưu thiết lập hiện tại để bạn tải lại bằng một click. Nó lưu chế độ, connection, database và schema PostgreSQL của nguồn và đích, và ở chế độ Rows thì lưu cả bảng và cột khóa. Bộ lọc **WHERE** không được lưu.

Trong menu **⋯** ở phần đầu tab:

- **Save current as preset…** hỏi tên, ví dụ `Staging → Prod`. Lưu trùng một tên đã có (không phân biệt hoa thường) sẽ thay preset đó. Cả hai endpoint phải được chọn: `Select both Source and Target connections before saving a preset.`
- Các preset đã lưu được liệt kê theo tên và chế độ. Click một preset để tải nó.
- **Delete active preset** xóa preset đang tải.

Nếu connection của một preset đã bị xóa, việc tải thất bại với `Preset "<name>": Source connection no longer exists.` (hoặc Target). Preset được lưu trong `compare_presets.json` trong thư mục config của Manta.
