---
title: Manta phân loại statement như thế nào trước khi tới driver
description: Đi qua bộ phân loại, execution policy và vòng đời approval quyết định statement của agent được chạy, phải chờ hay bị từ chối.
date: 2026-12-10
---

Quy tắc của Manta rất ngắn: lệnh đọc chạy, lệnh ghi chờ. Agent chỉ tới được database qua `manta` CLI hoặc `manta mcp`, và mọi statement nó gửi đều đi qua một hàm duy nhất, `check_execution`, trước khi driver nhìn thấy. Bài này đi theo một statement trên con đường đó.

## Năm loại statement

Bộ phân loại trong `manta-core` trả về một trong năm loại, mỗi loại kèm một lý do người đọc hiểu được:

- `Read`: query hoặc xem metadata, như `SELECT`, `SHOW`, `DESCRIBE` hay `EXPLAIN` của một lệnh đọc.
- `Write`: thay đổi dữ liệu, như `INSERT`, `UPDATE`, `DELETE`, `MERGE`, `COPY`, `SELECT ... INTO` hay gọi một procedure.
- `Ddl`: thay đổi schema hoặc quyền, như `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `GRANT` hay `REVOKE`.
- `SessionSwitch`: thay đổi trạng thái session, như `USE`, `SET`, `RESET`, `ATTACH`, `PRAGMA x = y` hay `LISTEN`.
- `Unknown`: input rỗng, lỗi parse, hoặc statement mà bộ phân loại không nhận ra.

Các loại có thứ hạng, và một batch lấy thứ hạng cao nhất tìm thấy bên trong, nên `SELECT 1; DROP TABLE users` là `Ddl`. Input chỉ được coi là read-only khi mọi statement và mọi subquery lồng bên trong đều là lệnh đọc.

## SQL: parse rồi duyệt cây

Với PostgreSQL, MySQL, MariaDB, SQLite, Microsoft SQL Server, ClickHouse và DuckDB, bộ phân loại parse input bằng `sqlparser` theo dialect của engine đó. Parse lỗi thì là `Unknown`, không bao giờ là `Read`.

Sau đó nó duyệt cây cú pháp bằng một visitor thay vì chỉ nhìn từ khóa đầu tiên. Cách này bắt được các lệnh ghi nấp bên trong lệnh đọc:

- CTE có sửa dữ liệu, như `WITH d AS (DELETE FROM users RETURNING 1) SELECT * FROM d`, là lệnh ghi, kể cả khi nằm trong một `UNION`.
- `EXPLAIN` mang loại của statement mà nó bọc. `EXPLAIN ANALYZE UPDATE ...` thực sự chạy lệnh update nên là lệnh ghi; `EXPLAIN ANALYZE SELECT ...` vẫn là lệnh đọc.
- Lời gọi hàm được đối chiếu với danh sách riêng của từng engine. Trên PostgreSQL, `nextval`, `setval`, `pg_terminate_backend`, `dblink*` và `lo_*` là lệnh ghi, còn `set_config` và advisory lock là thay đổi session. `query_to_xml` là lệnh ghi vì nó chạy một đoạn SQL dạng text mà bộ phân loại không nhìn thấy. Các table function của ClickHouse như `url`, `s3`, `remote`, các hàm `openrowset` và `xp_*` của SQL Server, và `load_extension` của SQLite cũng được xử lý như vậy.

Một số trường hợp theo dialect được xử lý riêng: `INTO OUTFILE` của ClickHouse là lệnh ghi, `SUMMARIZE <table>` của DuckDB là lệnh đọc, và trên SQLite chỉ các pragma để xem thông tin như `table_info` mới là lệnh đọc.

## MongoDB và Redis

Input MongoDB là MQL kiểu shell: `db.<collection>.<op>(...)`, `db.getCollection(...).<op>(...)` hoặc `db.runCommand({...})`. Bộ phân loại tìm lời gọi ngoài cùng và từ chối mọi thứ phía sau dấu đóng ngoặc của nó, nên `db.a.find({}); db.b.drop()` là `Unknown`. `find`, `findOne`, các thao tác đếm và `distinct` là lệnh đọc khi filter là JSON object hợp lệ. `aggregate` là lệnh đọc trừ khi có stage dùng `$out` hoặc `$merge`. Insert, update, replace, delete, `findOneAnd*` và `bulkWrite` là lệnh ghi; thay đổi index và collection là `Ddl`. `runCommand` chỉ là lệnh đọc với một allowlist ngắn như `ping`, `listCollections` và `explain`.

Input Redis là một dòng lệnh CLI. Tokenizer xử lý đúng dấu nháy và ký tự escape, và từ chối xuống dòng không nằm trong nháy, nên không thể lén chèn thêm lệnh thứ hai. Lệnh được tra trong các danh sách cụ thể: `GET`, `HGETALL`, `SCAN` và các lệnh tương tự là lệnh đọc, `SET`, `DEL`, `EXPIRE` và `EVAL` là lệnh ghi, `FLUSHALL` và `CONFIG SET` là `Ddl`, `SELECT` và `AUTH` là thay đổi session. Subcommand cũng được tính: `CONFIG GET` là lệnh đọc, `CONFIG SET` thì không. Lệnh nào không có trong danh sách là `Unknown`.

## Quyết định của policy

`check_execution` kết hợp kết quả phân loại với lệnh được gọi và policy của connection:

- `SessionSwitch` bị từ chối ở mọi nơi. Mỗi lần chạy có thể dùng một connection khác trong pool, nên `USE` hay `SET` sẽ không được giữ lại.
- `manta query` chỉ chạy `Read`. Mọi thứ khác bị từ chối, kèm gợi ý dùng `manta mutate`.
- `manta mutate` từ chối lệnh đọc và chỉ sang `manta query`. Với mọi thứ còn lại, kể cả `Unknown`, policy của connection quyết định: read-only thì từ chối, auto-approve thì chạy ngay, approval required (mặc định) thì tạo một approval.

Driver thêm một lớp bảo vệ thứ hai cho lệnh đọc. PostgreSQL và MySQL chạy chúng trong một transaction read-only rồi rollback, còn SQLite bật `query_only` kèm một authorizer.

## Chuyện gì xảy ra với một mutation

Với approval required, bridge chạy query `--preview` (nếu có) trước. Query này đi qua đúng bước kiểm tra như một lệnh đọc của `manta query` và trả về tối đa 50 row. Sau đó bridge tạo một approval với UUID, statement, loại của nó, `--reason` của agent và kết quả preview, và thẻ approval hiện ra trong approval drawer.

CLI mặc định chờ quyết định trong 90 giây. `MANTA_WAIT_SECS` đổi được giá trị này, trong khoảng 1 tới 600 giây. Nếu hết thời gian chờ trước, CLI in ra approval id và thoát với mã 3. Agent gọi `manta wait <id>`; nó không nên gửi lại mutation, vì như vậy sẽ tạo một approval trùng.

Bạn có thể duyệt statement, sửa rồi chạy bản đã sửa, hoặc từ chối kèm ghi chú. Trước khi lệnh ghi chạy, Manta kiểm tra lại nó theo policy hiện tại của connection, nên statement đã sửa hay thay đổi policy trong lúc thẻ còn chờ đều được áp dụng. Approval đang chờ hết hạn sau 30 phút. Đóng agent sẽ hủy các approval đang chờ của nó.

Exit code cho agent biết chuyện gì đã xảy ra:

| Exit code | Ý nghĩa |
|---|---|
| `0` | đã chạy |
| `1` | lỗi, bị policy chặn, hoặc lệnh ghi chạy thất bại |
| `2` | bị từ chối; ghi chú của người duyệt được in ra |
| `3` | vẫn đang chờ; chạy `manta wait <id>` |
| `4` | hết hạn hoặc đã hủy |

## Một ví dụ

Một agent đang dọn các đơn hàng cũ trên connection PostgreSQL có thể chạy:

```bash
manta mutate "UPDATE orders SET status = 'cancelled' WHERE status = 'pending' AND created_at < now() - interval '30 days'" \
  --reason "cancel pending orders older than 30 days, per the cleanup task" \
  --preview "SELECT id, status, created_at FROM orders WHERE status = 'pending' AND created_at < now() - interval '30 days'"
```

Nếu không ai quyết định trong thời gian chờ, CLI in ra:

```text
still waiting for human approval; run: manta wait <approval-id>
```

và thoát với mã 3. Agent sau đó chạy `manta wait <approval-id>`, và lặp lại khi lệnh vẫn thoát với mã 3. Với `--json`, stdout chỉ chứa JSON và dòng gợi ý chuyển sang stderr.

Thiết kế này mặc định an toàn: thứ gì bộ phân loại không chứng minh được là lệnh đọc thì bị xử lý như lệnh ghi, và lệnh ghi chỉ chạy khi có người duyệt hoặc một policy được đặt rõ ràng cho phép.
