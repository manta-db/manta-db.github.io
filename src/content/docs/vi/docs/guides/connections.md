---
title: Connection
description: Engine, SSH tunnel, TLS, secret trong keyring, sắp xếp connection, và nhập connection từ các client khác và thư mục dự án.
sidebar:
  order: 1
---

## Engine

| Engine | Port mặc định | Database mặc định |
|---|---|---|
| PostgreSQL | 5432 | `postgres` |
| MySQL | 3306 | không có |
| MariaDB | 3306 | không có |
| SQL Server | 1433 | `master` |
| ClickHouse | 8123 | `default` |
| MongoDB | 27017 | `test` |
| Redis | 6379 | `db0` |
| SQLite | file | `main` |
| DuckDB | file | `main` |

SQL engine được query bằng SQL, MongoDB bằng MQL (`db.<collection>.<op>(...)`), và Redis bằng lệnh Redis CLI. Câu lệnh của agent ở cả ba ngôn ngữ đều được phân loại. Xem [Approval và chính sách truy cập](../approvals/).

## Form connection

Form có tối đa bốn tab: **General**, **Tunnel**, **TLS** và **Safety**. Engine dạng server có đủ cả bốn. SQLite có General, Tunnel và Safety. DuckDB có General và Safety.

### General

- **Name** và **Environment** (`local`, `staging` hoặc `prod`). Environment quyết định màu của connection.
- **Connect by**: **Host** (host, port, database, username, password) hoặc **URL**.
- Với SQLite và DuckDB: **Database file**, kèm **Browse…**.
- **Group**, **Tags** (phân tách bằng dấu phẩy) và **Pin to Favorites**.

**Test connection** (kiểm tra kết nối) thử kết nối và báo thời gian round-trip. Nó dừng lại sau 20 giây.

### URL connection

Ở chế độ URL, Manta nhận các scheme sau: `postgres`, `postgresql`, `mysql`, `mariadb`, `mssql`, `sqlserver`, `clickhouse`, `clickhouses`, `mongodb`, `mongodb+srv`, `redis`, `rediss`, `sqlite:`, `file:` và `duckdb:`. Tiền tố `jdbc:` cũng được chấp nhận. Scheme phải khớp với engine bạn đã chọn; MySQL và MariaDB chấp nhận scheme của nhau.

TLS được bật bởi `sslmode=require`, `verify-ca` hoặc `verify-full`, bởi `ssl=true`, `usessl=true` hoặc `tls=true`, và bởi các scheme `clickhouses`, `rediss` và `mongodb+srv`.

Thiết lập SSH có thể đi kèm trong URL bằng `ssh=user@host:port`, hoặc bằng `sshhost`, `sshport`, `sshuser`, `sshpassword`, `sshkey` và `sshpassphrase`.

### Biến môi trường trong các trường

Host, username, database, đường dẫn file, SSH host, SSH user, đường dẫn SSH key, lệnh tunnel và SOCKS host sẽ mở rộng `$VAR`, `${VAR}` và `${VAR:-fallback}` khi Manta kết nối.

### Safety

- **Project repo path**: thư mục mà agent khởi động trong đó cho connection này. Nếu không đặt, agent khởi động trong một thư mục tạm (scratch). Xem [Agents](../agents/).
- **Read-only** và **Auto-approve AI writes**: policy truy cập. Cả hai tắt nghĩa là approval required, chế độ mặc định.
- **Agent query timeout (seconds)**: giới hạn thời gian cho lệnh đọc của agent. Mặc định 30, `0` nghĩa là không giới hạn.

## SSH tunnel

Trên tab **Tunnel**, chọn **Off**, **SSH** hoặc **Command**.

### SSH

- Xác thực: **Password**, **Private key** (kèm passphrase tùy chọn, ví dụ `~/.ssh/id_ed25519`) hoặc **SSH Agent**. SSH agent là `SSH_AUTH_SOCK` trên Linux và macOS, và là named pipe của OpenSSH hoặc Pageant trên Windows.
- **Connect via jump host (bastion)** thêm một bước nhảy với cách xác thực riêng.
- Bạn có thể lưu thiết lập thành một profile SSH tunnel để dùng lại.

Host key luôn được xác minh. Manta đọc `~/.ssh/known_hosts` mà không sửa nó và giữ file `known_hosts` riêng trong thư mục dữ liệu của mình. Lần đầu bạn kết nối tới một host chưa biết, Manta hiển thị fingerprint của key và hỏi bạn có tin tưởng nó không (**Trust & retry** trong form, **Trust and connect** từ sidebar). Nếu host key thay đổi, Manta từ chối kết nối và báo `SSH host key changed`.

:::note
Hỗ trợ các mục đã hash và mục dạng `[host]:port` trong `known_hosts`. Không hỗ trợ `@cert-authority`, `@revoked`, pattern wildcard và SSH host certificate.
:::

### Command

Chạy lệnh tunnel của riêng bạn, ví dụ:

```bash
kubectl port-forward svc/postgres {local_port}:5432
```

Placeholder: `{local_port}`, `{remote_host}`, `{remote_port}`. Các giá trị tương tự có trong biến môi trường `MANTA_LOCAL_PORT`, `MANTA_REMOTE_HOST` và `MANTA_REMOTE_PORT`. Các trường tùy chọn: **Fixed local port** và **Ready timeout (s)** (mặc định 15).

### SOCKS5

Khi tunnel ở **Off**, bạn vẫn có thể đặt **SOCKS5 Proxy Host** và port (mặc định 1080). Mỗi lúc chỉ một loại tunnel hoạt động.

## TLS

Trên tab **TLS**:

- **Encrypt with TLS** bật TLS.
- **CA certificate**, **Client certificate** và **Client key** là các file tùy chọn. Client certificate và key phải đi cùng nhau.
- **Accept invalid server certificates (insecure)** bỏ qua bước xác minh.

Manta xác minh dựa trên root certificate của hệ thống cộng với file CA của bạn. Mức hỗ trợ khác nhau theo engine:

| Engine | File CA | Client certificate |
|---|---|---|
| PostgreSQL, ClickHouse, Redis | Có | Có |
| MySQL, MariaDB | Có | Có |
| MongoDB | Có | Không |
| SQL Server | Không (luôn mã hóa, có tùy chọn tin tưởng certificate của server) | Không |

## Secret trong keyring hệ thống

Manta lưu secret trong keyring của OS (Keychain trên macOS, Credential Manager trên Windows, Secret Service trên Linux):

- mật khẩu database
- mật khẩu SSH và passphrase của key, cùng các giá trị tương ứng của jump host
- TLS client key (Manta đọc file PEM khi bạn lưu và lưu nội dung của nó)
- key SQLCipher

Bản thân danh sách connection, không kèm secret, được lưu thành `connections.json` trong thư mục config của Manta, chỉ bạn đọc được. Xóa một connection sẽ xóa mục keyring của nó.

### Credential profile

Thay vì lưu mật khẩu, connection có thể dùng một **Credential Profile**. Profile đọc mật khẩu từ biến môi trường, file, một lệnh, 1Password (`op read`) hoặc Vault (`vault kv get`). Quản lý profile từ **Tools → Credential & SSH Profiles…** trong Connection Hub.

### AWS RDS IAM

Với PostgreSQL, MySQL và MariaDB, đặt **AWS IAM Region** và **AWS Profile** để đăng nhập bằng IAM token ngắn hạn thay cho mật khẩu. Manta dùng AWS credential của bạn từ biến môi trường hoặc `~/.aws/credentials`, và chuyển sang `aws rds generate-db-auth-token` cho SSO và role được assume.

**Cloud Auth & AWS RDS Discovery…** trong command palette có thể liệt kê các instance RDS và Aurora của bạn bằng `aws rds describe-db-instances` và nhập chúng. Cùng hộp thoại đó có các preset tunnel cho Google Cloud SQL Auth Proxy, Cloudflare Access (`cloudflared access tcp`) và SOCKS5.

## Sắp xếp connection

- **Groups**: tạo, đổi tên, xóa và sắp xếp lại group, và kéo connection giữa các group. Xóa một group sẽ để các connection của nó ở trạng thái không thuộc group nào.
- **Tags**: tối đa 16 tag cho mỗi connection.
- **Favorites**: được ghim trong một mục riêng ở trên cùng.

Menu **Display** của sidebar đặt **Group by** (None, Group, Tag, Engine), **Sort** (Manual, Name A–Z), **Group order**, những gì **Show on row**, và **Favorites only**.

Tìm kiếm trong sidebar khớp theo tên, group, host, database, đường dẫn file, engine, environment và tag. Mọi từ bạn gõ đều phải khớp.

Click chuột phải vào một connection để có **Connect**, **Reconnect**, **Copy URL** (không kèm credential), **Duplicate**, **Add to Favorites**, **Move to group**, **Edit…** và **Delete…**.

## Nhập từ client khác

Mở **Import / Detect…** trong Connection Hub hoặc sidebar, hoặc chạy **Import Connections from Client…** từ command palette. Tab **From Database Client** đọc:

| Client | Những gì được đọc |
|---|---|
| TablePlus | `Connections.plist`. Mật khẩu không được nhập. |
| DBeaver | `data-sources.json`, và credential đã lưu khi DBeaver dùng key mặc định. Nếu có master password tùy chỉnh, bạn sẽ nhận cảnh báo thay vào đó. |
| DataGrip và các IDE JetBrains khác | `options/dataSources.xml` từ config của IDE, và `.idea/dataSources.xml` trong một dự án |
| Sequel Ace, Sequel Pro (macOS) | `Favorites.plist` |
| Beekeeper Studio | File `app.db` của nó (read-only, không đọc mật khẩu) hoặc một bản export JSON |
| Navicat | Một file export `.ncx`. Mật khẩu không được giải mã. |

Manta tìm ở vị trí mặc định của từng client và bạn cũng có thể chọn file bằng **Browse file…**. Việc nhập hỗ trợ PostgreSQL, MySQL, MariaDB và SQLite; các engine khác có thể bị bỏ qua vì không được hỗ trợ. Connection bạn đã có được đánh dấu **Already saved**, và connection thiếu mật khẩu hiển thị **Needs password**.

## Phát hiện từ thư mục dự án

Tab **Detect from Project** (hoặc **Detect Connections from Project Folder…** trong palette) quét một thư mục bạn chọn. Nó chỉ chạy khi bạn click **Scan**. Nó xem xét:

- file `.env*` (trừ `.example`, `.sample`, `.template`, `.dist` hoặc `.defaults`): URL database, key `DB_*` của Laravel, biến `PG*`, `POSTGRES_*` và `MYSQL_*`
- `docker-compose*.yml` và `compose*.yml`: image postgres, postgis, timescaledb, pgvector, mysql và mariadb
- `prisma/schema.prisma`
- `config/database.yml` của Rails
- file SQLite (`.sqlite`, `.sqlite3`, `.db`)

Việc quét đi sâu ba cấp thư mục và bỏ qua các thư mục như `.git`, `node_modules` và `target`. Connection được phát hiện nhận thư mục đó làm project repo path và group, cùng policy approval required.

## SQLCipher

Database SQLite được mã hóa cần một bản build có feature `sqlcipher`. Các gói phát hành dùng driver SQLite thường. Xem [Cài đặt](../../start/install/#build-với-sqlcipher). Trong bản build SQLCipher, nhập key vào trường **SQLCipher key** của form SQLite. Manta lưu key trong keyring. Nếu không có feature này, việc nhập key sẽ gây lỗi `encrypted databases need the sqlcipher feature`.
