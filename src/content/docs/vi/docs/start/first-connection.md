---
title: Connection đầu tiên
description: Thêm một connection, mở database và mở agent ngay bên cạnh.
sidebar:
  order: 3
---

## Thêm connection

1. Bấm **New Connection** trong Connection Hub, hoặc nút **+** ở sidebar, hoặc chạy **New Connection…** từ command palette (`Ctrl+K`).
2. Chọn engine. Gõ vào ô **Search engines…** để lọc, rồi bấm **Next ›**.
3. Điền tab **General**.
4. Bấm **Test connection**. Connection hoạt động sẽ hiện `✓ Connected` kèm thời gian phản hồi.
5. Bấm **Save**.

### Engine

| Nhóm | Engine |
|---|---|
| Relational | SQLite, PostgreSQL, MySQL, MariaDB, SQL Server |
| Analytics | DuckDB, ClickHouse, Amazon Redshift, Apache Doris, StarRocks, QuestDB, Trino, Presto, Apache Druid, Apache Pinot, Snowflake, Google BigQuery, Databricks SQL, Amazon Athena |
| Document và key-value | MongoDB, Redis, Valkey, KeyDB, Dragonfly |

### Engine dạng server

Nhập **Host**, **Port**, **Database** (tùy chọn), **Username** và **Password**. Chuyển **Connect by** sang **URL** để dán connection string, ví dụ:

```text
postgres://app@db.internal:5432/orders?sslmode=require
```

Port mặc định:

| Engine | Port |
|---|---|
| PostgreSQL | 5432 |
| MySQL, MariaDB | 3306 |
| SQL Server | 1433 |
| ClickHouse | 8123 |
| Amazon Redshift | 5439 |
| Apache Doris, StarRocks | 9030 |
| QuestDB | 8812 |
| Trino, Presto | 8080 |
| Apache Druid | 8888 |
| Apache Pinot | 8099 |
| MongoDB | 27017 |
| Redis, Valkey, KeyDB, Dragonfly | 6379 |

### Engine cloud

Snowflake, BigQuery, Databricks SQL và Athena hỏi account hoặc project thay cho host. Chọn cách đăng nhập, ví dụ qua trình duyệt hoặc bằng access token. Xem [Engine cloud](/vi/docs/guides/connections/#engine-cloud).

### Engine dạng file

Với SQLite và DuckDB, chọn **Database file** bằng nút **Browse…**. Nếu file chưa tồn tại, Manta tạo nó khi kết nối lần đầu.

### Môi trường và an toàn

Đặt **Environment** là `local`, `staging` hoặc `prod`. Tag này quyết định màu của connection trong sidebar.

Ở tab **Safety**, chọn cách xử lý lệnh ghi của agent. Mặc định là approval required: mọi lệnh ghi của agent được gửi cho bạn duyệt. Xem [Approval và access policy](../../guides/approvals/).

Password và các secret khác được lưu trong keyring của hệ thống, không nằm trong file cấu hình. SSH tunnel và TLS nằm ở tab **Tunnel** và **TLS**. Xem [Connection](../../guides/connections/).

## Mở database

Bấm vào connection trong sidebar để kết nối. Các database của nó hiện ra bên dưới. Bấm vào một database để mở. Mỗi database đang mở có workspace riêng với các tab cho bảng, query và agent.

Từ menu **⋯** của database, bạn có thể mở **New Query**, **View ER Diagram** và các công cụ khác mô tả trong [Workspace](../../guides/workspace/).

## Mở agent bên cạnh

1. Cài một agent CLI, ví dụ Claude Code (`claude`) hoặc Codex (`codex`), sao cho nó nằm trong `PATH`.
2. Khi database đang mở, bấm **+** ở hàng tab và chọn agent.

Agent khởi động trong một tab terminal cạnh các bảng của bạn. Manta cấp cho nó `manta` CLI và MCP server gắn với database này, kèm hướng dẫn cho engine. Thử hỏi:

```text
Look at the schema and tell me which tables reference users.
```

Lệnh đọc của agent chạy ngay. Khi agent muốn thay đổi dữ liệu, một thẻ **Write approval** hiện ra với câu lệnh và lý do của agent. Bấm **Approve & Run**, **Edit & Run** hoặc **Reject**.

Tiếp theo: [Agent](../../guides/agents/) và [Approval và access policy](../../guides/approvals/).
