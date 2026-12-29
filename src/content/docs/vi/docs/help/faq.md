---
title: Câu hỏi thường gặp
description: Trả lời ngắn về quyền riêng tư, file session, engine, agent, approval, nền tảng, giấy phép và cập nhật.
sidebar:
  order: 2
---

## Quyền riêng tư và dữ liệu

### Có dữ liệu nào rời khỏi máy tôi không?

Bản thân Manta chỉ kết nối tới những gì bạn thiết lập: database, SSH host, tunnel command và proxy, và AWS khi bạn dùng đăng nhập IAM hoặc RDS discovery. Bản Free chỉ tự liên hệ GitHub để kiểm tra bản cập nhật (bạn có thể tắt trong Settings → **Updates**). Nếu bạn kích hoạt giấy phép Pro, Manta còn liên hệ `billing.mantadb.dev` để kích hoạt và kiểm tra giấy phép trên tối đa 3 thiết bị; xem [Kích hoạt giấy phép Pro](/vi/privacy/#pro-licence). Các agent CLI bạn khởi chạy là chương trình riêng. Chúng gửi prompt của bạn, và mọi dữ liệu chúng đọc qua `manta`, tới nhà cung cấp của chính chúng theo điều khoản của họ.

### Manta có thu thập telemetry không?

Không. Mã nguồn của Manta không có telemetry, analytics hay báo cáo crash. Bản Free chỉ tự liên hệ GitHub để kiểm tra bản cập nhật; request đó không mang thông tin gì về bạn, và bạn có thể tắt trong Settings → **Updates** (xem [Kiểm tra cập nhật](/vi/privacy/#update-checks)). Bản Pro còn liên hệ `billing.mantadb.dev` để kích hoạt và kiểm tra giấy phép trên tối đa 3 thiết bị (xem [Kích hoạt giấy phép Pro](/vi/privacy/#pro-licence)). Các liên kết trong menu trợ giúp chỉ mở trong trình duyệt khi bạn bấm vào.

### Manta có model AI riêng không?

Không. Manta chạy agent CLI bạn đang dùng trong một tab terminal và kết nối nó với database. Hãy chọn model qua chính agent, ví dụ bằng **Extra arguments** trong Settings → **Agents**. Xem [Agents](/vi/docs/guides/agents/).

### Mật khẩu của tôi được lưu ở đâu?

Trong keyring của OS: Keychain trên macOS, Credential Manager trên Windows, Secret Service trên Linux. Danh sách connection không kèm secret là `connections.json` trong thư mục config của Manta. Xem [Connection](/vi/docs/guides/connections/#secret-trong-keyring-hệ-thống).

### Lịch sử query có được giữ lại không?

Có, trên máy của bạn. Mọi query bạn chạy được ghi vào database lịch sử query, mặc định giữ 90 ngày. Tắt **Record queries** hoặc đổi **Keep for** trong Settings → **Data**.

## Session của agent

### File session nằm ở đâu?

Trong một thư mục riêng cho mỗi session, `sessions/<session id>/` trong thư mục dữ liệu của Manta: `~/.local/share/manta` trên Linux, `~/Library/Application Support/manta` trên macOS, `%APPDATA%\manta` trên Windows. Manta xóa thư mục khi agent thoát hoặc tab của nó đóng, và dọn phần còn sót ở lần khởi động sau. Xem [Agents](/vi/docs/guides/agents/#file-session-nằm-ngoài-repository-của-bạn).

### Manta có ghi file vào Git repository của tôi không?

Không. File hướng dẫn, `mcp.json` và file settings của Claude Code nằm trong thư mục session, không nằm trong dự án của bạn. Bản thân agent vẫn có thể sửa file trong thư mục làm việc của nó, tức là **Project repo path** nếu bạn đã đặt.

### Những agent nào được hỗ trợ?

Claude Code, Codex, Gemini CLI, OpenCode, Antigravity (`agy`), Cursor Agent, Aider, Goose, Devin và Pi. Bạn có thể thêm bất kỳ CLI nào khác thành profile tùy chỉnh trong Settings → **Agents**. Xem [Agents](/vi/docs/guides/agents/#agent-được-hỗ-trợ).

### Tôi có thể chạy nhiều agent trên một database không?

Có. Mỗi agent có session, token và thư mục session riêng, và đóng một tab không ảnh hưởng tới các tab khác. Xem [Agents](/vi/docs/guides/agents/#nhiều-agent-trên-một-database).

### Tôi có thể dùng Manta với MCP client mà Manta không khởi chạy không?

Có. Bật **Enable local MCP bridge** trong Settings → **MCP** và chép config cho client của bạn. Client đó sẽ thấy mọi connection bạn cho phép trên trang này. Xem [MCP server](/vi/docs/reference/mcp/).

## Approval và an toàn

### Agent có thể vượt qua approval không?

Không, nếu đi qua Manta. Mọi câu lệnh gửi qua `manta` CLI hoặc `manta mcp` đều được phân loại, và mọi thứ không phải lệnh đọc đều chờ bạn, trừ khi connection đặt ở chế độ auto-approve. Tuy vậy, Manta không sandbox tiến trình agent. Một agent tự tìm được thông tin đăng nhập, ví dụ trong file `.env`, có thể kết nối bằng client khác, nên hãy để những thông tin đó ngoài thư mục làm việc của nó. Xem [Approval và chính sách truy cập](/vi/docs/guides/approvals/).

### Connection read-only chặn những gì?

Mọi lệnh ghi và DDL của agent, và cả lệnh ghi của chính bạn trong SQL editor và data grid. Lệnh đọc vẫn chạy như thường. Đặt nó bằng switch **Read-only** trên tab **Safety** của form connection. Xem [Policy truy cập theo connection](/vi/docs/guides/approvals/#policy-truy-cập-theo-connection).

### Auto-approve làm gì?

Lệnh ghi của agent chạy ngay, không có thẻ duyệt. Điều này gồm cả các câu lệnh mà bộ phân loại không nhận ra. Chỉ dùng nó cho database bạn có thể dựng lại. Các lệnh ghi này vẫn xuất hiện trong panel **History**.

### Chuyện gì xảy ra nếu tôi không trả lời một approval?

Agent ngừng chờ sau 90 giây (30 giây qua MCP), nhưng request vẫn mở. Sau 30 phút không có quyết định, request hết hạn và agent nhận exit code `4`. Xem [Hết hạn và hủy](/vi/docs/guides/approvals/#hết-hạn-và-hủy).

### Tôi có thể hoàn tác một lệnh ghi đã duyệt không?

Không, từ thẻ approval thì không. Hãy dùng `--preview` để xem các hàng bị ảnh hưởng trước khi duyệt. **Rewind** giữ giá trị cũ trong 7 ngày, nhưng chỉ cho các thay đổi bạn commit trong data grid. Xem [Workspace](/vi/docs/guides/workspace/#chỉnh-sửa).

## Engine và nền tảng

### Những database nào được hỗ trợ?

24 engine. Quan hệ: PostgreSQL, MySQL, MariaDB, SQL Server và SQLite. Phân tích: DuckDB, ClickHouse, Amazon Redshift, Apache Doris, StarRocks, QuestDB, Trino, Presto, Apache Druid, Apache Pinot, Snowflake, Google BigQuery, Databricks SQL và Amazon Athena. Document và key-value: MongoDB, Redis, Valkey, KeyDB và Dragonfly. SQLite được mã hóa (SQLCipher) cần bản build có feature `sqlcipher`. Xem [Connection](/vi/docs/guides/connections/#engine).

### Windows, macOS và Linux khác nhau ở đâu?

| Mảng | Linux | macOS | Windows |
|---|---|---|---|
| Agent bridge | Unix domain socket | Unix domain socket | Named Pipe chỉ chủ sở hữu truy cập được |
| Keyring | Secret Service | Keychain | Credential Manager |
| SSH agent | `SSH_AUTH_SOCK` | `SSH_AUTH_SOCK` | OpenSSH pipe hoặc Pageant |
| Phát hiện agent | Tìm cả trong `PATH` của login shell | Tìm cả trong `PATH` của login shell | Thử `.exe`, `.cmd`, `.bat` và `.com` |
| Thư mục session | Chỉ bạn đọc được | Chỉ bạn đọc được | Quyền thư mục mặc định |
| Phím tắt | `Ctrl` | Phần lớn là `Cmd` | `Ctrl` |

Bản phát hành cho macOS và Windows chưa được notarize hoặc ký Authenticode. Xem [Cài đặt](/vi/docs/start/install/) và [Phím tắt](/vi/docs/reference/shortcuts/).

### Tôi có cần cài `manta` CLI riêng không?

Không. Mọi gói đều có `manta` nằm cạnh `manta-app`, và agent khởi chạy từ Manta tìm thấy nó ở đó. Với bản build từ mã nguồn, hãy build cả hai bằng `cargo build -p manta-app -p manta-cli`.

## Giấy phép và cập nhật

### Manta dùng giấy phép gì?

GNU Affero General Public License v3.0 hoặc mới hơn. Tên "Manta" và logo của nó được điều chỉnh riêng bởi chính sách thương hiệu của dự án.

### Làm sao để cập nhật Manta?

Manta tự kiểm tra phiên bản mới và hiện thẻ cập nhật ở góc dưới bên phải; bấm **Update** rồi khởi động lại khi bạn sẵn sàng. Settings → **Updates** hiện phiên bản bạn đang chạy, cho phép kiểm tra ngay hoặc đổi kênh. Bạn cũng có thể tải phiên bản mới từ [GitHub Releases](https://github.com/manta-db/manta/releases) và cài đè lên bản cũ.

### Thiết lập của tôi có được giữ khi cập nhật không?

Connection, thiết lập và lịch sử nằm trong thư mục config và dữ liệu của Manta, không nằm trong thư mục cài đặt, nên phiên bản mới vẫn tìm thấy chúng. Xem [Khắc phục sự cố](/vi/docs/help/troubleshooting/#nơi-manta-lưu-file) để biết đường dẫn.
