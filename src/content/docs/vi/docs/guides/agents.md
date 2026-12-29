---
title: Agents
description: Khởi chạy agent CLI lập trình của riêng bạn cạnh database, và xem Manta gắn những gì vào session của nó.
sidebar:
  order: 2
---

Manta không đi kèm agent riêng. Manta chạy agent CLI mà bạn vẫn dùng trong một tab terminal cạnh các table, và kết nối nó với database đang hoạt động qua `manta` CLI và MCP server. Mỗi session agent gắn với một connection và một database.

## Agent được hỗ trợ

| Agent | Lệnh Manta tìm | Nhiều tài khoản | Đồng hồ mức sử dụng |
|---|---|---|---|
| Claude Code | `claude` | Có | Có |
| Codex | `codex` | Có | Có |
| Gemini CLI | `gemini` | Có | Không |
| OpenCode | `opencode` | Có | Không |
| Antigravity | `agy`, sau đó `antigravity` | Không | Có |
| Cursor Agent | `cursor-agent` | Không | Không |
| Aider | `aider` | Không | Không |
| Goose | `goose` | Có | Không |
| Devin | `devin` | Có | Không |
| Pi | `pi` | Không | Không |

Bạn cũng có thể lưu [profile CLI tùy chỉnh](#profile-cli-tùy-chỉnh) cho các CLI khác, hoặc chạy một lệnh tùy chỉnh dùng một lần từ menu **+**.

### Phát hiện

Manta tìm từng lệnh ở những nơi sau, theo thứ tự:

1. `PATH` mà chính Manta được khởi động cùng.
2. Trên Linux và macOS, `PATH` của login shell (`$SHELL -lc`). Manta chờ tối đa 1,5 giây.
3. Các thư mục cài đặt phổ biến có tồn tại trên máy bạn:
   - Linux và macOS: `~/.local/bin`, `~/.cargo/bin`, `~/.bun/bin`, `~/.volta/bin`, `~/.opencode/bin`, `~/.amp/bin`, shim của mise và asdf, `~/.fnm/aliases/default/bin`, `~/.gemini/antigravity-cli/bin`, và các thư mục `bin` của Node do nvm cài.
   - macOS: `/opt/homebrew/bin`, `/opt/homebrew/sbin`, `/usr/local/bin`.
   - Linux: `/home/linuxbrew/.linuxbrew/bin`, `/snap/bin`, `/usr/local/bin`, `/usr/bin`.
   - Windows: `%APPDATA%\npm`, các thư mục `.local\bin`, `.bun\bin`, `.cargo\bin`, `scoop\shims` và `.opencode\bin` trong profile của bạn, WinGet links, và các thư mục `claude`, `cursor` và `opencode` trong `%LOCALAPPDATA%\Programs`.

Trên Unix, một file chỉ được tính nếu nó có quyền thực thi. Trên Windows, Manta thử `.exe`, `.cmd`, `.bat` và `.com` theo thứ tự đó, và chạy các shim `.cmd` và `.bat` qua trình thông dịch lệnh.

Nếu bạn đặt **Program** cho một agent trong Settings, Manta chỉ kiểm tra đường dẫn đó.

Việc phát hiện chạy nền khi Manta khởi động. **Refresh** trong Settings → **Agents** chạy lại việc này, kể cả bước đọc login shell. Thay đổi thiết lập của một agent sẽ kiểm tra lại các binary nhưng không đọc lại login shell.

## Khởi chạy agent

Agent luôn được khởi chạy cho workspace đang hoạt động: connection và database bạn đang mở. Các thao tác khởi chạy agent chỉ xuất hiện khi có database đang mở.

### Từ menu +

Click **+** trong hàng tab. Bên dưới các mục của workspace, menu liệt kê mọi agent đang bật mà Manta tìm thấy, tiếp theo là các profile tùy chỉnh đang bật. Agent mặc định được đưa lên đầu danh sách đó nếu nó đã được cài. Gõ vào **Search…** để lọc menu theo nhãn.

Nếu chưa cài agent nào, menu hiển thị **Claude Code** và **Codex** ở trạng thái bị tắt, đánh dấu `not found`, rồi tới **Configure AI Agents…**, mục này mở Settings → **Agents**.

Mục cuối cùng luôn là **Custom command**. Mục này mở một ô để bạn gõ một dòng lệnh, ví dụ `aider --model sonnet`, và **Open as tab** sẽ khởi động nó. Dấu nháy được tôn trọng. Một lệnh có dấu nháy chưa đóng sẽ hiển thị `Invalid custom command: …` và không khởi động.

### Từ command palette

Palette có thao tác **Launch &lt;agent name&gt;** cho mỗi agent và profile tùy chỉnh đã cài và đang bật, và **Configure AI Agents…**.

### Cạnh pane đang focus

Mở menu **+** bằng phím tắt chia pane để đặt tab mới cạnh pane đang focus. Khi đó tiêu đề menu là **Open Right of Focused Pane** hoặc **Open Below Focused Pane**. Xem [Phím tắt](/vi/docs/reference/shortcuts/).

### Nhiều agent trên một database

Bạn có thể chạy nhiều agent trên cùng một database, cùng loại hoặc khác loại. Mỗi agent có session, token và thư mục session riêng. Tên trùng được đánh số: `Claude Code`, `Claude Code 2`, và cứ thế. Đóng một tab không bao giờ ảnh hưởng tới tab khác.

:::caution
Agent truy cập database qua binary `manta` nằm cạnh `manta-app`. Nếu thiếu binary này, header của pane agent hiển thị ``manta` CLI not found — build it with `cargo build -p manta-cli` ``, không có MCP config nào được ghi, và agent không thể truy cập database. Xem [Cài đặt](/vi/docs/start/install/).
:::

### Copy và dán trong terminal

Chọn văn bản bằng chuột sẽ copy nó khi bạn nhả nút. Chuột phải copy vùng chọn và bỏ chọn. Khi không có gì được chọn, chuột phải dán clipboard, giống Windows Terminal.

### Khi khởi chạy thất bại

Manta hiển thị một banner như `Could not launch <agent>: <reason>` hoặc `Could not start <agent>: <reason>`. Nếu bridge cục bộ không khởi động được, banner là `Agent bridge unavailable: <reason>`. Một lần khởi chạy thất bại sẽ thu hồi token đã cấp cho nó và xóa thư mục session của nó.

## Những gì Manta gắn vào session

### Biến môi trường

| Biến | Giá trị |
|---|---|
| `MANTA_SOCKET` | Endpoint của bridge cục bộ |
| `MANTA_TOKEN` | Token ngẫu nhiên 256-bit chỉ dành cho session này |
| `MANTA_CONNECTION` | Id của connection |
| `MANTA_DATABASE` | Tên database |
| `MANTA_ENGINE` | Engine, ví dụ `Postgres`, `MySql`, `MariaDb`, `Sqlite`, `MsSql`, `ClickHouse`, `DuckDb`, `Snowflake`, `BigQuery`, `MongoDb`, `Redis`, `Valkey`, `KeyDb` hoặc `Dragonfly` |
| `MANTA_MODE` | Chế độ truy cập lúc khởi chạy: `ReadOnly`, `ApprovalRequired` hoặc `AutoApprove` |
| `MANTA_SKILL_FILE` | Đường dẫn của file hướng dẫn |
| `MANTA_MCP_CONFIG` | Đường dẫn của `mcp.json` cho session (chỉ khi có binary `manta`) |
| `PATH` | Thư mục của binary `manta` đứng đầu, sau đó là thư mục của chính agent, rồi tới các thư mục phát hiện |

Mọi biến `MANTA_*` trong môi trường của chính Manta đều bị xóa trước khi agent khởi động. Khi bạn dùng một [tài khoản](#tài-khoản) riêng, biến thư mục config của tài khoản đó cũng được thêm vào. Một tài khoản không bao giờ ghi đè được biến `MANTA_*` hay `PATH`.

### Hướng dẫn cho agent

Manta ghi một file hướng dẫn cho mỗi session. File này yêu cầu agent:

- chỉ dùng `manta` CLI, và không bao giờ đi tìm thông tin đăng nhập hay kết nối trực tiếp,
- chạy `manta status` trước, và `manta schema [object]` trước khi viết query,
- đọc bằng `manta query`, có thể kèm `--limit N` hoặc `--open-tab`, và mở object cho bạn bằng `manta open <table>`,
- gửi mọi lệnh ghi qua `manta mutate` kèm `--reason` và một `--preview` chỉ đọc,
- chờ bằng `manta wait <id>` sau exit code `3`, và không bao giờ gửi lại cùng một `manta mutate`.

File giải thích từng exit code (`0` tới `4`), và thêm engine, database và chế độ truy cập đang hoạt động. Cuối file là ghi chú cho dialect của engine, ví dụ dấu nháy kép trên PostgreSQL và SQLite, backtick trên MySQL và MariaDB, `SELECT TOP (N)` trên SQL Server, partition key và `LIMIT` trên ClickHouse, MQL với JSON chặt chẽ trên MongoDB, và mỗi lần gọi một lệnh Redis, không có `SELECT <db>`. Xem [Agent CLI](/vi/docs/reference/agent-cli/) và [Approvals](/vi/docs/guides/approvals/).

### Cách gắn cho từng agent

| Agent | Hướng dẫn | MCP server | Hook trạng thái |
|---|---|---|---|
| Claude Code | `--append-system-prompt-file` | `--mcp-config` với `mcp.json` của session | Có, qua `--settings` |
| Codex | `-c developer_instructions=...` | `-c mcp_servers.manta...` | Khi kết thúc lượt, qua `-c notify=[...]` |
| OpenCode | `OPENCODE_CONFIG_CONTENT` (`instructions`) | Cùng biến đó (`mcp`) | Không |
| Gemini CLI | `GEMINI_SYSTEM_MD` | Chỉ `MANTA_MCP_CONFIG` | Không |
| Antigravity | `--add-dir` với thư mục session | Chỉ `MANTA_MCP_CONFIG` | Không |
| Aider | `--read` | Chỉ `MANTA_MCP_CONFIG` | Không |
| Pi | `--append-system-prompt` | Chỉ `MANTA_MCP_CONFIG` | Không |
| Cursor Agent, Goose, Devin | Chỉ biến môi trường | Chỉ `MANTA_MCP_CONFIG` | Không |

Với agent không có flag tương ứng, thêm `{{skill_file}}` hoặc `{{mcp_config}}` vào **Extra arguments** trong Settings → **Agents**.

MCP server mà Manta đăng ký có tên `manta`. Nó chạy `manta mcp` với `MANTA_SOCKET` và `MANTA_TOKEN` của session này, nên có cùng phạm vi với CLI.

#### Claude Code

Claude Code nhận một file settings của session qua `--settings`. File này chứa các hook báo trạng thái cho Manta (gửi prompt, dùng tool, permission prompt và dừng), và một lệnh `statusLine` ghi lại quota của Claude cho [đồng hồ mức sử dụng](#đồng-hồ-mức-sử-dụng). Các settings này chỉ được thêm khi có binary `manta`. File settings Claude của riêng bạn không bị thay đổi.

#### Codex

Codex nhận một lệnh `notify` để báo cho Manta khi một lượt kết thúc và lượt đó chạy trên thread nào. Manta đọc `config.toml` của Codex (từ `CODEX_HOME` của tài khoản, hoặc `CODEX_HOME`, hoặc `~/.codex`) mà không sửa nó. Nếu bạn đã có lệnh `notify`, Manta chạy lệnh của bạn sau lệnh của Manta. Nếu không đọc được file đó, Manta không thêm `notify`, và trạng thái của Codex chỉ đến từ tiêu đề terminal.

### File session nằm ngoài repository của bạn

Manta ghi các file sau vào một thư mục session riêng trong thư mục dữ liệu của chính nó (`sessions/<session id>/`), không ghi vào dự án của bạn:

- `MANTA_SKILL.md`, file hướng dẫn, cùng các bản sao tên `AGENTS.md` và `CLAUDE.md`,
- `mcp.json`, khi có binary `manta`,
- `claude-settings.json`, cho Claude Code.

Trên Linux và macOS, chỉ bạn mới đọc được thư mục này. Thư mục bị xóa khi agent thoát hoặc tab của nó đóng, và phần còn sót lại được dọn ở lần khởi động Manta tiếp theo. Bản thân agent vẫn có thể sửa file trong thư mục làm việc của nó.

### Thư mục làm việc

| Trường hợp | Thư mục làm việc | Header của pane |
|---|---|---|
| Connection có đặt **Project repo path** | Thư mục đó | `repo` |
| Không có project repo path | Một thư mục tạm trong thư mục dữ liệu của Manta, mỗi connection và database một thư mục | `scratch` |
| Tab được khôi phục | Thư mục nó đã dùng trước đó, nếu thư mục vẫn còn | Như trước |

Rê chuột lên chip thư mục trong header của pane để xem đường dẫn đầy đủ. Đặt project repo path trong form connection. Xem [Connections](/vi/docs/guides/connections/).

### Header của pane

Ngoài chip thư mục, header của pane agent hiển thị:

- tài khoản đang dùng, với agent có [nhiều tài khoản](#tài-khoản),
- chế độ truy cập của connection,
- màu môi trường của connection,
- cảnh báo thiếu CLI, nếu không tìm thấy binary `manta`.

Sau khi agent thoát, nhãn tab là `<name> — exited` hoặc `<name> — exited (code N)`.

### Phạm vi

Token của session gắn với một connection và một database. Bridge từ chối mọi request cố nhắm tới connection hoặc database khác, với lỗi `worktree-scoped token cannot override connection or database`. Token của session không thể liệt kê các connection hay database khác.

Thay đổi về tên connection, tag môi trường, chế độ truy cập và timeout query cho agent sẽ tới các session đang chạy ở request tiếp theo của chúng, và áp dụng cho các lệnh ghi chưa chạy. `MANTA_MODE` và chế độ truy cập ghi trong file hướng dẫn giữ nguyên giá trị lúc khởi chạy.

### Vòng đời của token

| Sự kiện | Điều xảy ra |
|---|---|
| Khởi chạy | Manta cấp một token mới cho session. |
| Tiến trình agent thoát | Token bị thu hồi, các approval đang chờ của session bị hủy, và thư mục session bị xóa. Tab vẫn mở, được đánh dấu là đã thoát. |
| Đóng tab | Như trên, và tab bị gỡ đi. |
| Thoát Manta | Token chỉ tồn tại trong bộ nhớ, nên không token nào còn sau khi khởi động lại. |

## Trạng thái agent

Manta theo dõi trạng thái của từng agent và hiển thị nó trong mục **Agents** của sidebar và trên pane.

| Trạng thái | Ý nghĩa |
|---|---|
| **Needs you** | Một lệnh ghi của agent này đang chờ trong Approvals, hoặc Claude Code đang hiển thị permission prompt. |
| **Done** | Agent đã làm xong trong lúc bạn không nhìn vào nó. |
| **Working** | Agent đang bận. |
| **Idle** | Agent đang chờ input. |
| **Exited** | Tiến trình agent đã kết thúc. |

Cách phát hiện trạng thái:

- **Claude Code** báo working, needs you và idle qua các hook của session.
- **Codex** báo idle khi một lượt kết thúc. Trạng thái working đến từ tiêu đề terminal của nó.
- **Các agent khác và profile tùy chỉnh** được theo dõi qua tiêu đề terminal: một ký hiệu spinner thay đổi, hoặc một dấu hiệu đang làm việc như `✦ Working` (Gemini CLI) hay `[ ! ]` và `[ . ]` (Codex).

Chi tiết:

- Một approval đang chờ luôn hiển thị **Needs you**, kể cả sau khi agent đã thoát.
- Gõ vào agent sẽ xóa trạng thái **Needs you** đến từ permission prompt của Claude Code.
- **Done** trở lại **Idle** khi pane của agent đã hiển thị khoảng 1,5 giây trong lúc cửa sổ Manta đang focus và Settings đang đóng.
- Nếu hook của Claude Code bị tắt trong settings Claude của riêng bạn, Manta dùng tiêu đề terminal cho tới khi hook đầu tiên đến.

### Mục Agents

Mục trong sidebar có tiêu đề **Agents** kèm số lượng, hoặc hiển thị `No agents running`. Agent được nhóm theo **Needs you**, **Done**, **Working**, **Idle** và **Exited**. Click một dòng để đi tới agent đó. Ctrl-click (Cmd-click trên macOS) dòng của một agent trong database đang mở mà pane không hiển thị để xem nhanh nó mà không rời pane hiện tại.

## Khôi phục session

Các tab agent đang mở sẽ trở lại sau khi Manta khởi động lại. Một tab được khôi phục chưa khởi động cho tới khi bạn chuyển sang database của nó. Khi đó nó khởi động trong cùng thư mục làm việc, với cùng tài khoản nếu tài khoản đó vẫn còn. Trong lúc khởi động, pane của nó hiển thị `Resuming <name>…`.

| Agent | Khi khôi phục |
|---|---|
| Claude Code | Tiếp tục cùng cuộc hội thoại (`--resume`) nếu transcript của nó vẫn còn trong thư mục config của tài khoản. Nếu không, nó bắt đầu cuộc hội thoại mới. |
| Codex | Tiếp tục thread của nó (`codex resume <id>`) nếu trước đó Codex đã báo thread id. Nếu không, nó bắt đầu session mới. |
| Pi | Tiếp tục từ một file session mà Manta giữ cho nó trong thư mục dữ liệu. |
| Các agent tích hợp sẵn khác | Bắt đầu session mới. |
| Profile tùy chỉnh và lệnh tùy chỉnh | Bắt đầu session mới. Manta hiển thị `<name> started a new session (custom agents can't resume).` |

Với Codex không có thread id và với các agent tích hợp sẵn khác, Manta hiển thị `Previous <agent> conversation could not be resumed; started a new one.` Điều tương tự xảy ra nếu tài khoản mà tab đã dùng bị xóa: tab bắt đầu session mới với tài khoản hiện tại của agent.

Nếu một tab được khôi phục không khởi động được, pane của nó hiển thị `Couldn't resume <name>: <error>` cùng nút **Retry**.

:::note
Nếu bạn tự truyền flag session cho Claude Code trong **Extra arguments** (`--continue`, `-c`, `--resume`, `-r` hoặc `--session-id`), Manta không thêm flag của mình.
:::

File session của Pi mà không tab được khôi phục nào dùng sẽ bị xóa sau 7 ngày không thay đổi.

## Thiết lập agent

Mở Settings → **Agents**.

### New agents

**Default agent** đặt agent nào được mở đầu tiên từ **+** và khi khởi chạy một tab agent. Khi chưa có mặc định, mục này là **Auto (first installed)**.

**Permissions** đặt những gì mọi agent được làm mà không cần hỏi bạn. Đây là preset quyền dùng tool của chính agent. Nó tách biệt với [policy truy cập](/vi/docs/guides/approvals/) của connection: lệnh ghi vào database vẫn chờ bạn duyệt. Mỗi agent có thể ghi đè nó trong thiết lập riêng của mình.

| Preset | Tác dụng |
|---|---|
| **Ask for approval** | Agent hỏi trước khi chạy tool hoặc sửa file. |
| **Approve for me** | Agent tự duyệt các thao tác an toàn và trong workspace, và hỏi với các thao tác rủi ro nếu CLI hỗ trợ. |
| **Full access** | Agent bỏ qua mọi permission prompt của nó. |
| **Each agent's own settings** | Manta không truyền flag quyền nào, nên agent dùng cấu hình của chính nó. Đây là mặc định. |

Manta chuyển preset thành flag riêng của từng CLI khi agent khởi động, và một lần nữa khi một session được khôi phục tiếp tục:

| Agent | Ask for approval | Approve for me | Full access |
|---|---|---|---|
| Claude Code | `--permission-mode default` | `--permission-mode acceptEdits` | `--dangerously-skip-permissions` |
| Codex | `--ask-for-approval on-request` | `--sandbox workspace-write --ask-for-approval never` | `--dangerously-bypass-approvals-and-sandbox` |
| Gemini CLI | `--approval-mode default` | `--approval-mode auto_edit` | `--approval-mode yolo` |
| OpenCode | permission `ask` | cho phép sửa, mọi thứ khác đều hỏi | permission `allow` |
| Antigravity | không có flag | `--mode auto` | `--dangerously-skip-permissions` |
| Cursor Agent | không có flag | `--sandbox enabled --force` | `--force` |
| Aider | `--no-yes-always` | `--yes-always --no-suggest-shell-commands` | `--yes-always` |
| Goose | `GOOSE_MODE=approve` | `GOOSE_MODE=smart_approve` | `GOOSE_MODE=auto` |
| Devin | `--permission-mode normal` | `--permission-mode accept-edits` | `--permission-mode dangerous` |

Pi không có flag quyền, nên preset bị bỏ qua. Nếu **Extra arguments** của một agent đã chứa một trong các flag quyền của nó, Manta không thêm flag nào của mình.

### Installed và Not installed

Các agent tích hợp sẵn được chia thành **Installed** và **Not installed**, mỗi nhóm kèm số lượng. **Not installed** hiển thị ba agent đầu tiên, và một dòng `<n> more` cho phần còn lại. Nếu không tìm thấy agent nào, trang hiển thị `No built-in CLI agents found on PATH. Click one under Not installed to set its program path.`

Mỗi dòng hiển thị agent, huy hiệu **Default** nếu đó là agent mặc định, lệnh sẽ chạy (kèm `· Not found on PATH` với agent không tìm thấy), và với agent có tài khoản hoặc mức sử dụng, tài khoản đang dùng cùng quota của nó. Switch bên phải bật hoặc tắt agent. Agent bị tắt không xuất hiện trong menu **+** hay palette.

Click một dòng để mở thiết lập của nó:

| Thiết lập | Mô tả |
|---|---|
| **Default agent** | **Set as default** đặt agent này mở đầu tiên. Click lần nữa để bỏ mặc định. |
| **Permissions** | Preset của agent này, hoặc preset được đặt cho mọi agent. Với Pi, mục này là `This CLI has no permission flag; the preset is ignored.` |
| **Found at** | Đường dẫn đã phát hiện. Chỉ hiển thị khi tìm thấy. |
| **Program** | Đường dẫn tùy chọn tới một binary khác. Khi được đặt, Manta chỉ dùng đường dẫn này. |
| **Extra arguments** | Được nối sau các argument của chính Manta. Dấu nháy được tôn trọng. Hỗ trợ `{{skill_file}}`, `{{mcp_config}}`, `{{session_dir}}`, `{{database}}` và `{{engine}}`. |
| **Accounts** | Hiển thị `Using <account>` và **Manage accounts**. Chỉ có với agent hỗ trợ nhiều tài khoản. |
| **Defaults** | **Reset defaults** xóa **Program** và **Extra arguments**. |

**Program** và **Extra arguments** được lưu khi bạn nhấn Enter hoặc rời khỏi ô.

Manta không có thiết lập model riêng. Hãy truyền model qua **Extra arguments**.

## Profile CLI tùy chỉnh

Thêm profile trong Settings → **Agents**, mục **Custom Agent Profiles**: nhập **Profile name** và một lệnh, rồi click **Add**. Cả hai ô đều bắt buộc. Lệnh nằm trên một dòng, và dấu nháy được tôn trọng:

```text
amp --context "{{skill_file}}"
```

| Placeholder | Được thay bằng |
|---|---|
| `{{skill_file}}` | Đường dẫn của file hướng dẫn |
| `{{mcp_config}}` | Đường dẫn của `mcp.json` cho session, hoặc rỗng khi thiếu binary `manta` |
| `{{session_dir}}` | Đường dẫn của thư mục session |
| `{{database}}` | Tên database |
| `{{engine}}` | Engine, như trong `MANTA_ENGINE` |

Placeholder dùng được trong tên chương trình và trong mọi argument. Profile nhận cùng biến môi trường, thư mục session, thư mục làm việc và token như agent tích hợp sẵn. Trạng thái của profile đến từ tiêu đề terminal, và profile không tiếp tục session sau khi khởi động lại.

Mỗi dòng profile có **Set default** (hoặc **Default** khi đó là mặc định), một switch bật tắt, và nút xóa. Xóa profile mặc định sẽ bỏ mặc định. **Custom command** dùng một lần từ menu **+** hoạt động giống vậy nhưng không được lưu.

## Tài khoản

Settings → **Accounts** cho phép bạn giữ nhiều tài khoản cho một agent, mỗi tài khoản trong thư mục config riêng. Tài khoản được hỗ trợ cho Claude Code, Codex, Gemini CLI, OpenCode, Goose và Devin.

| Agent | Biến thư mục Manta đặt cho tài khoản đã thêm |
|---|---|
| Claude Code | `CLAUDE_CONFIG_DIR` |
| Codex | `CODEX_HOME` |
| Gemini CLI | `GEMINI_CLI_HOME` |
| OpenCode | `XDG_CONFIG_HOME` và `XDG_DATA_HOME` |
| Goose | `GOOSE_PATH_ROOT` |
| Devin | `XDG_CONFIG_HOME` |

Trang luôn liệt kê Claude Code, Codex và Antigravity, còn các agent khác chỉ khi chúng đã được cài hoặc đã có tài khoản được thêm. Antigravity chỉ hiển thị tài khoản **System default** của nó, cho đồng hồ mức sử dụng.

### Dòng tài khoản

- **System default** là profile thông thường của bạn, ví dụ `~/.claude` hoặc `~/.codex`. Manta không bao giờ thay đổi hay xóa nó.
- Mỗi dòng hiển thị email, tổ chức và gói của tài khoản khi Manta đọc được. Nếu không, **System default** hiển thị thư mục của nó, còn tài khoản đã thêm hiển thị `Not signed in yet`.
- Click nút radio để dùng một tài khoản cho các lần khởi chạy mới. Tài khoản đang dùng hiển thị **In use**.
- **Rename** đổi tên một tài khoản đã thêm. **Sign in** đăng nhập lại tài khoản. Nút thùng rác gỡ một tài khoản đã thêm và xóa thư mục của nó.

### Thêm tài khoản

Click **Add account** cạnh tên agent.

- **Claude Code** và **Codex** đăng nhập mà không cần terminal. Manta chạy lệnh đăng nhập của chính CLI đó (`claude auth login --claudeai` hoặc `codex login`) ở chế độ nền và mở trang đăng nhập trong trình duyệt của bạn. Dòng tài khoản hiển thị `Signing in…` cùng **Copy link** (khi link đã sẵn sàng) và **Cancel**. Tài khoản chỉ được liệt kê khi đăng nhập xong, và được đặt tên theo email. Việc đăng nhập bỏ cuộc sau 10 phút.
- **Các agent khác** tạo tài khoản, đặt nó làm tài khoản đang dùng, đóng Settings và mở agent trong một tab mới, nơi bạn hoàn tất đăng nhập. Việc này cần một database đang mở. Nếu không, Manta hiển thị `Open a connection first to launch <agent> and complete sign-in.`

Nếu email đã được một tài khoản khác dùng, Manta không thêm nó và hiển thị `This account is already added.`

Khởi động một agent mới luôn dùng tài khoản đang dùng tại thời điểm đó. Các agent đang chạy giữ tài khoản mà chúng đã khởi động cùng.

### Đồng hồ mức sử dụng

Với Claude Code, Codex và Antigravity, Manta hiển thị quota 5 giờ và quota hàng tuần của từng tài khoản.

| Agent | Nguồn số liệu |
|---|---|
| Claude Code | Quota mà Claude báo cho hook status line khi nó chạy bên trong Manta. Trước đó, Manta ước tính hoạt động từ transcript cục bộ. |
| Codex | Log session cục bộ của Codex |
| Antigravity | `agy usage --json` |

Manta làm mới số liệu mỗi 5 phút và khi bạn chuyển, thêm hoặc gỡ một tài khoản.

Các thiết lập **Status bar**, trên cùng trang:

| Thiết lập | Tùy chọn | Mặc định |
|---|---|---|
| **Show usage meters** | Bật hoặc tắt. Hiển thị quota trên thanh trạng thái. | Bật |
| **Show as** | **Used** hoặc **Left** | **Used** |
| **Usage popover** | **Detailed** (một thanh tiến độ cho mỗi khung thời gian) hoặc **Compact** | **Detailed** |

**Refresh now** thu thập lại số liệu.

## MCP client bên ngoài

Các agent ở trên nhận session có phạm vi riêng. Để một MCP client không do Manta khởi chạy truy cập database của bạn, hãy dùng Settings → **MCP**. Xem [MCP server](/vi/docs/reference/mcp/).
