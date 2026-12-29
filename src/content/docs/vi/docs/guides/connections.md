---
title: Connection
description: Engine, SSH tunnel, TLS, secret trong keyring, sắp xếp connection, và nhập connection từ các client khác và thư mục dự án.
sidebar:
  order: 1
---

Một connection là một endpoint database đã lưu, cùng policy mà agent phải tuân theo khi làm việc trên đó. Bạn tạo nó một lần, Manta lưu thiết lập vào một file config và lưu secret vào keyring của OS.

## Engine

| Engine | Nhóm trong picker | Port mặc định | Database mặc định | User khi để trống Username |
|---|---|---|---|---|
| SQLite | Relational | file | `main` | không áp dụng |
| PostgreSQL | Relational | 5432 | `postgres` | `postgres` |
| MySQL | Relational | 3306 | không có | `root` |
| MariaDB | Relational | 3306 | không có | `root` |
| SQL Server | Relational | 1433 | `master` | không có |
| DuckDB | Analytics | file | `main` | không áp dụng |
| ClickHouse | Analytics | 8123 | `default` | không có |
| Amazon Redshift | Analytics | 5439 | `dev` | `postgres` |
| Apache Doris | Analytics | 9030 | không có | `root` |
| StarRocks | Analytics | 9030 | không có | `root` |
| QuestDB | Analytics | 8812 | `qdb` | `admin` |
| Trino | Analytics | 8080 | không có | `manta` |
| Presto | Analytics | 8080 | không có | `manta` |
| Apache Druid | Analytics | 8888 | `druid` | không có |
| Apache Pinot | Analytics | 8099 | `default` | không có |
| Snowflake | Analytics | cloud | không có | không áp dụng |
| Google BigQuery | Analytics | cloud | không có | không áp dụng |
| Databricks SQL | Analytics | cloud | không có | không áp dụng |
| Amazon Athena | Analytics | cloud | không có | không áp dụng |
| MongoDB | Document & key-value | 27017 | `admin` | không có |
| Redis | Document & key-value | 6379 | `db0` | không có |
| Valkey | Document & key-value | 6379 | `db0` | không có |
| KeyDB | Document & key-value | 6379 | `db0` | không có |
| Dragonfly | Document & key-value | 6379 | `db0` | không có |

Database mặc định là database Manta mở khi để trống **Database**. Với Redis, Valkey, KeyDB và Dragonfly, **Database** nhận số thứ tự database, viết dạng `db3` hoặc `3`.

SQL engine được query bằng SQL, MongoDB bằng MQL (`db.<collection>.<op>(...)`), và Redis, Valkey, KeyDB, Dragonfly bằng lệnh Redis CLI. Câu lệnh của agent ở cả ba ngôn ngữ đều được phân loại. Xem [Approval và chính sách truy cập](/vi/docs/guides/approvals/).

## Tạo connection

Click **New Connection** trong Connection Hub, nút **+** trong sidebar, hoặc chạy **New Connection…** từ command palette.

1. Chọn engine. **Search engines…** khớp theo tên engine và các tên gọi phổ biến như `pg`, `psql`, `sqlite3`, `tsql`, `ch`, `mongo` hoặc `valkey`.
2. Điền form. Tiêu đề form là **New \<engine\> connection**.
3. Click **Test connection** để kiểm tra, rồi **Save**.

Khi sửa một connection, form có tiêu đề **Edit "\<name\>"** và nút lưu là **Save changes**. Không thể đổi engine sau khi đã tạo connection. Nút **Delete** nằm ở chân form sửa.

### Các tab

Form có tối đa bốn tab: **General**, **Tunnel**, **TLS** và **Safety**.

| Engine | Tab |
|---|---|
| Engine dạng server, như PostgreSQL, ClickHouse, Trino hoặc MongoDB | General, Tunnel, TLS, Safety |
| Snowflake, BigQuery, Databricks SQL, Athena | General, TLS, Safety |
| SQLite | General, Tunnel, Safety |
| DuckDB | General, Safety |

Dấu chấm trên một tab cho biết tính năng của tab đó đang bật, hoặc một trường trong tab có lỗi. Khi bạn lưu mà còn lỗi, form mở tab đầu tiên có lỗi.

### Kiểm tra hợp lệ

| Trường | Quy tắc | Thông báo |
|---|---|---|
| **Name** | Bắt buộc | `Name is required` |
| **Host** (engine dạng server) | Bắt buộc | `Host is required` |
| **Port** | Từ 1 đến 65535 | `Port must be 1-65535` |
| **Database file** (SQLite, DuckDB) | Bắt buộc | `Database file path is required` |
| **Agent query timeout (seconds)** | Số nguyên, từ `0` trở lên | `Agent query timeout must be a whole number of seconds (0 = no limit)` |

Các trường tunnel và TLS có quy tắc riêng, liệt kê trong từng phần bên dưới.

## Tab General

### Name và environment

- **Name**: hiển thị trong sidebar, trên tab và trên thẻ approval.
- **Environment**: `local` (mặc định), `staging` hoặc `prod`. Environment quyết định màu của connection ở mọi nơi nó xuất hiện. Database đích gắn `prod` cũng thay đổi cách [Compare & Sync](/vi/docs/guides/compare-sync/) yêu cầu xác nhận, và một connection `prod` đặt ở chế độ auto-approve sẽ hiện cảnh báo trên tab **Safety**.

### Engine dạng server: kết nối bằng Host hoặc URL

**Connect by** chuyển giữa hai cách nhập địa chỉ.

**Host** hiện các trường sau:

| Trường | Ghi chú |
|---|---|
| **Host** | Bắt buộc. Dùng được địa chỉ IPv6. |
| **Port** | Điền sẵn port mặc định của engine. |
| **Database** | Tùy chọn. Để trống nghĩa là dùng database mặc định của engine. |
| **Username** | Tùy chọn. Xem bảng ở trên cho giá trị thay thế. |
| **Password** | Tùy chọn. Được lưu trong keyring. |

Bên dưới các trường, một dòng **URL** chỉ đọc hiển thị địa chỉ dưới dạng URL, không kèm username và password.

**URL** nhận một URL connection và điền các trường từ đó. Khi chuyển từ Host sang URL, ô URL được điền sẵn từ các trường hiện tại. Xem [URL connection](#url-connection).

### Thiết lập riêng của engine

Một số engine dạng server có thêm ô trong tab General. Tất cả đều tùy chọn.

| Engine | Các ô |
|---|---|
| ClickHouse | **Native TCP port**, chỉ dùng để mở `clickhouse-client` |
| Amazon Redshift | **AWS Region**, **AWS Profile**, **Cluster identifier**, **Serverless workgroup**. Điền region cùng cluster hoặc workgroup để đăng nhập bằng IAM. |
| Trino, Presto | **Catalog**, **Schema**, **Bearer Token** |
| Apache Druid | **Bearer Token** |
| Apache Pinot | **Controller URL**, giúp Manta liệt kê bảng, và **Bearer Token** |
| MongoDB | **SRV DNS discovery (mongodb+srv)**, **Additional hosts**, **Auth source**, **Replica set**, **Read preference** |
| Redis, Valkey, KeyDB | **Topology**. Xem [Redis Sentinel, Cluster](#redis-sentinel-cluster). |
| Redis, Valkey, KeyDB, Dragonfly | **Key separator (optional)**, ký tự tách tên key thành thư mục. Mặc định là `:`. |

Trino, Presto, Druid và Pinot dùng bearer token nếu có, rồi tới username và password, cuối cùng là không đăng nhập.

### Redis Sentinel, Cluster

**Topology** cho biết các server phía sau connection phối hợp với nhau thế nào. Mặc định là **Standalone**.

| Topology | Engine | Cần điền |
|---|---|---|
| **Sentinel** | Redis, Valkey, KeyDB | **First Sentinel host**, **Sentinel port**, **Master name**, và các Sentinel còn lại trong **Other nodes (optional)** |
| **Cluster** | Redis, Valkey | **Host** và **Port** của một node, thêm node khác trong **Other nodes (optional)**. Manta tự tìm các node còn lại. |

- Với Sentinel, Manta tự tìm primary, và tìm primary mới sau failover mà không cần kết nối lại. Trước mỗi thay đổi, Manta hỏi Sentinel đâu là primary. Nếu server khác đã lên thay, Manta không gửi thay đổi đó và nhắc bạn refresh rồi thử lại.
- Cluster chỉ có database 0, và không dùng được với SSH tunnel hay proxy. Các dòng có key nằm ở slot khác nhau không lưu chung một lần được.
- Quanh lúc failover, chính các server có thể làm mất những thay đổi đã xác nhận.

### Engine cloud

Snowflake, BigQuery, Databricks SQL và Athena không có host và port để điền. Chọn cách đăng nhập, rồi điền các ô mà cách đó hiện ra.

| Engine | Luôn cần | Cách đăng nhập |
|---|---|---|
| Snowflake | **Account** | **Key-Pair (RSA JWT)**, **Programmatic Access Token (PAT)**, **Browser SSO (ExternalBrowser)**, **OAuth 2.0 (PKCE)**, **Password (Legacy)** |
| Google BigQuery | **Project ID** | **Service Account JSON**, **Google Application Default Credentials (ADC)**, **Google OAuth 2.0 (Browser PKCE)** |
| Databricks SQL | **Workspace Host**, **HTTP Path** | **Personal Access Token (PAT)**, **OAuth 2.0 Service Principal (M2M)**, **OAuth 2.0 User-to-Machine (Browser PKCE)** |
| Amazon Athena | **AWS Region**, **Workgroup** | **AWS Profile**, **Environment Variables**, **Static Access Keys**, **AWS CLI SSO / Credential Process** |

Các cách dùng trình duyệt sẽ mở trình duyệt mặc định và quay lại Manta khi bạn đăng nhập xong. Token, private key và service account JSON được lưu trong keyring.

- Trên BigQuery, **Max Bytes Billed (optional)** giới hạn lượng dữ liệu một query được quét. Duyệt bảng chỉ đọc các dòng, không chạy query.
- Trên Athena, đặt **S3 Output Location** nếu workgroup chưa có.
- Các engine này không có tab Tunnel.

### Engine dạng file: SQLite và DuckDB

- **Database file**: đường dẫn tới file, kèm **Browse…** để chọn. Bắt buộc.
- **SQLCipher key** (chỉ SQLite): tùy chọn. Xem [SQLCipher](#sqlcipher).

Nếu file chưa tồn tại, **Test connection** báo `File not found — it will be created when you first connect`.

### Credential Profile và AWS IAM

Với engine dạng server, tab General còn có:

- **Credential Profile (overrides password)**: chọn một profile đã lưu, hoặc **None**. Khi đã chọn profile, mật khẩu lấy từ profile thay vì từ trường **Password**. Xem [Credential profile](#credential-profile).
- **AWS IAM Region (optional)** và **AWS Profile** (chỉ PostgreSQL, MySQL và MariaDB). Xem [AWS RDS IAM](#aws-rds-iam).

### Group, tag và favorite

- **Group**: dropdown gồm các group của bạn, **None**, và **New group…** (biến trường này thành ô nhập tên group mới).
- **Tags**: phân tách bằng dấu phẩy. Xem [Tag](#tag) cho các giới hạn.
- **Pin to Favorites**: hiển thị connection trong mục **Favorites** ở đầu sidebar.

## URL connection

Ô URL nhận các scheme sau. Scheme phải khớp với engine bạn đã chọn. MySQL và MariaDB chấp nhận scheme của nhau; Redis, Valkey, KeyDB và Dragonfly cũng vậy.

| Engine | Scheme |
|---|---|
| PostgreSQL | `postgres://`, `postgresql://` |
| MySQL, MariaDB | `mysql://`, `mariadb://` |
| SQL Server | `mssql://`, `sqlserver://` |
| ClickHouse | `clickhouse://`, `clickhouses://` |
| Amazon Redshift | `redshift://`, `redshifts://` |
| Apache Doris, StarRocks | `doris://`, `starrocks://` |
| QuestDB | `questdb://` |
| Trino, Presto | `trino://`, `trinos://`, `presto://`, `prestos://` |
| Apache Druid, Apache Pinot | `druid://`, `druids://`, `pinot://`, `pinots://` |
| Snowflake | `snowflake://` |
| Google BigQuery | `bigquery://`, `bq://` |
| Databricks SQL, Amazon Athena | `databricks://`, `athena://` |
| MongoDB | `mongodb://`, `mongodb+srv://` |
| Redis | `redis://`, `rediss://` |
| Valkey, KeyDB, Dragonfly | `valkey://`, `valkeys://`, `keydb://`, `keydbs://`, `dragonfly://`, `dragonflys://` |

Tiền tố `jdbc:` được bỏ qua. Scheme có thể kết thúc bằng `+ssh`, ví dụ `postgres+ssh://`, để bật SSH tunnel.

Những gì Manta đọc từ URL:

- **Host**, **Port**, **Database**, **Username** và **Password**, đã giải mã percent-encoding. Phần nào URL không có sẽ được đặt lại: port về mặc định của engine và database thành trống.
- `user` hoặc `username`, và `password` trong query string, khi URL không có credential trước dấu `@`.
- **TLS** được bật bởi `sslmode=require`, `sslmode=verify-ca` hoặc `sslmode=verify-full`, bởi `ssl`, `usessl` hoặc `tls` bằng `true` hoặc `1`, và bởi các scheme kết thúc bằng `s` như `clickhouses`, `rediss` và `trinos`, cùng `mongodb+srv`. URL không bao giờ tắt TLS.
- Thiết lập **SSH tunnel**, đồng thời chuyển tab Tunnel sang **SSH**:

| Tham số | Đặt giá trị cho |
|---|---|
| `ssh=user@host:port` | SSH username, host và port trong một giá trị. Dùng `[host]:port` cho IPv6. |
| `sshhost`, `ssh_host` | SSH host |
| `sshport`, `ssh_port` | SSH port |
| `sshuser`, `ssh_user`, `sshusername`, `ssh_username` | SSH username |
| `sshpassword`, `ssh_password` | SSH password, và chọn xác thực bằng password |
| `sshkey`, `ssh_key`, `sshkeypath`, `ssh_key_path` | Đường dẫn private key, và chọn xác thực bằng key |
| `sshpassphrase`, `ssh_passphrase` | Passphrase của key |

Các tham số query khác bị bỏ qua.

Khi URL chưa đọc được, **Save** và **Test connection** sẽ chờ. Ô URL hiển thị lý do:

| Thông báo | Nguyên nhân |
|---|---|
| `Not a connection URL (e.g. postgres://user@host:5432/db)` | Không có scheme, hoặc không có `//` sau scheme |
| `“<scheme>” URLs are not supported — ...` | Scheme mà Manta không biết |
| `Not a <engine> URL (<scheme>://…)` | Scheme của engine khác với engine của form |
| `Port must be 1-65535` | Port bằng 0, không phải số, hoặc vượt giới hạn (kể cả `sshport`) |

Nội dung lỗi không bao giờ lặp lại URL, nên mật khẩu trong URL không bị hiển thị.

## Biến môi trường trong các trường

Các trường sau mở rộng `$VAR`, `${VAR}` và `${VAR:-fallback}` từ môi trường của Manta mỗi lần kết nối:

- host, username và database
- đường dẫn file database
- SSH host, SSH username và đường dẫn private key
- jump host và jump username
- lệnh tunnel
- SOCKS5 host

`$$` cho ra ký tự `$`. Biến chưa được đặt và không có fallback sẽ giữ nguyên như đã gõ. Với `${VAR:-fallback}`, biến rỗng cũng dùng fallback.

## Tab Tunnel

Chọn **Off**, **SSH** hoặc **Command**. Mỗi lúc chỉ một tunnel hoạt động.

### Off

Khi tunnel tắt, bạn vẫn có thể đi qua:

- **Reusable SSH Tunnel Profile**: một SSH profile đã lưu, hoặc **None**. Xem [SSH tunnel profile](#ssh-tunnel-profile). Nếu chưa có profile nào, tab hiển thị `SSH Tunnel Profiles: none saved yet (manage in Hub → Tools → Profiles…)`.
- **SOCKS5 Proxy Host (optional)** và **SOCKS5 Port** (mặc định 1080), hiện khi chưa chọn SSH profile.

### SSH

| Trường | Mặc định | Bắt buộc |
|---|---|---|
| **SSH host** | | Có |
| **Port** | 22 | Có, từ 1 đến 65535 |
| **SSH username** | | Có |
| Xác thực | **Password** | Một trong **Password**, **Private key**, **SSH Agent** |

Các cách xác thực:

- **Password**: **SSH password**, lưu trong keyring.
- **Private key**: **Private key path** (bắt buộc, ví dụ `~/.ssh/id_ed25519`; dấu `~` ở đầu được mở rộng) và **Key passphrase** (tùy chọn, lưu trong keyring).
- **SSH Agent**: dùng các key đã nạp trong agent đang chạy. Trên Linux và macOS đó là agent tại `SSH_AUTH_SOCK`. Trên Windows, Manta thử pipe của OpenSSH agent trước, rồi tới Pageant.

Thông báo kiểm tra hợp lệ: `SSH host is required`, `SSH port must be 1-65535`, `SSH username is required`, `Private key path is required`.

#### Jump host

Bật **Connect via jump host (bastion)** để thêm một bước nhảy. Manta kết nối tới jump host trước, rồi đi qua đó tới SSH host. Jump host có các trường riêng:

| Trường | Mặc định |
|---|---|
| **Jump host** | bắt buộc |
| **Port** | 22 |
| **Jump username** | bắt buộc |
| Xác thực | **Password**, **Private key** hoặc **SSH Agent** |
| **Jump password** | với xác thực bằng password |
| **Jump private key path** và **Jump key passphrase** | với xác thực bằng key |

Chỉ hỗ trợ một jump host.

#### Host key

Manta luôn xác minh host key của SSH server, cho cả jump host lẫn SSH host.

- Manta đọc `~/.ssh/known_hosts` và không bao giờ ghi vào đó.
- Manta giữ file `known_hosts` riêng trong thư mục dữ liệu của mình, nơi thêm các key bạn tin tưởng.
- Hỗ trợ mục thường, mục dạng `[host]:port` và mục đã hash. Không hỗ trợ marker `@cert-authority` và `@revoked`, pattern wildcard và SSH host certificate. Dòng Manta không đọc được sẽ bị bỏ qua.

Lần đầu bạn tới một host chưa biết, Manta hiển thị fingerprint SHA256 của key: `Unknown SSH host key <host>:<port> (<fingerprint>)`. Click **Trust & retry** trong form, hoặc **Trust and connect** khi kết nối từ sidebar hay một workspace. Nếu key của một host đã biết thay đổi, Manta từ chối kết nối và báo `SSH host key changed for <host>:<port>`.

### Command

Chạy chương trình tunnel của riêng bạn trước khi kết nối, ví dụ:

```bash
kubectl port-forward svc/postgres {local_port}:5432
```

| Trường | Mặc định | Ghi chú |
|---|---|---|
| **Tunnel command** | | Bắt buộc. Chạy bằng `sh -c` trên Linux và macOS, `cmd /C` trên Windows. |
| **Fixed local port (optional)** | **Auto (uses {local_port})** | Để trống để Manta tự chọn một port còn trống. |
| **Ready timeout (s)** | 15 | Tối thiểu 1. |

Placeholder trong lệnh: `{local_port}`, `{remote_host}` và `{remote_port}`. Remote host và port là **Host** và **Port** của connection. Các giá trị tương tự có trong biến môi trường `MANTA_LOCAL_PORT`, `MANTA_REMOTE_HOST` và `MANTA_REMOTE_PORT`.

Nếu không đặt fixed local port, lệnh phải dùng `{local_port}` hoặc `MANTA_LOCAL_PORT`, nếu không form báo `Include {local_port} in the command or set a fixed local port`.

Manta chờ tới khi local port nhận kết nối TCP. Nếu lệnh thoát trước, kết nối thất bại với `tunnel command exited (...)` kèm phần đầu output lỗi của lệnh. Lệnh bị dừng khi connection đóng.

Các thông báo kiểm tra hợp lệ khác: `Tunnel command is required`, `Local port must be 1-65535`, `Ready timeout must be at least 1 second`.

## Tab TLS

| Điều khiển | Mặc định | Ghi chú |
|---|---|---|
| **Encrypt with TLS** | Tắt | Bật TLS. URL có tham số TLS cũng bật nó. |
| **CA certificate** | trống | Đường dẫn tùy chọn tới file CA dạng PEM. |
| **Client certificate** | trống | Đường dẫn tùy chọn, cho mutual TLS. |
| **Client key** | trống | Đường dẫn tùy chọn tới private key dạng PEM, cho mutual TLS. |
| **Accept invalid server certificates (insecure)** | Tắt | Bỏ qua bước kiểm tra certificate của server. |

Client certificate và client key phải đi cùng nhau. Thiếu một trong hai, form báo `Client key is required with a client certificate` hoặc `Client certificate is required with a client key`. Dấu `~` ở đầu các đường dẫn được mở rộng.

Manta đọc file client key khi bạn lưu và lưu nội dung của nó vào keyring, không lưu đường dẫn. Khi sửa connection sau đó, trường **Client key** để trống và hiển thị `(unchanged)`. Nếu không đọc được file, việc lưu thất bại với `Cannot read client key <path>: ...`.

Certificate của server được kiểm tra dựa trên root certificate của hệ thống cộng với file CA của bạn. **Accept invalid server certificates** cho qua certificate hết hạn, tự ký và sai host. Chỉ dùng cho server local hoặc server phát triển.

Mức hỗ trợ khác nhau theo engine:

| Engine | File CA | Client certificate | Chấp nhận certificate không hợp lệ |
|---|---|---|---|
| PostgreSQL | Có | Có | Có |
| MySQL, MariaDB | Có | Có | Có |
| ClickHouse | Có | Có | Có |
| Redis, Valkey, KeyDB, Dragonfly | Có | Có | Có |
| Trino, Presto, Druid, Pinot và các engine cloud | Có | Có | Có |
| MongoDB | Có | Có, certificate và khóa nằm chung một file PEM | Có |
| SQL Server | Không | Không | Có, dưới dạng "tin tưởng certificate của server" |

Trên SQL Server, bật TLS nghĩa là bắt buộc mã hóa. Tắt TLS nghĩa là không dùng mã hóa.

## Tab Safety

| Điều khiển | Mặc định | Ghi chú |
|---|---|---|
| **Project repo path** | không có | Thư mục agent khởi động trong đó cho connection này. **Choose…** mở hộp chọn thư mục và **Clear** xóa nó. Bạn cũng có thể gõ đường dẫn. Nếu không đặt, agent khởi động trong một thư mục tạm (scratch). Xem [Agents](/vi/docs/guides/agents/). |
| **Read-only** | Tắt | Chặn mọi lệnh ghi, của agent và của bạn. |
| **Auto-approve AI writes** | Tắt | Lệnh ghi của agent chạy mà không hỏi. |
| **Agent query timeout (seconds)** | 30 | Giới hạn thời gian cho lệnh đọc của agent. `0` nghĩa là không giới hạn. |

Hai switch loại trừ nhau. Cả hai tắt nghĩa là approval required, chế độ mặc định. Khi environment là `prod` và auto-approve bật, tab hiển thị `Warning: this is a prod connection. AI agents will be able to write to it without asking for approval.` Xem [Approval và chính sách truy cập](/vi/docs/guides/approvals/) để biết từng chế độ làm gì.

## Test connection

**Test connection** mở một kết nối mới bằng các giá trị trong form, kể cả tunnel, rồi đóng lại. Nó không lưu gì cả.

| Kết quả | Hiển thị |
|---|---|
| Kết nối được | `✓ Connected · <time> ms` (`<1 ms` khi dưới một mili giây) |
| Engine dạng file, file không tồn tại | `File not found — it will be created when you first connect` |
| SSH host key chưa biết | Fingerprint và **Trust & retry** |
| Lỗi | Thông báo lỗi |
| Không có phản hồi trong 20 giây | `timed out after 20 s` |

Trong lúc chạy, chân form hiển thị `Testing…`. Mọi chỉnh sửa trên form sẽ xóa kết quả gần nhất.

## Secret trong keyring hệ thống

Manta lưu secret trong keyring của OS dưới service name `manta`, mỗi connection một mục:

| OS | Keyring |
|---|---|
| macOS | Keychain |
| Windows | Credential Manager |
| Linux | Secret Service (ví dụ GNOME Keyring hoặc KWallet) |

Những gì được lưu trong keyring:

- mật khẩu database
- mật khẩu SSH và passphrase của key, cùng các giá trị tương ứng của jump host
- TLS client key (nội dung PEM)
- key SQLCipher

Bản thân danh sách connection, không kèm secret, được lưu thành `connections.json` trong thư mục config của Manta: `~/.config/manta/` trên Linux, `~/Library/Application Support/manta/` trên macOS và `%APPDATA%\manta\` trên Windows. Trên Linux và macOS chỉ bạn đọc được file này.

Khi sửa một connection, secret đã lưu hiển thị `(unchanged)`. Để trống để giữ nguyên, gõ giá trị mới để thay, hoặc click **Clear** để xóa khi lưu. **Duplicate** sao chép secret sang một mục keyring mới. Xóa một connection sẽ xóa mục keyring của nó.

## Credential profile và SSH profile

Profile là thiết lập dùng lại được, chia sẻ cho nhiều connection. Mở bằng **Tools → Credential & SSH Profiles…** trong Connection Hub, **Profiles…** khi hub còn trống, hoặc **Credential & SSH Tunnel Profiles…** trong command palette. Profile được lưu trong `profiles.json` trong thư mục config của Manta.

### Credential profile

Credential profile cho Manta biết đọc mật khẩu từ đâu khi kết nối, thay vì lưu mật khẩu:

| Nguồn | Giá trị | Ví dụ |
|---|---|---|
| **Env Var** | Tên biến môi trường | `DB_PASSWORD` |
| **File** | Đường dẫn file secret | `/run/secrets/db_password` |
| **Command** | Lệnh shell; output của lệnh là mật khẩu | `aws ssm get-parameter --name /prod/db --query Parameter.Value --output text` |
| **1Password** | Secret reference của 1Password, đọc bằng `op read` | `op://Engineering/Prod DB/password` |
| **Vault** | Đường dẫn secret trong Vault, đọc bằng `vault kv get`, kèm **Vault field** (mặc định `password`) | `secret/data/prod/db` |

**Test** kiểm tra một profile. Xóa một profile mà connection vẫn đang dùng sẽ hỏi `Used by <n> connection(s). Delete anyway?`.

### SSH tunnel profile

SSH tunnel profile gồm **Profile name**, **SSH host**, **Port**, **SSH username**, và **Private key path (optional)** hoặc **Authenticate with SSH Agent**. Chọn nó trên tab Tunnel của connection khi tunnel đặt ở **Off**.

## AWS RDS IAM

Với PostgreSQL, MySQL và MariaDB, đặt **AWS IAM Region (optional)** để đăng nhập bằng IAM token ngắn hạn thay cho mật khẩu. **AWS Profile** chọn AWS profile. Mỗi token có hiệu lực 15 phút.

Manta tự ký token từ biến môi trường AWS hoặc `~/.aws/credentials`. Với profile SSO và role được assume, Manta chuyển sang `aws rds generate-db-auth-token`.

**Cloud / RDS Discovery…** trong menu **Tools** của hub, hoặc **Cloud Auth & AWS RDS Discovery…** trong palette, có hai tab:

- **AWS RDS & IAM**: **Discover RDS / Aurora** liệt kê các instance của bạn bằng `aws rds describe-db-instances` theo **AWS CLI profile** và **AWS region**, rồi **Import Selected** lưu chúng. Instance bạn đã có được đánh dấu **Exists**. **Enable AWS IAM SigV4 token auth for IAM-enabled instances** bật đăng nhập IAM cho các instance hỗ trợ. Cần cài AWS CLI và đã đăng nhập.
- **Cloud SQL · Cloudflare · SOCKS5**: tạo connection với preset tunnel cho Google Cloud SQL Auth Proxy, Cloudflare Access (`cloudflared access tcp`) hoặc một SOCKS5 proxy. Connection tạo ở đây được đưa vào group tên `Cloud SQL`, `Cloudflare Access` hoặc `SOCKS5`.

## Sắp xếp connection

### Group

- Tạo group bằng **New group** trong menu **Connection options** của sidebar, hoặc **New group…** trong dropdown **Group** của form.
- Click chuột phải vào tiêu đề group để có **Rename…**, **New connection in group** và **Delete group**.
- Kéo group để sắp xếp lại, và kéo connection giữa các group.
- Tên group là duy nhất, không phân biệt hoa thường. Đổi tên một group thành tên của group khác sẽ gộp hai group.
- Xóa một group sẽ để các connection của nó ở trạng thái không thuộc group nào.

### Tag

Tag là văn bản tự do, nhập phân tách bằng dấu phẩy. Manta cắt khoảng trắng, bỏ tag trùng (không phân biệt hoa thường), giữ tối đa 16 tag cho mỗi connection, và cắt mỗi tag còn 48 ký tự.

### Favorite

**Pin to Favorites** trong form, hoặc **Add to Favorites** trong menu chuột phải, hiển thị connection trong mục **Favorites** riêng ở trên cùng. **Remove from Favorites** bỏ nó ra.

### Tùy chọn hiển thị

Menu **Display** của sidebar đặt:

| Tùy chọn | Lựa chọn |
|---|---|
| **Group by** | **None**, **Group**, **Tag**, **Engine** |
| **Sort** | **Manual**, **Name A–Z** |
| **Group order** | **Manual**, **Name A–Z** (hiện khi nhóm theo **Group**) |
| **Show on row** | **Group**, **Tags** |
| **Favorites only** | Bật hoặc tắt |

Mỗi dòng hiển thị tối đa hai tag. Phần còn lại được gộp lại.

### Tìm kiếm

Tìm kiếm trong sidebar khớp theo tên, group, host, database, đường dẫn file, tên và badge của engine, environment và tag. Mọi từ bạn gõ đều phải khớp, không phân biệt hoa thường. **Clear filters** xóa ô tìm kiếm và tắt **Favorites only**.

### Menu connection

Click chuột phải vào một connection để có:

| Mục | Tác dụng |
|---|---|
| **Connect** | Mở connection. |
| **Reconnect** | Đóng rồi mở lại. |
| **Copy URL** | Sao chép địa chỉ dưới dạng URL không kèm credential, hoặc đường dẫn file với SQLite và DuckDB. |
| **Duplicate** | Sao chép connection cùng secret của nó thành "\<name\> copy", đặt ngay sau bản gốc. |
| **Add to Favorites** / **Remove from Favorites** | Ghim hoặc bỏ ghim. |
| **Move to group** | Chuyển sang một group, hoặc **Ungrouped**. |
| **Edit…** | Mở form. |
| **Delete…** | Xóa sau khi xác nhận. |

## Nhập từ client khác

Mở **Import / Detect…** trong Connection Hub hoặc sidebar, hoặc chạy **Import Connections from Client…** từ command palette. Tab **From Database Client** đọc:

| Client | Những gì được đọc | Vị trí mặc định được quét |
|---|---|---|
| TablePlus | `Connections.plist`. Mật khẩu không được nhập. | macOS, Linux và Windows |
| DBeaver | `data-sources.json`, và credential đã lưu khi DBeaver dùng key mặc định. Nếu có master password tùy chỉnh, bạn nhận cảnh báo thay vào đó. | macOS, Linux và Windows |
| DataGrip và các IDE JetBrains khác | `options/dataSources.xml` từ config của IDE, và `.idea/dataSources.xml` trong một dự án | Thư mục config JetBrains |
| Sequel Ace, Sequel Pro (macOS) | `Favorites.plist` | macOS |
| Beekeeper Studio | File `app.db` của nó (read-only, không đọc mật khẩu) hoặc một bản export JSON | macOS, Linux và Windows |
| Navicat | Một file export `.ncx`. Mật khẩu không được giải mã. | không có, dùng **Browse file…** |

Khi hộp thoại mở, Manta quét vị trí mặc định của mọi client. **Browse file…** chọn một file ở nơi khác. Nếu không tìm thấy gì, hộp thoại báo như vậy và gợi ý chọn một file export.

Những gì được nhập:

- Chỉ connection PostgreSQL, MySQL, MariaDB và SQLite. Các engine khác bị bỏ qua, và hộp thoại cho biết số lượng bằng `Skipped <n> unsupported or incomplete ...`. Database SQLite in-memory bị bỏ qua.
- Thiết lập SSH tunnel từ DBeaver, DataGrip và Sequel Ace/Pro.
- TLS, nếu client đã bật. Client certificate không được nhập. Bạn nhận cảnh báo `<name>: TLS client certificate skipped — select the client certificate and key in Edit to enable mTLS`.
- Với TablePlus và DBeaver, environment được đoán từ nhãn trong client: chứa `prod` thành `prod`; `stag`, `test`, `qa` hoặc `uat` thành `staging`; còn lại là `local`. Connection từ các client khác là `local`.

Mọi connection được nhập đều có policy approval required. Connection bạn đã có được đánh dấu **Already saved**, và connection thiếu mật khẩu hiển thị **Needs password**. Dùng **Select all** hoặc **Select none**, đặt **Group:** tùy chọn cho toàn bộ lần nhập, rồi click **Import \<n\> connections**.

## Phát hiện từ thư mục dự án

Tab **Detect from Project**, hoặc **Detect Connections from Project Folder…** trong palette, quét một thư mục bạn chọn. Nó chỉ chạy khi bạn click **Scan**. Nó đọc:

| Nguồn | Những gì tìm được |
|---|---|
| File `.env` và `.env.*` | URL database, key `DB_*` của Laravel, và biến `PG*`, `POSTGRES_*` và `MYSQL_*` |
| `docker-compose*.yml`, `compose*.yml` | Service dùng image `postgres`, `postgis`, `timescaledb`, `pgvector`, `mysql` và `mariadb` |
| `prisma/schema.prisma` | URL của datasource, kể cả tham chiếu `env("...")` được lấy từ các file `.env` |
| `config/database.yml` của Rails | Các section `production`, `prod`, `staging`, `development`, `dev` và `test` |
| File SQLite | File `.sqlite`, `.sqlite3` và `.db` thực sự là SQLite |

Quy tắc:

- File `.env` kết thúc bằng `.example`, `.sample`, `.template`, `.dist` hoặc `.defaults` bị bỏ qua.
- Environment lấy từ tên file hoặc tên section. Tên file `.env` chứa `prod` cho `prod`, chứa `stag` cho `staging`, còn lại là `local`. Trong `database.yml`, `production` và `prod` cho `prod`, `staging` cho `staging`, và `development`, `dev` và `test` cho `local`.
- Việc quét đi sâu ba cấp thư mục, đọc file config tối đa 512 KB, và trả về tối đa 100 connection.
- Bỏ qua `.git`, `node_modules`, `target`, `dist`, `build`, `.next`, `.nuxt`, `vendor`, `.venv`, `venv`, `__pycache__`, `.cache`, `.cargo`, `coverage` và `out`.
- Cùng một database tìm thấy trong nhiều file chỉ được liệt kê một lần.

Connection được phát hiện nhận thư mục đó làm project repo path, tên thư mục làm group, cùng policy approval required.

## SQLCipher

Database SQLite được mã hóa cần một bản build có feature `sqlcipher`. Các gói phát hành dùng driver SQLite thường. Xem [Cài đặt](/vi/docs/start/install/#build-với-sqlcipher). Trong bản build SQLCipher, nhập key vào trường **SQLCipher key** của form SQLite. Manta lưu key trong keyring. Nếu không có feature này, việc nhập key sẽ gây lỗi `` encrypted databases need the `sqlcipher` feature ``.
