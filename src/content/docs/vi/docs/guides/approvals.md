---
title: Approval và chính sách truy cập
description: Cách Manta phân loại câu lệnh của agent, áp dụng policy của từng connection, và cho bạn duyệt, sửa hoặc từ chối lệnh ghi.
sidebar:
  order: 3
---

Agent chỉ truy cập database qua `manta` CLI hoặc server `manta mcp`. Trước khi bất kỳ câu lệnh nào tới driver, Manta phân loại nó và áp dụng chính sách (policy) của connection. Lệnh đọc được chạy. Lệnh ghi chờ bạn duyệt, trừ khi bạn đã chọn khác cho connection đó.

## Policy truy cập theo connection

Mỗi connection có một trong ba chế độ. Đặt chế độ ở tab **Safety** của form connection.

| Chế độ | Điều khiển trong form | Agent đọc | Agent ghi và DDL |
|---|---|---|---|
| Read-only | Bật switch **Read-only** | Chạy | Bị chặn |
| Approval required | Cả hai switch tắt (mặc định) | Chạy | Chờ bạn quyết định |
| Auto-approve | Bật switch **Auto-approve AI writes** | Chạy | Chạy ngay |

Hai switch loại trừ nhau. Tắt một trong hai sẽ đưa connection về chế độ approval required.

Khi một connection được gắn tag `prod` và đặt ở chế độ auto-approve, form hiển thị cảnh báo: `Warning: this is a prod connection. AI agents will be able to write to it without asking for approval.`

:::caution
Auto-approve chạy mọi câu lệnh không phải lệnh đọc, kể cả những câu lệnh mà bộ phân loại không nhận ra. Chỉ dùng chế độ này cho database bạn có thể dựng lại.
:::

### Timeout query của agent

**Agent query timeout (seconds)** trong cùng tab giới hạn thời gian một lệnh đọc của agent được chạy. Mặc định là 30 giây, và `0` nghĩa là không giới hạn. Giới hạn này áp dụng cho `manta query` và cho query `--preview` của một request ghi. Nó không áp dụng cho chính lệnh ghi.

### Thay đổi tới được agent đang chạy

Thay đổi về chế độ, tên, tag môi trường và timeout query của agent có hiệu lực với các session agent đang chạy ở request tiếp theo của chúng. Manta cũng kiểm tra lại policy ngay trước khi chạy một câu lệnh đã được duyệt, nên một connection chuyển sang read-only sau khi bạn duyệt vẫn chặn lệnh ghi đó.

### Query của chính bạn

Lệnh ghi do chính bạn chạy trong SQL editor và data grid không đi qua approval. Chúng chạy khi bạn chạy. Policy vẫn áp dụng theo hai cách:

- Connection read-only cũng chặn lệnh ghi của bạn, trên mọi engine.
- Trên các SQL engine, các lệnh chuyển session như `USE` và `SET` bị chặn với cả bạn lẫn agent.

## Cách câu lệnh được phân loại

Manta phân tích mỗi câu lệnh bằng dialect của engine mà connection dùng. Mỗi câu lệnh được xếp vào một trong năm loại:

| Loại | Hiển thị là | Ví dụ | Cách xử lý |
|---|---|---|---|
| read | `read` | `SELECT`, `SHOW`, `DESCRIBE`, `EXPLAIN SELECT` | Chạy qua `manta query` |
| write | `write` | `INSERT`, `UPDATE`, `DELETE`, `MERGE`, `SELECT ... INTO`, `COPY`, `CALL`, `BEGIN`/`COMMIT`, CTE có ghi | Phải đi qua `manta mutate` |
| DDL | `DDL` | `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `GRANT`, `REVOKE`, `COMMENT`, `VACUUM`, `ANALYZE` | Phải đi qua `manta mutate` |
| session switch | `session switch` | `USE`, `SET`, `RESET`, `ATTACH`, `DETACH`, `DISCARD`, `LISTEN`, `PREPARE`, cursor | Luôn bị chặn |
| unrecognized | `unrecognized statement` | Đầu vào rỗng, lỗi parse, `LOCK`, `KILL`, khối thủ tục | Coi như không read-only |

Câu lệnh gửi nhầm lệnh sẽ bị từ chối:

- Câu lệnh không phải đọc gửi tới `manta query` thất bại với `statement is not read-only (...); use `manta mutate` for writes`.
- Câu lệnh đọc gửi tới `manta mutate` thất bại với `statement is read-only; use `manta query` for reads`.

### Batch và câu lệnh lồng nhau

Một batch nhận loại hạn chế nhất trong các câu lệnh của nó, theo thứ tự: read, write, DDL, unrecognized, session switch. Vì vậy một batch chỉ là đọc khi mọi câu lệnh và mọi subquery hoặc CTE lồng bên trong đều là đọc, và một batch chứa `USE` bị chặn toàn bộ.

Bộ phân loại xem cả bên trong câu lệnh:

- Một CTE thay đổi dữ liệu biến cả query thành lệnh ghi, kể cả khi nó nằm ẩn trong `UNION` hoặc subquery `EXISTS`.
- `EXPLAIN` nhận loại của câu lệnh mà nó giải thích. `EXPLAIN ANALYZE SELECT` là đọc. `EXPLAIN ANALYZE UPDATE` là ghi.
- Lệnh chuyển session bị chặn vì mỗi lần agent chạy dùng một connection lấy từ pool, nên trạng thái session sẽ không được giữ lại.

### Hàm có tác dụng phụ

Một số lời gọi hàm thay đổi loại của một query vốn chỉ đọc:

| Engine | Tính là ghi | Tính là session switch (bị chặn) |
|---|---|---|
| PostgreSQL | `nextval`, `setval`, `pg_terminate_backend`, `pg_cancel_backend`, `pg_reload_conf`, `pg_rotate_logfile`, `pg_switch_wal`, `pg_promote`, `pg_notify`, `dblink*`, `lo_*`, `pg_file_*`, các hàm WAL replay, replication và backup, `pg_stat_reset*`, `query_to_xml*`, `cursor_to_xml*` | `set_config`, `pg_advisory_*`, `pg_try_advisory_*` |
| MySQL, MariaDB | `load_file` | `get_lock`, `release_lock`, `release_all_locks` |
| SQLite | `load_extension`, `writefile` | không có |
| DuckDB | `copy*`, `write_*`, `postgres_execute`, `sqlite_execute`, `mysql_execute`, `http_*` | không có |
| ClickHouse | table function `url`, `remote`, `remoteSecure`, `jdbc`, `odbc`, `s3`, `s3Cluster`, `hdfs`, `file`, `mysql`, `postgresql`, `mongodb`, `redis`, `executable`, `executablePool` | không có |
| Amazon Redshift | danh sách của PostgreSQL, `unload`, `copy` | danh sách của PostgreSQL |
| Doris, StarRocks | `load_file`, `export`, `outfile`, `s3`, `hdfs`, `broker_load`, `local`, `files`, `file` | `get_lock`, `release_lock`, `release_all_locks` |
| QuestDB | danh sách của PostgreSQL, `backup`, `copy` | `set_config`, `pg_advisory_*`, `pg_try_advisory_*` |
| Trino, Presto, Athena | `kill_query`, `flush_metadata_cache`, `register_table`, `unregister_table`, `drop_extended_stats`, `unload` | không có |
| Snowflake | `system$*`, `call`, `copy`, `put`, `get`, `remove`, `create_task`, `execute` | không có |
| BigQuery | `external_query`, `export`, `load`, `execute`, `call`, `assert` | không có |
| Databricks SQL | `copy`, `optimize`, `vacuum`, `restore`, `fsck`, `call`, `execute` | không có |
| Druid | `extern` | không có |
| SQL Server | `openrowset`, `opendatasource`, `openquery`, `xp_*`, `sp_oacreate`, `sp_oamethod` | không có |

### Quy tắc riêng theo engine

- **PostgreSQL**: `SET LOCAL`, `SET TRANSACTION` và các dạng `SET` có phạm vi transaction khác được tính là ghi, không phải session switch.
- **SQLite**: các `PRAGMA` chỉ đọc không có `=` là đọc: `table_info`, `table_xinfo`, `index_list`, `index_info`, `index_xinfo`, `foreign_key_list`, `database_list`, `collation_list`, `compile_options`, `function_list`, `module_list` và `pragma_list`. Một `PRAGMA` có `=` là session switch. Mọi `PRAGMA` khác là unrecognized.
- **DuckDB**: `SUMMARIZE <table>` là đọc.
- **ClickHouse**: `INTO OUTFILE` được tính là ghi vì nó ghi ra filesystem cục bộ.

### MongoDB

Đầu vào MongoDB là một lời gọi MQL: `db.<collection>.<op>(...)`, `db.getCollection("name").<op>(...)` `db.runCommand({...})`, `db.adminCommand({...})` hoặc `db.createCollection(...)`. Tham số là JSON, hoặc dạng shell nới lỏng với key không có nháy và nháy đơn. Lệnh đọc có thể kết thúc bằng `.sort()`, `.skip()`, `.limit()`, `.projection()`, `.maxTimeMS()` hoặc `.explain()`. Mọi dạng khác, kể cả nhiều lời gọi trong một đầu vào, là unrecognized.

| Loại | Thao tác |
|---|---|
| read | `find`, `findOne`, `count`, `countDocuments`, `estimatedDocumentCount`, `distinct`, `aggregate` không có `$out` hoặc `$merge`, `getIndexes`, `listIndexes`, `stats`, `validate` không có `repair` |
| write | `insertOne`, `insertMany`, `insert`, `updateOne`, `updateMany`, `update`, `replaceOne`, `deleteOne`, `deleteMany`, `remove`, `findOneAndUpdate`, `findOneAndReplace`, `findOneAndDelete`, `bulkWrite`, `aggregate` có `$out` hoặc `$merge` |
| DDL | `createIndex`, `createIndexes`, `dropIndex`, `dropIndexes`, `drop`, `renameCollection`, `createCollection` |
| session switch | `use <db>` |

Filter và projection phải là object JSON hợp lệ, và pipeline của `aggregate` phải là mảng JSON. Nếu không, lời gọi là unrecognized.

`db.runCommand` là đọc với `ping`, `hello`, `isMaster`, `serverStatus`, `dbStats`, `collStats`, `listCollections`, `listDatabases`, `buildInfo`, `explain`, `connectionStatus`, `usersInfo`, `rolesInfo`, `listIndexes` và `validate` không có `repair`. `db.adminCommand` là đọc với `ping`, `hello`, `isMaster`, `serverStatus`, `buildInfo`, `hostInfo`, `listDatabases`, `currentOp`, `connectionStatus`, `usersInfo` và `rolesInfo`. Mọi command khác được tính là ghi.

### Redis

Các quy tắc này cũng áp dụng cho Valkey, KeyDB và Dragonfly. Đầu vào Redis là một dòng lệnh. Dấu nháy đơn, nháy kép và escape bằng backslash hoạt động như trong `redis-cli`. Một dấu xuống dòng nằm ngoài dấu nháy, hoặc một dấu nháy chưa đóng, khiến đầu vào thành unrecognized, nên một đầu vào không thể chứa nhiều lệnh.

| Loại | Ví dụ |
|---|---|
| read | `GET`, `MGET`, `EXISTS`, `TYPE`, `TTL`, `KEYS`, `SCAN`, `HGETALL`, `LRANGE`, `SMEMBERS`, `ZRANGE`, `XRANGE`, `XREAD`, `GEOSEARCH`, `JSON.GET`, `INFO`, `DBSIZE`, `CONFIG GET`, `SLOWLOG GET`, `CLIENT LIST`, `ACL WHOAMI`, `MEMORY USAGE` |
| write | `SET`, `DEL`, `UNLINK`, `EXPIRE`, `INCR`, `HSET`, `LPUSH`, `SADD`, `ZADD`, `XADD`, `RENAME`, `COPY`, `RESTORE`, `PUBLISH`, `EVAL`, `EVALSHA`, `FCALL` |
| DDL | `FLUSHDB`, `FLUSHALL`, `SWAPDB`, `SAVE`, `BGSAVE`, `SHUTDOWN`, `REPLICAOF`, `CLUSTER`, `MODULE`, `CONFIG SET`, `ACL SETUSER`, `FUNCTION LOAD`, `SCRIPT FLUSH`, `SLOWLOG RESET` |
| session switch | `SELECT`, `AUTH`, `HELLO`, `READONLY`, `READWRITE`, `SUBSCRIBE`, `PSUBSCRIBE`, `SSUBSCRIBE`, `MONITOR`, `QUIT`, `RESET`, `CLIENT SETNAME` và các subcommand `CLIENT` khác làm thay đổi connection |
| unrecognized | Mọi command hoặc subcommand không có trong danh sách của Manta |

Mật khẩu và hash mật khẩu trong kết quả của `CONFIG GET` và các lệnh `ACL` được ẩn, với cả agent lẫn kết quả query.

## Agent làm gì

```bash
manta mutate "DELETE FROM sessions WHERE expires_at < now()" \
  --reason "clear expired sessions before the migration" \
  --preview "SELECT count(*) FROM sessions WHERE expires_at < now()"
```

- `--reason` là bắt buộc và được hiển thị trên thẻ.
- `--preview` là một query không bắt buộc, cho bạn thấy lệnh ghi sẽ chạm tới những gì.

Qua MCP, tool `mutate` nhận cùng các tham số `statement`, `reason` và `preview`. Xem [MCP server](/vi/docs/reference/mcp/).

### Query preview

- Preview phải được phân loại là đọc. Nếu không, request thất bại và không có thẻ nào được tạo.
- Manta chạy nó một lần, khi request tới, trước khi thẻ xuất hiện. Manta không chạy lại nó sau đó.
- Nó trả về tối đa 50 dòng và chịu timeout query của agent.
- Nếu preview thất bại, cả request thất bại và không có thẻ nào được tạo.

### Chờ quyết định

Agent bị chặn trong lúc chờ. `manta mutate` mặc định chờ 90 giây. `MANTA_WAIT_SECS` thay đổi giá trị này, từ 1 đến 600 giây. Qua MCP, mặc định là 30 giây và tối đa là 60.

Nếu bạn chưa quyết định khi hết thời gian chờ, agent ngừng chờ nhưng request vẫn mở. CLI in ra `still waiting for human approval; run: manta wait <id>` và thoát với `3`. Bạn vẫn có thể duyệt hoặc từ chối thẻ. Dù vậy Manta vẫn chạy câu lệnh đã duyệt, và agent nhận kết quả ở lần tiếp theo nó chạy `manta wait <approval-id>` (`wait_approval` trong MCP).

### Agent nhận được gì

| Kết quả | Exit code | Thông điệp |
|---|---|---|
| Đã chạy | `0` | `executed (<n> rows affected)` |
| Bị policy chặn, hoặc câu lệnh lỗi | `1` | Lỗi, ví dụ `execution failed: <error>` |
| Bị từ chối | `2` | `rejected by reviewer: <note>`, hoặc `rejected by reviewer` nếu không có ghi chú |
| Vẫn đang chờ, hoặc đã duyệt và đang chạy | `3` | `still waiting for human approval; run: manta wait <id>` |
| Hết hạn | `4` | `approval expired` |
| Bị hủy | `4` | `approval cancelled` |

Trên connection auto-approve, `manta mutate` chạy câu lệnh và trả về `0` hoặc `1` ngay lập tức. Xem [Agent CLI](/vi/docs/reference/agent-cli/) để biết mọi exit code.

## Request xuất hiện ở đâu

### Panel Approvals

Các request ghi được duyệt trong panel **Approvals** ở bên phải workspace. Mở panel bằng:

- nút bật **Approvals** ở bên phải hàng tab,
- **Approvals** trong menu **+**,
- **Open Approvals** trong command palette,
- `Ctrl+Shift+A` (cả trên macOS). Xem [Phím tắt](/vi/docs/reference/shortcuts/).

Nút **Approvals** hiển thị số request đang chờ, kể cả khi panel đang đóng. Header của panel hiển thị `<n> waiting`. Khi không có gì để duyệt, panel hiển thị `No approvals waiting`.

Panel liệt kê các request đang chờ từ mọi database đang mở, database đang active xếp trước. Đóng panel bằng nút × trên header (**Close Right Panel**), bằng `Ctrl+Shift+B`, hoặc bằng `Esc` khi panel đang có focus.

### Các tín hiệu khác

- **Dưới pane của agent**: khi agent gửi request đang hiện trên màn hình, thẻ của nó được gắn ngang phía dưới terminal của agent, và bạn quyết định ngay tại đó. Khi agent đó có nhiều request, `‹ 1 / N ›` chuyển qua lại giữa chúng. **Collapse** thu thẻ thành một thanh một dòng `Approval waiting` với `<n> waiting` và **Expand**. Sau khi có quyết định, một thanh một dòng hiển thị kết quả, ví dụ `✓ Approved & executed · 3 rows affected`. Request hết hạn hiển thị `Approval expired` cho tới khi bạn click **Dismiss**. Trong lúc một thẻ đang được gắn, panel Approvals hiển thị nó thành một dòng `Shown below agent chat`; click dòng đó để tới thẻ.
- **Toast**: khi một request đang chờ trên một tab bạn không xem, hoặc đến từ một MCP client bên ngoài, một toast xuất hiện ở góc dưới bên phải workspace. Toast hiển thị agent, động từ của câu lệnh, một pill **PROD** trên connection production, dòng đầu tiên của câu lệnh, và `+<n>` khi còn request khác đang chờ. **Review** đưa bạn tới thẻ, và × đóng toast. Toast bị ẩn khi panel Approvals đang mở.
- **Trạng thái agent**: agent có request đang chờ hiển thị **Needs you** trong sidebar và trên header pane của nó. Xem [Agent](/vi/docs/guides/agents/#trạng-thái-agent).
- **Thanh trạng thái**: `<n> needs you` đếm các agent cần bạn, cộng với các MCP client bên ngoài có request đang chờ. Click vào đó để mở panel Approvals. Nếu không có lệnh ghi nào đang chờ, click sẽ chuyển tới agent đầu tiên cần bạn.
- **Sidebar**: các connection và database không active hiển thị số request đang chờ của chúng.
- **Thông báo của OS**: khi có request mới trong lúc cửa sổ Manta không được focus, Manta hiển thị thông báo với tiêu đề `Manta: write approval needed`. Thông báo nêu tên agent, connection và database, và loại câu lệnh. Nó không bao giờ chứa SQL, lý do hay giá trị preview, vì thông báo có thể hiện trên màn hình khóa.

## Duyệt một lệnh ghi

Mỗi request là một thẻ duyệt. Thẻ hiển thị:

| Phần | Nội dung |
|---|---|
| Header | Tiêu đề, một pill chứa động từ của câu lệnh (ví dụ `UPDATE` hoặc `DROP`), một pill **PROD** trên connection production, icon và tên agent, và `connection/database` |
| Thời gian còn lại | Khi đang chờ, số phút và giây trước khi request hết hạn |
| Lý do | `--reason` của agent |
| Câu lệnh | Câu lệnh, được tô sáng, có thể chọn và copy. Câu lệnh dài có thanh cuộn. |
| Preview | `Preview: <query>` và các dòng kết quả trong một lưới nhỏ, nếu agent có gửi |
| Dòng trạng thái | Agent có còn đang chờ không và còn bao nhiêu giây, hoặc agent đã ngừng chờ và sẽ nhận kết quả khi quay lại; sau khi có quyết định, là kết quả |

Request từ một MCP client bên ngoài hiển thị tên client ở vị trí agent.

Tiêu đề cho biết mức rủi ro. Một câu lệnh là phá hủy khi nó là DDL, hoặc động từ của nó là `DELETE`, `DROP` hoặc `TRUNCATE` (trên Redis là `DEL`, `UNLINK`, `FLUSHDB` hoặc `FLUSHALL`). Một connection là production khi tag môi trường của nó là **Production**.

| Tiêu đề | Khi nào |
|---|---|
| **Approval required** | Mọi lệnh ghi khác |
| **Destructive write approval** | Một câu lệnh phá hủy |
| **Write approval on Production** | Một lệnh ghi trên connection production |
| **Destructive write on Production** | Một câu lệnh phá hủy trên connection production |

Request phá hủy hoặc production có nút **Approve & Run** màu đỏ. Trên connection production, nút này là **Approve & Run on PROD**.

### Thao tác

| Nút | Tác dụng |
|---|---|
| **Approve & Run** | Chạy câu lệnh đúng như đã gửi. |
| **Edit & Run** (**Edit** trên thẻ được gắn) | Cho phép sửa câu lệnh. **Run edited statement** chạy phiên bản của bạn thay thế. **Cancel** khôi phục bản gốc. |
| **Reject** | Mở ô `Note for the agent (optional)`. **Reject** lần thứ hai xác nhận, và **Cancel** quay lại. |

`Esc` thoát chế độ sửa hoặc từ chối mà không đưa ra quyết định.

Mỗi thẻ chỉ nhận một quyết định. Khi bạn đã click, mọi nút của thẻ bị vô hiệu hóa. Nếu gửi quyết định thất bại, thẻ hiển thị lỗi và các nút hoạt động lại. Nếu request đã được quyết định ở nơi khác, hoặc session agent của nó đã đóng, thẻ hiển thị `This approval was already decided or its agent session closed`.

### Kiểm tra của Edit & Run

Trước khi gửi câu lệnh đã sửa, Manta kiểm tra nó theo policy của connection. Manta từ chối:

- câu lệnh rỗng (`The statement is empty`),
- câu lệnh đọc (`statement is read-only; use `manta query` for reads`),
- lệnh chuyển session,
- mọi lệnh ghi khi connection giờ đã là read-only.

Lỗi hiển thị trên thẻ và bạn có thể tiếp tục sửa. Câu lệnh đã sửa là câu lệnh được ghi vào lịch sử session.

### Từ chối

Agent nhận ghi chú của bạn dưới dạng `rejected by reviewer: <note>` và thoát với `2`. Nếu không có ghi chú, agent nhận `rejected by reviewer`.

### Sau khi có quyết định

Thẻ hiển thị kết quả trong khoảng 3 giây, ví dụ số dòng bị ảnh hưởng hoặc lỗi, rồi rời khỏi panel. Lịch sử session giữ lại kết quả. Thẻ hết hạn ở lại trong panel, bị làm mờ, cho tới khi bạn đóng chúng bằng **Dismiss** (×).

## Hết hạn và hủy

Một request đang chờ kết thúc mà không cần bạn quyết định trong các trường hợp sau:

| Nguyên nhân | Kết quả | Ghi chú agent nhận |
|---|---|---|
| 30 phút trôi qua kể từ khi request được gửi | Hết hạn, exit `4` | `approval expired` |
| Bạn đóng tab của agent, hoặc session agent kết thúc | Bị hủy, exit `4` | `approval cancelled` |
| Bạn xóa connection | Bị từ chối, exit `2` | `Connection deleted` |
| Bạn chuyển connection sang read-only | Bị từ chối, exit `2` | `Connection changed to read-only` |
| Bạn thay đổi cách tạo connection: host, port, user, database mặc định, đường dẫn file, SSH, tunnel command, TLS, SOCKS5 proxy, AWS IAM, nguồn credential, credential profile hoặc SSH profile, hoặc một secret đã lưu | Bị từ chối, exit `2` | `Connection settings changed — please resubmit` |

Nếu một lần sửa vừa chuyển connection sang read-only vừa thay đổi thông tin của nó, chỉ ghi chú read-only được gửi.

Với MCP client bên ngoài:

- Tắt một connection cho MCP sẽ từ chối các request đang chờ của client đó trên connection này với `Connection disabled for MCP`.
- Tắt MCP server hoặc tạo lại token của nó sẽ hủy mọi request đang chờ của client đó.

Các request đã được duyệt và đang chạy không bị ảnh hưởng bởi bất kỳ trường hợp nào ở trên.

## Lịch sử session

Panel **History**, cạnh **Approvals** ở bên phải, liệt kê những gì agent đã ghi vào database đang active, mới nhất trước. Khi không có database nào active, panel liệt kê mọi database. Mỗi mục hiển thị câu lệnh đã chạy và kết quả của nó:

- số dòng bị ảnh hưởng,
- lỗi, với câu lệnh thất bại,
- bị từ chối, kèm ghi chú của bạn nếu có,
- hết hạn hoặc bị hủy.

Các lệnh ghi chạy theo auto-approve cũng được liệt kê. Sau **Edit & Run**, mục đó hiển thị câu lệnh bạn đã sửa. Khi chưa có mục nào, panel hiển thị `No agent activity yet`.

:::note
Compare & Sync, sửa cấu trúc và sửa trong grid là thao tác của chính bạn. Chúng không tạo thẻ approval. Xem [So sánh và đồng bộ](/vi/docs/guides/compare-sync/).
:::
