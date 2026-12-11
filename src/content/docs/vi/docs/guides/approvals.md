---
title: Approval và chính sách truy cập
description: Cách Manta phân loại câu lệnh của agent, áp dụng policy của từng connection, và cho bạn duyệt, sửa hoặc từ chối lệnh ghi.
sidebar:
  order: 3
---

Agent chỉ truy cập database qua `manta` CLI hoặc server `manta mcp`. Trước khi bất kỳ câu lệnh nào tới driver, Manta phân loại nó và áp dụng chính sách (policy) của connection. Lệnh đọc được chạy. Lệnh ghi chờ bạn duyệt, trừ khi bạn đã chọn khác cho connection đó.

## Policy truy cập theo connection

Mỗi connection có một trong ba chế độ. Đặt chế độ trong form connection.

| Chế độ | Điều khiển trong form | Agent đọc | Agent ghi |
|---|---|---|---|
| Read-only | Bật switch **Read-only** | Chạy | Bị chặn |
| Approval required | Cả hai switch tắt (mặc định) | Chạy | Chờ trong ngăn approval (approval drawer) |
| Auto-approve | Bật switch **Auto-approve AI writes** | Chạy | Chạy ngay |

Hai switch loại trừ nhau. Tắt một switch sẽ đưa connection về chế độ approval required.

Khi một connection được gắn tag `prod` và đặt ở chế độ auto-approve, form hiển thị cảnh báo: agent sẽ có thể ghi vào nó mà không cần xin approval.

Thay đổi về chế độ, tag môi trường và timeout query cho agent có hiệu lực với các session agent đang chạy ở request tiếp theo của chúng.

:::note
Lệnh ghi do chính bạn chạy trong SQL editor và data grid không đi qua ngăn approval; chúng chạy khi bạn chạy. Connection read-only cũng chặn các lệnh đó, và các lệnh chuyển session như `USE` bị chặn với mọi người.
:::

## Cách câu lệnh được phân loại

Manta phân tích mỗi câu lệnh bằng dialect của engine mà connection dùng. SQL engine dùng SQL parser; MQL của MongoDB và lệnh Redis CLI có bộ phân loại riêng. Mỗi câu lệnh được xếp vào một trong các loại sau:

| Loại | Ví dụ | Cách xử lý |
|---|---|---|
| read | `SELECT`, `SHOW`, `DESCRIBE`, `EXPLAIN SELECT` | Được phép qua `manta query` |
| write | `INSERT`, `UPDATE`, `DELETE`, `MERGE`, `SELECT ... INTO`, `COPY`, CTE có ghi | Phải đi qua `manta mutate` |
| DDL | `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `GRANT`, `REVOKE` | Phải đi qua `manta mutate` |
| session switch | `USE`, `SET`, `RESET`, `ATTACH` | Luôn bị chặn |
| unrecognized | Đầu vào rỗng, lỗi parse, câu lệnh không xác định | Coi như không read-only |

Bộ phân loại hoạt động thận trọng. Một batch chỉ được coi là đọc nếu mọi câu lệnh và mọi subquery hoặc CTE lồng bên trong đều là đọc. Batch hỗn hợp, lỗi parse, CTE có ghi hoặc `EXPLAIN ANALYZE` có thay đổi dữ liệu đều không phải đọc. Trên ClickHouse, `INTO OUTFILE` được tính là ghi vì nó ghi ra filesystem cục bộ.

Lệnh chuyển session bị chặn vì mỗi lần agent chạy dùng một connection lấy từ pool, nên trạng thái session sẽ không được giữ lại.

## Agent làm gì

```bash
manta mutate "DELETE FROM sessions WHERE expires_at < now()" \
  --reason "clear expired sessions before the migration" \
  --preview "SELECT count(*) FROM sessions WHERE expires_at < now()"
```

- `--reason` là bắt buộc và được hiển thị trên thẻ.
- `--preview` là một query đọc, không bắt buộc. Manta chạy nó khi request tới và hiển thị tối đa 50 dòng trên thẻ.

Sau đó agent chờ quyết định của bạn. Nếu agent ngừng chờ, nó có thể tiếp tục bằng `manta wait <approval-id>`. Xem [Agent CLI](../../reference/agent-cli/).

## Duyệt một lệnh ghi

Mỗi request xuất hiện dưới dạng một thẻ **Write approval**. Khi pane của agent gửi request đang hiển thị, thẻ được gắn ngay bên dưới pane đó. Nếu không, thẻ nằm trong ngăn approval ở bên phải workspace. Mở ngăn này bằng **Open Approvals** trong command palette, **Approvals** trong menu **+**, hoặc phím tắt ghi trong [Phím tắt](../../reference/shortcuts/).

Một thẻ hiển thị:

- loại câu lệnh (write, DDL, unrecognized statement),
- agent cùng connection và database của nó,
- câu lệnh, được tô sáng và có thể chọn,
- lý do agent đưa ra,
- query preview và các dòng kết quả, nếu agent gửi,
- agent có còn đang chờ không, và thời gian còn lại trước khi request hết hạn.

Thao tác:

| Nút | Tác dụng |
|---|---|
| **Approve & Run** (duyệt và chạy) | Chạy câu lệnh đúng như đã gửi. |
| **Edit & Run** (sửa và chạy) | Cho phép sửa câu lệnh. **Run edited statement** chạy phiên bản của bạn thay thế. Manta kiểm tra câu lệnh đã sửa với policy trước và từ chối nếu policy sẽ chặn nó. |
| **Reject** (từ chối) | Mở một ô để nhập ghi chú tùy chọn gửi agent, sau đó **Reject** xác nhận. Agent nhận `rejected by reviewer: <note>`. |

Mỗi thẻ chỉ nhận một quyết định. Khi bạn đã click, mọi nút của thẻ bị vô hiệu hóa.

Nếu cửa sổ Manta không được focus khi có request mới, Manta hiển thị một thông báo của OS với tiêu đề `Manta: write approval needed`. Thông báo nêu tên agent, connection, database và loại câu lệnh, không bao giờ nêu SQL, lý do hay giá trị preview.

## Hết hạn và hủy

- Một request đang chờ hết hạn sau 30 phút kể từ khi được gửi. Khi đó agent nhận exit code `4` (`approval expired`).
- Đóng session của agent sẽ hủy các request đang chờ của nó.
- Xóa một connection sẽ từ chối các request đang chờ của connection đó.
- Chuyển một connection sang read-only sẽ từ chối các request đang chờ của nó với ghi chú `Connection changed to read-only`.
- Thay đổi thông tin của connection (host, port, user, credential, SSH, TLS và tương tự) sẽ từ chối các request đang chờ của nó với `Connection settings changed — please resubmit`.

## Lịch sử session

Bên dưới các thẻ, ngăn approval lưu lịch sử những gì mỗi agent đã chạy và kết quả cuối cùng: số dòng bị ảnh hưởng, lỗi, bị từ chối, hết hạn hoặc bị hủy. Các lệnh ghi chạy theo auto-approve cũng được liệt kê.
