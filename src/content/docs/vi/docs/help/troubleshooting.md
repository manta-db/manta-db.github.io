---
title: Khắc phục sự cố
description: Các thông báo lỗi của ứng dụng Manta và manta CLI, nguyên nhân và cách khắc phục.
sidebar:
  order: 1
---

Trang này liệt kê các vấn đề theo từng mảng. Mỗi mục trích nguyên văn thông báo mà Manta hoặc `manta` CLI in ra, giải thích nguyên nhân và đưa ra các bước khắc phục. Phần trong `<ngoặc nhọn>` là giá trị thay đổi theo từng trường hợp, ví dụ tên host hoặc lỗi từ hệ điều hành.

## Trước khi bắt đầu

### Xem thông báo của Manta

Một số vấn đề chỉ được báo ra standard error. Hãy chạy `manta-app` từ terminal để xem chúng. Mỗi dòng bắt đầu bằng `manta:`, ví dụ `manta: agent bridge unavailable: <reason>`.

### Nơi Manta lưu file

Settings → **Data** → **Where Manta keeps things** liệt kê đường dẫn chính xác trên máy bạn, mỗi dòng có nút **Copy**. Mặc định là:

| OS | Thư mục dữ liệu | Thư mục config |
|---|---|---|
| Linux | `~/.local/share/manta` | `~/.config/manta` |
| macOS | `~/Library/Application Support/manta` | `~/Library/Application Support/manta` |
| Windows | `%APPDATA%\manta` | `%APPDATA%\manta` |

Thư mục dữ liệu chứa các thư mục session của agent (`sessions/`), các tài khoản agent đã thêm (`accounts/`), file `known_hosts` SSH riêng của Manta và token MCP. Thư mục config chứa `connections.json` và `ui.json`.

### Exit code của manta CLI

Agent, script và luồng approval đều dựa vào các code này:

| Code | Ý nghĩa |
|---|---|
| `0` | OK, hoặc lệnh ghi đã được thực thi. `manta help` cũng thoát với `0`. |
| `1` | Lỗi, bị policy chặn, hoặc lệnh ghi đã được duyệt nhưng thất bại. Chạy `manta` không kèm lệnh cũng thoát với `1`. |
| `2` | Bị người duyệt từ chối. |
| `3` | Vẫn đang chờ. Chạy `manta wait <id>`. |
| `4` | Approval đã hết hạn hoặc bị hủy. |

Lỗi được ghi ra stderr với tiền tố `manta:`. Xem [Agent CLI](/vi/docs/reference/agent-cli/) để biết mọi lệnh.

## Cài đặt và khởi động

### macOS hoặc Windows cảnh báo trước khi mở Manta

**Nguyên nhân:** bản phát hành cho macOS và Windows chưa được notarize hoặc ký Authenticode.

**Cách khắc phục:**

1. Kiểm tra file tải về với `SHA256SUMS.txt` của cùng bản phát hành. Xem [Cài đặt](/vi/docs/start/install/).
2. Chỉ khi checksum khớp, hãy mở Manta qua hộp thoại của hệ điều hành dành cho ứng dụng chưa ký.

### AppImage không chạy

**Nguyên nhân:** file tải về chưa có quyền thực thi.

**Cách khắc phục:**

1. Chạy `chmod +x manta-*-linux-x86_64.AppImage`.
2. Chạy lại bằng `./manta-*-linux-x86_64.AppImage`.

### Cửa sổ không mở

**Triệu chứng:** Manta thoát ngay khi khởi động, và terminal hiện `failed to open the main window`.

**Nguyên nhân:** Manta vẽ cửa sổ bằng GPU và không tạo được cửa sổ. Trên Linux, Manta dùng Vulkan. Các gói cài đặt phụ thuộc vào Vulkan loader (`libvulkan1` trên Debian và Ubuntu, `vulkan-icd-loader` trên Arch), nhưng bạn cũng cần driver Vulkan cho card đồ họa.

**Cách khắc phục:**

1. Trên Linux, cài driver Vulkan cho GPU của bạn từ bản phân phối.
2. Trên macOS hoặc Windows, cập nhật driver đồ họa.
3. Chạy lại `manta-app` từ terminal và giữ toàn bộ output nếu vẫn lỗi. Đính kèm nó khi báo lỗi qua **Send Feedback / Issues** trong menu trợ giúp.

### Manta dừng với "is $HOME set?"

**Triệu chứng:** `cannot determine the data directory (is $HOME set?)` hoặc `cannot determine the config directory (is $HOME set?)`.

**Nguyên nhân:** Manta không tìm thấy thư mục home của bạn, nên không biết lưu dữ liệu và config ở đâu.

**Cách khắc phục:**

1. Khởi động Manta từ một phiên người dùng bình thường, nơi `HOME` đã được đặt.
2. Nếu bạn khởi động nó từ script hoặc service, hãy đặt `HOME` cho tiến trình đó.

### "Another Manta window is open"

**Triệu chứng:** một banner hiện `Another Manta window is open. Tabs in this window won't be restored next time.` Một dòng đỏ dưới hàng tab cũng có thể hiện `Agent bridge unavailable: connection error: bridge already running`.

**Nguyên nhân:** đang có một tiến trình Manta thứ hai. Chỉ tiến trình đầu tiên lưu tab và chạy agent bridge.

**Cách khắc phục:**

1. Đóng cửa sổ thứ hai và dùng cửa sổ đầu tiên.
2. Nếu không thấy cửa sổ nào khác, hãy thoát mọi tiến trình Manta rồi khởi động Manta một lần.

### Sai icon hoặc tên ứng dụng trên dock Linux

**Nguyên nhân:** dock không ghép được cửa sổ với một desktop entry. App id của Manta là `manta`.

Khi không có gói hệ thống nào cung cấp `manta.desktop`, Manta tự ghi `~/.local/share/applications/manta.desktop` và icon ở lần khởi động đầu tiên. Entry này trỏ tới binary, hoặc AppImage, đang chạy lúc đó. Nếu việc này thất bại, Manta in ra `manta: desktop entry setup skipped: <error>`.

**Cách khắc phục:**

1. Nếu bạn đã di chuyển AppImage hoặc binary, hãy xóa `~/.local/share/applications/manta.desktop`. Manta sẽ ghi file mới ở lần khởi động sau.
2. Với bản build từ mã nguồn, bạn cũng có thể cài entry bằng tay. Xem [Cài đặt](/vi/docs/start/install/#desktop-entry-trên-linux).

## Connection

### Test connection bị timeout

**Triệu chứng:** **Test connection** hiện `connection error: timed out after 20 s`.

**Nguyên nhân:** server không trả lời trong 20 giây. Host hoặc port sai, firewall chặn traffic, hoặc server chỉ truy cập được qua tunnel.

**Cách khắc phục:**

1. Kiểm tra **Host** và **Port**. Giá trị mặc định có trong [Connection](/vi/docs/guides/connections/#engine).
2. Nếu một trường dùng `$VAR` hoặc `${VAR}`, hãy kiểm tra biến đó đã được đặt trong môi trường mà Manta được khởi động.
3. Nếu server nằm trong mạng riêng, hãy thiết lập SSH tunnel, tunnel command hoặc SOCKS5 proxy trên tab **Tunnel**.

Các lỗi khác hiện lỗi của chính driver bằng chữ đỏ, ví dụ sai mật khẩu hoặc database không tồn tại.

### Không tìm thấy file SQLite hoặc DuckDB

**Triệu chứng:** **Test connection** hiện `File not found — it will be created when you first connect`.

**Nguyên nhân:** đây là cảnh báo, không phải lỗi. Đường dẫn không trỏ tới file nào đang có.

**Cách khắc phục:** nếu bạn định mở một database có sẵn, hãy chọn nó bằng **Browse…**. Nếu không, Manta tạo file khi bạn kết nối lần đầu.

### SSH host key chưa biết

**Triệu chứng:** form hiện `Unknown SSH host key <host>:<port> (<fingerprint>)` kèm **Trust & retry**. Trong sidebar, connection hiện **SSH host key** và **Trust and connect**. Agent nhận được `hint: open Manta and trust the host key for this connection`.

**Nguyên nhân:** Manta xác minh mọi SSH host key. Host này không có trong `~/.ssh/known_hosts` lẫn file `known_hosts` riêng của Manta.

**Cách khắc phục:**

1. So sánh fingerprint với fingerprint mà quản trị viên cung cấp, hoặc với output của `ssh-keygen -lf` trên public host key của server.
2. Nếu khớp, bấm **Trust & retry** hoặc **Trust and connect**. Manta ghi key vào file `known_hosts` riêng của mình. Manta không bao giờ ghi vào `~/.ssh`.
3. Nếu bạn hủy, sidebar hiện `Not connected: the SSH host key was not trusted.`

### SSH host key đã thay đổi

**Triệu chứng:** sidebar hoặc workspace hiện `SSH host key changed for <host>:<port>`. **Test connection** hiện `SSH host key MISMATCH for <host>:<port> (<fingerprint>)`. Agent nhận được `hint: the server's host key does not match the recorded one — verify it with your administrator`.

**Nguyên nhân:** host này đã có key được ghi nhận, nhưng server giờ đưa ra một key khác. Điều này xảy ra sau khi cài lại server, hoặc khi một host có nhiều key. Nó cũng có thể có nghĩa là ai đó đang chặn kết nối.

**Cách khắc phục:**

1. Xác minh fingerprint mới với quản trị viên. Đừng tiếp tục cho tới khi được xác nhận.
2. Xóa key cũ khỏi file đang chứa nó. Với host ở port 22:

   ```bash
   ssh-keygen -R bastion.internal
   ssh-keygen -R bastion.internal -f ~/.local/share/manta/known_hosts
   ```

   Với port khác, dùng `'[bastion.internal]:2222'` làm host. Trên macOS và Windows, dùng thư mục dữ liệu trong [bảng ở trên](#nơi-manta-lưu-file).
3. Kết nối lại và tin tưởng key mới.

### SSH host certificate

**Triệu chứng:** `connection error: SSH host certificates are not supported`.

**Nguyên nhân:** server đưa ra một SSH host certificate. Manta không hỗ trợ host certificate, các mục `@cert-authority` hoặc `@revoked`, hay pattern wildcard trong `known_hosts`.

**Cách khắc phục:** xin quản trị viên fingerprint của host key thường của server, rồi tin tưởng nó khi Manta hỏi.

### Xác thực SSH thất bại

| Thông báo | Nguyên nhân | Cách khắc phục |
|---|---|---|
| `authentication error: SSH authentication rejected for user <user>` | Server từ chối mật khẩu hoặc key. | Kiểm tra **SSH user**, mật khẩu, hoặc file key và passphrase. |
| `authentication error: cannot load SSH key <path>: <error>` | File key không tồn tại, không đọc được, hoặc passphrase sai. | Kiểm tra đường dẫn. Nhập passphrase nếu key có. |
| `authentication error: no SSH private key path configured` | Đã chọn **Private key** nhưng chưa đặt file key. | Đặt đường dẫn key, ví dụ `~/.ssh/id_ed25519`. |
| `connection error: SSH connect to <host>:<port> timed out` | SSH server không trả lời. | Kiểm tra SSH host và port, và mạng của bạn có tới được nó không. |

### Vấn đề với SSH agent

| Thông báo | Nguyên nhân | Cách khắc phục |
|---|---|---|
| `authentication error: cannot connect to SSH agent (is SSH_AUTH_SOCK set and ssh-agent running?): <error>` | Linux hoặc macOS: Manta không tới được agent qua `SSH_AUTH_SOCK`. | Khởi động `ssh-agent`. Nếu bạn mở Manta từ launcher của desktop, hãy đảm bảo phiên desktop export `SSH_AUTH_SOCK`, hoặc mở Manta từ terminal đã có biến này. |
| `authentication error: cannot connect to SSH agent (OpenSSH pipe: <error>; Pageant: <error>)` | Windows: cả OpenSSH agent lẫn Pageant đều không chạy. | Khởi động service OpenSSH Authentication Agent hoặc Pageant. |
| `authentication error: SSH agent has no loaded identities (run ssh-add)` | Agent đang chạy nhưng không giữ key nào. | Chạy `ssh-add` với key của bạn. |
| `authentication error: SSH agent authentication rejected for user <user> after trying <n> key(s)` | Không key nào của agent được chấp nhận cho user này. | Nạp đúng key bằng `ssh-add`, hoặc kiểm tra **SSH user**. |

### Vấn đề với tunnel command

| Thông báo | Nguyên nhân | Cách khắc phục |
|---|---|---|
| `connection error: tunnel command did not open 127.0.0.1:<port> within <n>s` | Lệnh không kịp lắng nghe trên port cục bộ. Output lỗi của lệnh, nếu có, nằm sau thông báo. | Chạy lệnh trong terminal để kiểm tra. Tăng **Ready timeout (s)** (mặc định 15) cho tunnel chậm. |
| `connection error: tunnel command exited (<status>)` | Lệnh kết thúc trước khi kết nối được tạo. | Đọc output sau status và sửa lệnh. |
| `connection error: custom tunnel command must set a fixed local port or use {local_port} / MANTA_LOCAL_PORT` | Manta không biết tunnel mở port nào. | Thêm `{local_port}` vào lệnh, hoặc đặt **Fixed local port**. |
| `connection error: connection can enable only one tunnel mode (SSH, custom command, or SOCKS5)` | Đang bật nhiều hơn một loại tunnel. | Chỉ giữ một: SSH, **Command**, hoặc SOCKS5 proxy với tunnel **Off**. |

### TLS và mutual TLS (mTLS)

| Thông báo | Nguyên nhân | Cách khắc phục |
|---|---|---|
| `connection error: cannot read certificate <path>: <error>` | File CA hoặc client certificate không tồn tại hoặc không đọc được. | Kiểm tra đường dẫn trên tab **TLS**. |
| `connection error: no PEM certificates found in <path>` | File không phải PEM, ví dụ file DER. | Chuyển đổi nó, ví dụ `openssl x509 -inform der -in ca.der -out ca.pem`. |
| `connection error: invalid CA certificate in <path>: <error>` | File CA chứa certificate mà Manta không dùng được. | Lấy lại CA certificate từ quản trị viên. |
| `authentication error: TLS client certificate/key mismatch: <error>` | Client key không thuộc về client certificate. | Chọn đúng cặp. |
| `authentication error: TLS client certificate <path> configured but no client key is stored` | Đã đặt client certificate nhưng chưa có client key. | Chọn file **Client key** và lưu connection. |
| `authentication error: TLS client key is stored but no client certificate path is configured` | Đã lưu client key nhưng chưa có certificate. | Chọn file **Client certificate**, hoặc xóa key. |
| `authentication error: invalid TLS client key PEM: <error>` hoặc `authentication error: TLS client key PEM contains no private key` | File client key không phải private key dạng PEM. | Chọn file private key PEM và lưu lại. |

Nếu server dùng certificate tự ký, hãy thêm CA của nó vào **CA certificate**. **Accept invalid server certificates (insecure)** bỏ qua hoàn toàn việc xác minh. Chỉ dùng nó cho server thử nghiệm cục bộ.

**Client key** được đọc khi bạn lưu connection. Nếu bạn thay file key trên đĩa, hãy chọn lại nó và lưu.

Không phải engine nào cũng hỗ trợ mọi tùy chọn TLS. MongoDB không có client certificate, và SQL Server không có file CA. Xem [Connection](/vi/docs/guides/connections/#tls).

### Keyring và lưu trữ secret

Manta lưu mật khẩu, passphrase, TLS client key và SQLCipher key trong keyring của OS, dưới tên service `manta`.

**Triệu chứng:** lưu connection hiện `Could not save: authentication error: keyring: <detail>`, hoặc form hiện `Could not read the stored secrets.`

**Nguyên nhân:** Manta không tới được keyring, hoặc keyring đang bị khóa.

**Cách khắc phục:**

| OS | Keyring | Cần kiểm tra |
|---|---|---|
| Linux | Secret Service qua D-Bus | Một Secret Service provider, ví dụ GNOME Keyring, phải đang chạy trong phiên của bạn và đã được mở khóa. |
| macOS | Keychain | Login keychain của bạn phải được mở khóa. |
| Windows | Credential Manager | Các mục thuộc về user Windows đã lưu chúng. Hãy đăng nhập bằng user đó. |

1. Sửa keyring cho OS của bạn như trên.
2. Mở connection bằng **Edit…** và nhập lại secret.
3. Bấm **Save**.

Nếu không dùng được keyring, hãy dùng **Credential Profile** thay cho mật khẩu được lưu. Profile đọc mật khẩu từ biến môi trường, file, một lệnh, 1Password hoặc Vault. Xem [Connection](/vi/docs/guides/connections/#credential-profile).

### SQLite được mã hóa

**Triệu chứng:** `encrypted databases need the sqlcipher feature`.

**Nguyên nhân:** các gói phát hành dùng driver SQLite thường.

**Cách khắc phục:** build Manta với feature `sqlcipher`. Xem [Cài đặt](/vi/docs/start/install/#build-với-sqlcipher).

## Agent

### Agent không có trong menu +

**Triệu chứng:** agent không có trong menu **+** hoặc command palette. Settings → **Agents** liệt kê nó dưới **Not installed** với `<command> · Not found on PATH`. Nếu không tìm thấy agent nào, trang hiện `No built-in CLI agents found on PATH. Click one under Not installed to set its program path.`

**Nguyên nhân:** Manta không tìm thấy lệnh của agent trong `PATH` của chính nó, `PATH` của login shell (Linux và macOS) hoặc các thư mục cài đặt thường gặp. Hoặc agent đang bị tắt trong Settings.

**Cách khắc phục:**

1. Kiểm tra agent chạy được trong terminal, ví dụ `claude --version`.
2. Mở Settings → **Agents** (`Ctrl+,`, `Cmd+,` trên macOS) và bấm **Refresh**. Thao tác này chạy lại việc phát hiện, gồm cả việc dò login shell.
3. Nếu vẫn không có, bấm vào agent dưới **Not installed** và đặt **Program** là đường dẫn đầy đủ tới binary.
4. Kiểm tra switch của agent đang bật. Agent bị tắt không xuất hiện trong menu **+**.

Xem [Agents](/vi/docs/guides/agents/#phát-hiện) để biết mọi thư mục mà Manta tìm.

### "manta CLI not found" trong pane agent

**Triệu chứng:** header của pane agent hiện ``manta` CLI not found — build it with `cargo build -p manta-cli` ``.

**Nguyên nhân:** binary `manta` không nằm cạnh `manta-app`. Thiếu nó, Manta không ghi MCP config và agent không truy cập được database.

**Cách khắc phục:**

1. Với gói phát hành, hãy cài lại. Mọi gói đều có cả hai binary.
2. Với bản build từ mã nguồn, build cả hai: `cargo build -p manta-app -p manta-cli`.
3. Đóng tab agent và khởi chạy lại agent.

### Agent không khởi chạy được

| Thông báo | Nguyên nhân | Cách khắc phục |
|---|---|---|
| `Agent bridge unavailable: <reason>` | Bridge cục bộ không khởi động. `connection error: bridge already running` nghĩa là một tiến trình Manta khác đang giữ nó. `cannot create <folder>: <error>` nghĩa là Manta không tạo được thư mục socket. | Đóng các tiến trình Manta khác và khởi động lại Manta. Với lỗi thư mục, kiểm tra quyền của `$XDG_RUNTIME_DIR` hoặc thư mục dữ liệu. |
| `Could not launch <agent>: <reason>` | Manta không chuẩn bị được session. | Đọc lý do. Token và thư mục session đã bị xóa, nên bạn có thể thử lại. |
| `Could not start <agent>: <reason>` | Tiến trình agent không khởi động. | Kiểm tra **Program** và **Extra arguments** trong Settings → **Agents**. |
| `Invalid custom command: <reason>` | Không phân tích được dòng **Custom command**, ví dụ thiếu dấu nháy đóng. | Sửa dấu nháy và thử lại. |
| `Open a connection first to launch <agent> and complete sign-in.` | Thêm tài khoản cho agent này cần một database đang mở. | Mở một database, rồi thêm tài khoản lại. |

### Lệnh manta thất bại bên trong agent

| Thông báo | Nguyên nhân | Cách khắc phục |
|---|---|---|
| `manta: MANTA_SOCKET is not set` hoặc `manta: MANTA_TOKEN is not set` | `manta` chạy trong terminal mà Manta không khởi chạy, hoặc agent đã xóa các biến này. | Khởi chạy agent từ Manta. Với client bên ngoài Manta, dùng `manta mcp` với config từ Settings → **MCP**. |
| `manta: cannot connect to <endpoint>: <error>` | Ứng dụng Manta không chạy, hoặc endpoint thuộc về một lần chạy cũ. | Khởi động Manta, rồi khởi chạy lại agent từ đó. |
| `manta: invalid or missing session token (or MCP server disabled)` | Token không hợp lệ. Token chỉ nằm trong bộ nhớ: nó bị thu hồi khi agent thoát hoặc tab đóng, và không token nào còn lại sau khi Manta khởi động lại. | Đóng tab agent và khởi chạy lại agent từ workspace. |
| `manta: authentication error: session token revoked` | Session kết thúc trong lúc request đang chạy. | Khởi chạy lại agent. |
| `unsupported operation: worktree-scoped token cannot override connection or database` | Agent yêu cầu connection hoặc database khác. Mỗi session gắn với một database. | Mở workspace trên database kia và khởi chạy agent ở đó. |
| `manta: query timed out after <n>s (agent query timeout for connection "<name>"; change it in the connection settings)` | Một lệnh đọc của agent chạy lâu hơn **Agent query timeout (seconds)** của connection. | Yêu cầu agent viết query hẹp hơn, hoặc tăng timeout trên tab **Safety**. `0` nghĩa là không giới hạn. |
| `manta: invalid MANTA_WAIT_SECS: "<value>" (expected whole seconds)` | Thời gian chờ không phải số nguyên. | Dùng số giây nguyên, ví dụ `MANTA_WAIT_SECS=300`. |
| `manta: mutate: --reason is required` | Lệnh ghi được gửi mà không có lý do. | Thêm `--reason "<why>"`. |

### Thiết lập MCP cho client bên ngoài

Các vấn đề này ảnh hưởng tới MCP client mà bạn tự kết nối qua Settings → **MCP**. Agent khởi chạy từ Manta có MCP config riêng. Xem [MCP server](/vi/docs/reference/mcp/).

| Triệu chứng | Nguyên nhân | Cách khắc phục |
|---|---|---|
| Trang MCP hiện **Bridge unavailable** và switch bị vô hiệu hóa | Bridge cục bộ không khởi động. | Xem `Agent bridge unavailable` trong [bảng ở trên](#agent-không-khởi-chạy-được). |
| `MANTA_TOKEN is not set (copy the MCP config from Manta -> MCP Server)` | Config của client không có token. | Bấm **Copy config** cho client của bạn và dán lại toàn bộ đoạn config. |
| Lời gọi tool thất bại với `<error>. Make sure the Manta desktop app is running and MCP Server is enabled.` | Client không tới được bridge. | Khởi động Manta và bật **Enable local MCP bridge**. |
| `invalid or missing session token (or MCP server disabled)` | MCP bridge đang tắt, hoặc token đã được tạo lại. | Bật bridge. Sau **Regenerate token**, hãy chép lại config vào mọi client. |
| `connection was disabled for MCP` | Connection đang bị tắt trong **Allowed connections**. | Bật nó lên, hoặc dùng connection khác. |
| `cannot determine Manta bridge socket (set MANTA_SOCKET or HOME)` | `manta mcp` không xác định được endpoint mặc định. | Đặt `HOME` cho client, hoặc truyền `--socket`. |

## Approval

### Câu lệnh bị chặn

| Thông báo | Nguyên nhân | Cách khắc phục |
|---|---|---|
| ``query rejected: statement is not read-only (<reason>); use `manta mutate` for writes`` | `manta query` nhận một câu lệnh không phải lệnh đọc. | Gửi nó bằng `manta mutate` kèm `--reason`. Nếu bạn nghĩ đó là lệnh đọc, xem [mục tiếp theo](#lệnh-đọc-bị-xếp-vào-lệnh-ghi). |
| ``query rejected: statement is read-only; use `manta query` for reads`` | `manta mutate` nhận một lệnh đọc. | Dùng `manta query`. |
| `operation blocked in read-only mode: connection is read-only (<reason>)` | Policy của connection là read-only. | Tắt **Read-only** trên tab **Safety** nếu muốn cho phép ghi. |
| `session switch blocked: <reason>; ...` | `USE`, `SET`, `RESET`, `ATTACH` và các lệnh tương tự luôn bị chặn, vì mỗi lần chạy dùng một connection từ pool. | Mở workspace trên database kia. Ghi tên schema ngay trong query. |

Thông báo đầy đủ khi chặn lệnh chuyển session là:

```text
session switch blocked: <reason>; each run uses an arbitrary pooled connection, so session state would not persist. Choose another worktree instead of using `USE`/`SET`
```

### Lệnh đọc bị xếp vào lệnh ghi

`<reason>` trong lỗi cho biết lý do. Các lý do thường gặp:

| Lý do | Nguyên nhân | Cách khắc phục |
|---|---|---|
| ``function `<name>` has side effects or mutates session state`` | Query gọi một hàm có tác dụng phụ, như `nextval` trên PostgreSQL hoặc `load_file` trên MySQL. | Gửi nó qua `manta mutate`, hoặc bỏ lời gọi hàm. |
| `SQL parse error: <error>` | Parser không đọc được câu lệnh theo dialect của connection, nên nó là unrecognized. Câu lệnh unrecognized không bao giờ được coi là lệnh đọc. | Sửa cú pháp cho engine này. |
| `empty SQL input` | Câu lệnh rỗng. | Gửi một câu lệnh. |
| ``ClickHouse `INTO OUTFILE` writes to local filesystem`` | `INTO OUTFILE` ghi ra file. | Bỏ nó, hoặc gửi query qua `manta mutate`. |
| ``MongoDB `<op>` filter must be a valid JSON object`` | Đối số MQL phải là JSON chặt. | Đặt key trong dấu nháy và dùng giá trị JSON. |

Một batch nhận loại hạn chế nhất trong các câu lệnh của nó. Một CTE sửa dữ liệu khiến cả query thành lệnh ghi. Xem [Cách câu lệnh được phân loại](/vi/docs/guides/approvals/#cách-câu-lệnh-được-phân-loại) để biết mọi quy tắc.

### Preview thất bại và không có thẻ nào xuất hiện

**Nguyên nhân:** query `--preview` không phải lệnh đọc, bị lỗi, hoặc chạy quá timeout query của agent. Trong mọi trường hợp, cả request thất bại và không có thẻ nào được tạo.

**Cách khắc phục:** dùng một query đọc cho `--preview`, ví dụ `SELECT count(*)` với cùng mệnh đề `WHERE` như lệnh ghi.

### Agent ngừng chờ

**Triệu chứng:** `still waiting for human approval; run: manta wait <id>`, exit code `3`.

**Nguyên nhân:** đây là chuyện bình thường. Thời gian chờ kết thúc trước khi bạn quyết định. `manta mutate` chờ 90 giây theo mặc định, tool MCP `mutate` chờ 30 giây. Request vẫn mở.

**Cách khắc phục:**

1. Quyết định trên thẻ như bình thường. Manta vẫn chạy câu lệnh đã duyệt dù agent không còn chờ.
2. Agent lấy kết quả bằng `manta wait <id>`, hoặc `wait_approval` qua MCP.
3. Để chờ lâu hơn, agent có thể thêm `MANTA_WAIT_SECS=<seconds>` (tối đa 600) trước lệnh của nó. Manta xóa các biến `MANTA_*` khỏi môi trường của chính nó trước khi agent khởi động, nên bạn không đặt được biến này cho agent từ bên ngoài.

### Approval hết hạn hoặc bị hủy

| Thông báo | Nguyên nhân | Cách khắc phục |
|---|---|---|
| `manta: approval expired` (exit `4`) | Không ai quyết định trong 30 phút. Thẻ ở lại trong panel, mờ đi, cho tới khi bạn bấm **Dismiss** (×). | Yêu cầu agent gửi lại lệnh ghi. |
| `manta: approval cancelled` (exit `4`) | Tab của agent đã đóng hoặc session của nó đã kết thúc. | Khởi chạy lại agent và gửi lại. |
| `manta: rejected by reviewer: Connection settings changed — please resubmit` (exit `2`) | Bạn đã đổi cách kết nối của connection trong lúc request đang chờ. | Gửi lại lệnh ghi. |
| `manta: rejected by reviewer: Connection changed to read-only` (exit `2`) | Connection đã chuyển sang read-only. | Chuyển lại nếu muốn cho phép ghi, rồi gửi lại. |
| `manta: approval not found` (exit `1`) | Id không tồn tại hoặc thuộc về session khác. | Dùng id mà `manta mutate` của chính session này trả về. |

### Thẻ báo đã được quyết định

**Triệu chứng:** `This approval was already decided or its agent session closed`.

**Nguyên nhân:** mỗi thẻ chỉ nhận một quyết định. Request đã được quyết định ở nơi khác, đã hết hạn, hoặc session agent của nó đã đóng.

**Cách khắc phục:** xem kết quả trong panel **History**.

### Không có thông báo cho request mới

**Nguyên nhân:** Manta chỉ hiện thông báo của OS khi cửa sổ của nó không được focus. Thông báo không bao giờ chứa SQL.

**Cách khắc phục:** theo dõi số đếm trên toggle **Approvals**, dải dưới pane của agent, và `<n> needs you` trên status bar. Xem [Request xuất hiện ở đâu](/vi/docs/guides/approvals/#request-xuất-hiện-ở-đâu).

## Hiển thị và hiệu năng

### Chữ quá nhỏ hoặc quá lớn

**Cách khắc phục:**

1. Đổi **UI scale** trong Settings → **Appearance**, hoặc nhấn `Ctrl+=`, `Ctrl+-` và `Ctrl+0` (`Cmd` trên macOS). Thao tác này phóng to thu nhỏ sidebar, tab, hộp thoại và menu.
2. Đổi **Data and code font size** cho data grid, SQL editor, cell inspector và terminal của agent.
3. Đặt **Grid density** là **Compact** hoặc **Standard** để đổi chiều cao hàng.

Xem [Theme và giao diện](/vi/docs/guides/themes/#tỉ-lệ-ui).

### Font trông khác với ảnh chụp màn hình

**Triệu chứng:** `manta: embedded fonts unavailable, using system fonts: <error>` trên stderr.

**Nguyên nhân:** Manta không nạp được font nhúng sẵn và chuyển sang font hệ thống.

**Cách khắc phục:** cài lại Manta. Nếu thông báo vẫn còn, hãy báo lỗi kèm toàn bộ output.

### Kết quả lớn bị chậm

**Nguyên nhân:** giới hạn số hàng cao khiến Manta tải và vẽ nhiều hàng.

**Cách khắc phục:**

1. Giữ **Limit** của SQL editor ở giá trị nhỏ. Mặc định là 1K.
2. Kiểm tra **Query row limit** trong Settings → **Data**. Giá trị tối đa là 500.000 hàng.
3. Giảm **Rows per page** trong Settings → **Data** (100, 500 hoặc 1000) cho các bảng bạn mở.
4. Để lấy mọi hàng của một kết quả lớn, hãy dùng **Export…** thay vì nạp nó vào grid.

### Lịch sử query quá lớn

**Cách khắc phục:** trong Settings → **Data**, đặt **Keep for** là 30 ngày, hoặc tắt **Record queries**. Settings → **Data** cũng hiện đường dẫn của **Query History DB**.

## Vẫn chưa giải quyết được

Dùng **Send Feedback / Issues** trong menu trợ giúp để mở trang báo lỗi. Hãy ghi kèm OS, phiên bản Manta trong Settings → **Updates**, thông báo chính xác, và output terminal của `manta-app` nếu có.
