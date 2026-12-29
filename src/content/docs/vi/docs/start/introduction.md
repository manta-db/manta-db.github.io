---
title: Giới thiệu
description: Manta là gì, cách bạn và coding agent cùng làm việc trên một database, và cách mọi thao tác ghi vẫn nằm trong tay bạn.
sidebar:
  order: 1
---

Manta là ứng dụng desktop native để làm việc với database, chạy trên Linux, macOS và Windows. Bạn và coding agent của bạn làm việc trên cùng một database trong một cửa sổ: terminal của agent nằm cạnh các bảng dữ liệu, và mọi thao tác ghi mà agent muốn thực hiện đều chờ bạn duyệt.

Manta viết bằng Rust với GPUI. Giao diện render bằng GPU và không dùng Electron.

## Cách làm việc cùng agent

1. Bạn mở một database trong Manta.
2. Bạn mở agent CLI mà bạn vẫn dùng ngay bên cạnh: Claude Code, Codex, Gemini CLI, OpenCode, Antigravity (`agy`), Cursor Agent, Aider, Goose, Devin, Pi, hoặc một profile CLI tùy chỉnh.
3. Manta cấp cho session đó một `manta` CLI và MCP server gắn với database, kèm hướng dẫn viết riêng cho engine của nó.
4. Agent đọc schema và chạy query. Bạn thấy cùng dữ liệu đó, và agent có thể mở bảng hoặc kết quả query thành tab cho bạn xem.
5. Khi agent muốn thay đổi dữ liệu, nó gửi câu lệnh kèm lý do. Bạn xem lại và quyết định.

Manta không ghi file session vào Git repository của bạn. Các file này nằm trong thư mục dữ liệu riêng của Manta và bị xóa khi session kết thúc.

## Mô hình an toàn tóm tắt

- **Một lối vào duy nhất.** Agent chỉ truy cập database qua `manta` CLI hoặc stdio server `manta mcp`. Cả hai nói chuyện với app đang chạy qua IPC cục bộ: Unix domain socket trên Linux và macOS, Named Pipe chỉ chủ sở hữu mới truy cập được trên Windows. Mỗi session có token riêng, gắn với một connection và một database.
- **Mọi câu lệnh đều được phân loại** trước khi tới driver: read, write, DDL, session switch hoặc không nhận diện được. SQL, MongoDB MQL và lệnh Redis CLI đều được phân loại.
- **Đọc thì chạy, ghi thì chờ.** Lệnh đọc chạy ngay. Lệnh ghi dừng lại trong ngăn approval (phê duyệt) cùng lý do của agent và phần preview tùy chọn, cho đến khi bạn bấm **Approve & Run**, **Edit & Run** hoặc **Reject**.
- **Mỗi connection một policy**: read-only, approval required (mặc định), hoặc auto-approve.

Xem chi tiết ở [Approval và access policy](../../guides/approvals/).

## Workspace

Mỗi database có một workspace gồm schema explorer, SQL editor, data grid sửa được với tính năng xem nhanh khóa ngoại, structure editor có preview DDL, trình xem `EXPLAIN`, ER diagram, so sánh schema và dữ liệu, và export. Command palette và phím tắt phủ khắp ứng dụng. Xem [Workspace](../../guides/workspace/).

## Engine

24 engine. Quan hệ: PostgreSQL, MySQL, MariaDB, SQL Server và SQLite. Phân tích: DuckDB, ClickHouse, Amazon Redshift, Apache Doris, StarRocks, QuestDB, Trino, Presto, Apache Druid, Apache Pinot, Snowflake, Google BigQuery, Databricks SQL và Amazon Athena. Document và key-value: MongoDB, Redis, Valkey, KeyDB và Dragonfly. Connection hỗ trợ SSH tunnel, TLS, và lưu secret trong keyring của hệ thống. Xem [Connection](../../guides/connections/).

## Giấy phép

Manta là phần mềm tự do mã nguồn mở theo giấy phép GNU Affero General Public License v3.0 trở lên. Tên "Manta" và logo được quản lý riêng theo chính sách nhãn hiệu của dự án.

## Tiếp theo

[Cài đặt Manta](../install/).
