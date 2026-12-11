---
title: Agents
description: Khởi chạy agent CLI lập trình của riêng bạn cạnh database, và xem Manta gắn những gì vào session của nó.
sidebar:
  order: 2
---

Manta không đi kèm agent riêng. Manta chạy agent CLI mà bạn vẫn dùng trong một tab terminal cạnh các table, và kết nối nó với database đang hoạt động qua `manta` CLI và MCP server.

## Agent được hỗ trợ

| Agent | Lệnh Manta chạy |
|---|---|
| Claude Code | `claude` |
| Codex | `codex` |
| Gemini CLI | `gemini` |
| OpenCode | `opencode` |
| Antigravity | `agy` (hoặc `antigravity`) |
| Cursor Agent | `cursor-agent` |
| Aider | `aider` |
| Goose | `goose` |
| Devin | `devin` |
| Pi | `pi` |

Bạn cũng có thể lưu [profile CLI tùy chỉnh](#profile-cli-tùy-chỉnh) hoặc chạy một lệnh tùy chỉnh dùng một lần.

### Phát hiện

Manta tìm từng lệnh trong `PATH` của bạn. Trên Linux và macOS, Manta còn đọc `PATH` của login shell, và kiểm tra các thư mục cài đặt phổ biến như `~/.local/bin`, `~/.cargo/bin`, `~/.bun/bin`, `~/.volta/bin`, shim của mise và asdf, thư mục Node mới nhất của nvm, các thư mục Homebrew trên macOS, và `/snap/bin` trên Linux. Việc phát hiện chạy lúc khởi động. Click **Refresh** trong Settings → Agents để quét lại.

## Khởi chạy agent

Agent luôn được khởi chạy cho workspace đang hoạt động: một connection và một database.

- Click **+** trong hàng tab và chọn một agent. Menu liệt kê các agent đã cài và đang bật, agent mặc định đứng đầu. Nếu chưa cài agent nào, menu hiển thị **Configure AI Agents…**.
- Trong command palette, chạy **Launch &lt;agent name&gt;**. Các thao tác này xuất hiện khi có database đang mở.
- Mở menu **+** bằng phím tắt chia pane để đặt agent bên phải hoặc bên dưới pane đang focus. Xem [Phím tắt](../../reference/shortcuts/).
- Chọn **Custom command** trong menu **+**, gõ một dòng lệnh như `aider --model sonnet`, và click **Open as tab**.

Bạn có thể chạy nhiều agent trên cùng một database. Mỗi agent có session và token riêng. Tên trùng được đánh số, ví dụ `Claude Code 2`.

:::caution
Agent truy cập database qua binary `manta` nằm cạnh `manta-app`. Nếu thiếu binary này, pane của agent hiển thị cảnh báo và agent không thể truy cập database. Xem [Cài đặt](../../start/install/).
:::

## Những gì Manta gắn vào session

### Biến môi trường

| Biến | Giá trị |
|---|---|
| `MANTA_SOCKET` | Endpoint của bridge cục bộ |
| `MANTA_TOKEN` | Token chỉ dành cho session này |
| `MANTA_CONNECTION` | Id của connection |
| `MANTA_DATABASE` | Tên database |
| `MANTA_ENGINE` | Engine |
| `MANTA_MODE` | Chế độ truy cập của connection |
| `MANTA_SKILL_FILE` | Đường dẫn của file hướng dẫn |
| `MANTA_MCP_CONFIG` | Đường dẫn của MCP config cho session (chỉ khi có binary `manta`) |
| `PATH` | Thư mục của binary `manta` đứng đầu, sau đó là thư mục của chính agent và các thư mục tìm kiếm |

Mọi biến `MANTA_*` trong môi trường của chính Manta đều bị xóa trước khi agent khởi động.

### Hướng dẫn cho agent

Manta ghi một file hướng dẫn cho mỗi session. File này yêu cầu agent chỉ dùng `manta` CLI, chạy `manta status` và `manta schema` trước khi viết query, gửi lệnh ghi qua `manta mutate` kèm lý do và preview, và giải thích ý nghĩa của từng exit code. Sau đó file thêm engine, database và chế độ truy cập đang hoạt động, cùng ghi chú cho dialect của engine đó: quy tắc đặt dấu nháy, `LIMIT` so với `TOP`, cú pháp MQL của MongoDB, lệnh Redis, và tương tự.

Cách mỗi agent nhận hướng dẫn và MCP:

| Agent | Hướng dẫn | MCP |
|---|---|---|
| Claude Code | `--append-system-prompt-file` | `--mcp-config` với `mcp.json` của session |
| Codex | `-c developer_instructions=...` | `-c mcp_servers.manta...` |
| OpenCode | `OPENCODE_CONFIG_CONTENT` | Cùng biến đó |
| Gemini CLI | `GEMINI_SYSTEM_MD` | Chỉ `MANTA_MCP_CONFIG` |
| Antigravity | `--add-dir` với thư mục session | Chỉ `MANTA_MCP_CONFIG` |
| Aider | `--read` | Chỉ `MANTA_MCP_CONFIG` |
| Pi | `--append-system-prompt` | Chỉ `MANTA_MCP_CONFIG` |
| Cursor Agent, Goose, Devin | Chỉ biến môi trường | Chỉ `MANTA_MCP_CONFIG` |

Với agent không có flag tương ứng, thêm `{{skill_file}}` hoặc `{{mcp_config}}` vào **Extra arguments** trong Settings → Agents.

### File session nằm ngoài repository của bạn

Manta ghi file hướng dẫn và MCP config vào một thư mục session riêng trong thư mục dữ liệu của chính nó, không ghi vào dự án của bạn. Thư mục này bị xóa khi session kết thúc, và phần còn sót lại được dọn ở lần khởi động tiếp theo. Bản thân agent vẫn có thể sửa file trong thư mục làm việc của nó.

Thư mục làm việc là thư mục repository gắn với connection, nếu bạn đã đặt trong form connection. Nếu không, đó là một thư mục tạm (scratch) bên trong thư mục dữ liệu của Manta. Header của pane hiển thị `repo` hoặc `scratch`.

### Phạm vi

Token của session gắn với một connection và một database. Bridge từ chối mọi request cố nhắm tới connection hoặc database khác. Thay đổi về tên connection, tag môi trường, chế độ truy cập và timeout query cho agent sẽ tới các session đang chạy ở request tiếp theo của chúng.

Khi bạn đóng tab agent, Manta thu hồi token, hủy các approval đang chờ của session và xóa thư mục session. Khi tiến trình agent thoát, token bị thu hồi và tab vẫn mở, được đánh dấu là đã thoát.

## Trạng thái agent

Manta hiển thị trạng thái của từng agent trong mục **Agents** của sidebar và trong header của pane: **Working**, **Needs you**, **Done**, **Idle** hoặc **Exited**.

- Claude Code báo trạng thái qua các hook mà Manta thêm cho session.
- Codex báo khi một lượt kết thúc.
- Các agent khác được theo dõi qua tiêu đề terminal của chúng.

Một approval đang chờ từ agent luôn đánh dấu agent đó là **Needs you**.

## Khôi phục session

Các tab agent đang mở sẽ trở lại sau khi Manta khởi động lại. Một tab được khôi phục sẽ khởi động khi bạn chuyển sang database của nó.

- Claude Code tiếp tục cùng cuộc hội thoại nếu transcript của nó vẫn còn.
- Codex tiếp tục thread của nó khi Manta đã thấy thread id.
- Pi tiếp tục từ một file session mà Manta giữ cho nó.
- Các agent khác và profile tùy chỉnh bắt đầu session mới.

## Thiết lập agent

Settings → Agents có một dòng cho mỗi agent tích hợp sẵn:

- **Default agent**: được mở đầu tiên từ **+**.
- **Found at**: đường dẫn đã phát hiện.
- **Program**: đường dẫn tùy chọn tới một binary khác.
- **Extra arguments**: được nối vào cuối cùng. Hỗ trợ `{{skill_file}}` và `{{mcp_config}}`.
- **Reset defaults**, và một switch để bật hoặc tắt agent.

Manta không có thiết lập model hay permission mode riêng. Hãy truyền chúng qua **Extra arguments**.

## Profile CLI tùy chỉnh

Thêm profile trong Settings → Agents, mục **Custom Agent Profiles**: nhập **Profile name** và một lệnh, rồi click **Add**. Lệnh nằm trên một dòng, và dấu nháy được tôn trọng:

```text
amp --context "{{skill_file}}"
```

Placeholder: `{{skill_file}}`, `{{mcp_config}}`, `{{session_dir}}`, `{{database}}` và `{{engine}}`. Profile nhận cùng biến môi trường và thư mục session như agent tích hợp sẵn. Mỗi profile có thể được bật, tắt, đặt làm mặc định hoặc xóa.

## Tài khoản

Settings → Accounts cho phép bạn giữ nhiều tài khoản cho một agent, mỗi tài khoản trong thư mục config riêng.

- **System default** là profile thông thường của bạn, ví dụ `~/.claude` hoặc `~/.codex`. Manta không bao giờ thay đổi hay xóa nó.
- **Add account** tạo một thư mục riêng trong thư mục dữ liệu của Manta và đăng nhập. Claude Code và Codex đăng nhập qua trình duyệt. Các agent khác mở một tab để hoàn tất đăng nhập, việc này cần một connection đang mở.
- Chọn một tài khoản để dùng nó cho các lần khởi chạy mới.

Hỗ trợ cho Claude Code, Codex, Gemini CLI, OpenCode, Goose và Devin. Không hỗ trợ cho Antigravity, Cursor Agent, Aider và Pi.

### Đồng hồ mức sử dụng

Với Claude Code, Codex và Antigravity, Manta có thể hiển thị quota 5 giờ và quota hàng tuần trên thanh trạng thái. Bật bằng **Show usage meters** trong Settings → Accounts, và chọn hiển thị quota đã dùng hay quota còn lại.
