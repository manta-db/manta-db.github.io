---
title: Giới thiệu Manta, workspace database cho bạn và coding agent của bạn
description: Manta đặt terminal của coding agent ngay cạnh các bảng dữ liệu, cho agent đọc thoải mái và giữ lại mọi lệnh ghi cho tới khi bạn duyệt.
date: 2026-12-11
---

Coding agent làm được việc thật với database: đọc schema, viết migration, tìm ra những row đứng sau một bug report. Cái khó là quyền truy cập. Đưa cho agent một connection string thì nó chạy được mọi thứ, và bạn chỉ biết nó đã chạy gì sau khi mọi chuyện đã xong. Không cho agent đụng vào database thì bạn lại phải copy kết quả query dán vào khung chat.

Manta là một ứng dụng desktop native được xây quanh lựa chọn thứ ba: agent làm việc trên cùng database với bạn, trong cùng một cửa sổ, và mọi lệnh ghi của nó đều chờ bạn duyệt.

## Vì sao là workspace chứ không phải plugin

Phần lớn database client hoặc không tích hợp agent, hoặc gắn thêm một khung chat vào client. Manta đi theo hướng ngược lại. Nó chạy chính agent CLI bạn đang dùng trong một terminal tab ngay cạnh các bảng, và nối terminal đó với connection bạn đang mở.

Điều này quan trọng vì hai lý do. Thứ nhất, bạn thấy những gì agent thấy: `manta open orders` mở bảng trong một pane cạnh terminal của agent, còn `manta query --open-tab` hiện kết quả thành một tab. Thứ hai, agent vẫn là agent của bạn. Manta không kèm model hay giao diện chat riêng; nó chạy Claude Code, Codex hoặc CLI nào bạn thích, với login và cấu hình của chính công cụ đó.

## Làm việc cùng agent ra sao

Khi bạn khởi động một agent từ workspace, Manta chuẩn bị ba thứ.

Agent nhận một `manta` CLI giới hạn trong connection và database đó. Process của agent nhận một đường dẫn socket và một session token, không phải mật khẩu database. CLI nói chuyện với Manta qua IPC cục bộ: Unix domain socket trên Linux và macOS, Named Pipe chỉ chủ sở hữu được truy cập trên Windows.

```text
manta status
manta schema [object]
manta query <sql> [--limit N] [--open-tab]
manta mutate <statement> --reason <why> [--preview <read query>]
manta wait <approval-id>
manta open <object>
```

Agent cũng nhận hướng dẫn viết riêng cho từng engine, để biết dùng `manta query` cho lệnh đọc, `manta mutate` cho lệnh ghi, và ý nghĩa của từng exit code. Với agent thích dùng tool hơn lệnh shell, `manta mcp` cung cấp cùng các thao tác đó dưới dạng một MCP server chạy qua stdio.

Cuối cùng, bạn luôn nắm được tình hình. `manta query` chỉ nhận statement đọc, và chúng chạy ngay. `manta mutate` đưa lệnh ghi vào approval drawer kèm lý do agent đưa ra, và nếu agent truyền `--preview`, kèm kết quả của một query đọc cho thấy những row mà lệnh ghi sẽ chạm tới. Bạn duyệt, sửa rồi chạy bản đã sửa, hoặc từ chối kèm một ghi chú mà agent đọc được. Trong lúc chờ quyết định, tab của agent hiện Needs you, nên bạn không cần ngồi canh terminal.

## Mỗi connection một policy

Mỗi connection có một trong ba policy:

- **Read-only**: `manta mutate` bị từ chối. Agent chỉ được đọc và giải thích.
- **Approval required**: mặc định. Mọi lệnh ghi và thay đổi schema đều chờ trong approval drawer.
- **Auto-approve**: lệnh ghi chạy không cần hỏi. Hợp với database thử nghiệm trên máy, và Manta sẽ cảnh báo nếu bạn bật nó trên connection được đánh dấu là production.

Policy được kiểm tra lại đúng lúc lệnh ghi đã duyệt thực sự chạy, nên nếu bạn chuyển connection sang read-only trong lúc approval còn chờ, lệnh ghi sẽ không được thực hiện.

## Agent và engine

Manta có sẵn launcher cho mười agent CLI: Claude Code, Codex, Gemini CLI, OpenCode, Antigravity (`agy`), Cursor Agent, Aider, Goose, Devin và Pi. CLI khác có thể thêm dưới dạng profile Custom CLI trong Settings.

Về phía database, code định nghĩa chín engine: PostgreSQL, MySQL, MariaDB, SQLite, Microsoft SQL Server, ClickHouse, DuckDB, MongoDB và Redis. Các engine SQL được phân loại bằng sqlparser, MongoDB bằng bộ phân loại MQL và Redis bằng bộ phân loại lệnh CLI, nên quy tắc đọc và ghi áp dụng cho cả chín. Connection hỗ trợ SSH tunnel, TLS và lưu secret trong keyring của hệ thống. Một bài viết riêng đi sâu vào [cách Manta phân loại statement](../how-manta-classifies-statements/).

## Cũng là một database client

Manta đồng thời là một client đầy đủ: schema explorer, SQL editor có autocomplete, history và saved query, data grid sửa được với điều hướng foreign key, structure editor cho xem trước DDL, trình xem `EXPLAIN`, ER diagram, import, export và backup.

## Native, không dùng Electron

Manta viết bằng Rust trên GPUI, một UI framework render bằng GPU. Ứng dụng không có browser engine và không có HTML. Nó chạy trên Linux, macOS và Windows với cùng một thiết kế, chỉ phần khung cửa sổ và quy ước phím tắt theo từng hệ điều hành.

## Mã nguồn mở theo AGPL

Code được cấp phép theo GNU Affero General Public License v3.0 trở lên. Tên và logo Manta được quy định riêng trong chính sách nhãn hiệu ở repository, nên các bản fork và bản build đã chỉnh sửa cần dùng tên và icon khác.

## Dùng thử

Manta đang được phát triển hướng tới 0.1.0 và chưa có phiên bản nào được gắn tag. Repository có sẵn một release workflow để build bộ cài cho Linux, macOS và Windows khi một phiên bản được gắn tag; các bản build đó sẽ xuất hiện trên [trang releases](https://github.com/manta-db/manta/releases). Trong lúc chờ, hãy build từ source. Trên Linux, cài các thư viện hệ thống được liệt kê trong README trước, rồi chạy:

```bash
git clone https://github.com/manta-db/manta
cd manta
cargo build -p manta-app -p manta-cli
target/debug/manta-app
```

Hãy build app và CLI cùng lúc. Agent tìm binary `manta` nằm cạnh `manta-app`; nếu thiếu, agent tab sẽ hiện cảnh báo và agent không truy cập được database.

Sau đó thêm một connection, mở một agent tab và hỏi nó về schema của bạn. Khi agent muốn thay đổi gì đó, yêu cầu sẽ chờ trong approval drawer.
