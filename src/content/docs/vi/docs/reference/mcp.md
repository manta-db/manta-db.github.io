---
title: MCP server
description: Cách chạy stdio server manta mcp tích hợp sẵn, cách nó xác thực, và các tool cùng resource mà nó cung cấp.
sidebar:
  order: 2
---

`manta mcp` là một server Model Context Protocol giao tiếp bằng JSON-RPC qua stdio. Nó chuyển mọi lời gọi tới ứng dụng Manta đang chạy qua cùng IPC bridge cục bộ với [agent CLI](../agent-cli/), nên các quy tắc phân loại và approval giống hệt nhau. Nó hỗ trợ MCP protocol phiên bản `2025-03-26` và `2024-11-05`.

Ứng dụng desktop Manta phải đang chạy. Nếu không kết nối được tới bridge, các lời gọi tool thất bại với `Make sure the Manta desktop app is running and MCP Server is enabled.`

## Hai phạm vi

Server cung cấp bộ tool khác nhau tùy theo token mà nó chạy cùng.

| Phạm vi | Token lấy từ | Agent thấy gì |
|---|---|---|
| Worktree | Agent khởi chạy từ một database workspace trong Manta | Một connection và một database. Tool không nhận đối số `connection` hay `database`. |
| Workspace | Settings → MCP, dành cho MCP client bên ngoài | Mọi connection bạn cho phép trên trang MCP. Tool nhận đối số `connection` và `database` không bắt buộc. |

Khi bạn khởi chạy Claude Code, Codex hoặc OpenCode từ Manta, Manta đăng ký `manta mcp` với một token worktree cho session đó. Các agent khác nhận đường dẫn của một MCP config dựng sẵn trong `MANTA_MCP_CONFIG`. Xem [Agents](../../guides/agents/). Phần còn lại của mục này nói về client bên ngoài.

## Bật cho client bên ngoài

1. Mở Settings → MCP, hoặc chọn **MCP Server…** trong command palette, hoặc click **MCP** trong sidebar.
2. Bật **Enable local MCP bridge**. Manta tạo một token và hiển thị endpoint của bridge.
3. Trong **Clients**, chọn client của bạn và click **Copy config**.
4. Dán đoạn config vào chỗ client yêu cầu.
5. Trong **Allowed connections**, tắt mọi connection mà client bên ngoài không được thấy.

Manta có sẵn đoạn config cho các client sau:

| Client | Nơi đặt đoạn config |
|---|---|
| Claude Desktop | `claude_desktop_config.json` |
| Cursor | `~/.cursor/mcp.json` hoặc `.cursor/mcp.json` |
| Claude Code | Một lệnh `claude mcp add` để chạy trong terminal |
| Codex | `~/.codex/config.toml` |
| Antigravity | Một lệnh `agy mcp add` để chạy trong terminal |
| Windsurf | `~/.codeium/windsurf/mcp_config.json` |
| VS Code | `.vscode/mcp.json` (GitHub Copilot / VS Code) |
| Gemini CLI | `~/.gemini/settings.json` |
| OpenCode | `opencode.json` |
| Zed | `settings.json` của Zed |

Một đoạn config JSON trông như sau (đường dẫn là nơi `manta` được cài trên máy bạn):

```json
{
  "mcpServers": {
    "manta": {
      "command": "/path/to/manta",
      "args": ["mcp"],
      "env": {
        "MANTA_TOKEN": "<token>"
      }
    }
  }
}
```

Token luôn được truyền qua biến môi trường, không bao giờ qua đối số dòng lệnh.

:::caution
Token workspace cho MCP client quyền truy cập mọi connection được cho phép. Hãy giữ file config ở chế độ riêng tư. Token được lưu trong file tên `mcp_token` ở thư mục dữ liệu của Manta, với quyền chỉ chủ sở hữu trên Linux và macOS. Click **Regenerate token** để thu hồi token cũ; các client đang dùng nó sẽ ngừng hoạt động cho đến khi bạn dán config mới.
:::

## Chạy thủ công

```bash
manta mcp [--socket <path>] [--token <token>]
```

| Option | Mặc định |
|---|---|
| `--socket <path>` | `MANTA_SOCKET`, sau đó là endpoint mặc định của Manta (bên dưới). |
| `--token <token>` | `MANTA_TOKEN`. Bắt buộc. |

Endpoint mặc định khi không đặt `--socket` lẫn `MANTA_SOCKET`:

| OS | Đường dẫn |
|---|---|
| Linux | `$XDG_RUNTIME_DIR/manta/bridge.sock`, nếu không thì `~/.local/share/manta/run/bridge.sock` (hoặc dưới `$XDG_DATA_HOME`) |
| macOS | `$XDG_RUNTIME_DIR/manta/bridge.sock` nếu được đặt, nếu không thì `~/Library/Application Support/manta/run/bridge.sock` |
| Windows | Một Named Pipe suy ra từ `%APPDATA%\manta\run\bridge.sock` |

`MANTA_WAIT_SECS` đặt thời gian chờ mặc định cho `mutate` và `wait_approval`. MCP server mặc định chờ 30 giây và giới hạn thời gian chờ tối đa 60 giây.

## Tool trong phạm vi workspace

| Tool | Đối số | Chức năng |
|---|---|---|
| `list_connections` | không có | Liệt kê các connection được cho phép: id, tên, engine, tag môi trường, chế độ truy cập, database mặc định. Không bao giờ trả về secret. |
| `list_databases` | `connection` | Liệt kê các database trên một connection. |
| `get_schema` | `connection`, `database`?, `object`? | Table, view, cột, primary key, index và foreign key, cùng function, procedure, trigger, sequence, event và macro. Truyền một trong số đó làm `object` để lấy DDL của nó. |
| `query` | `connection`, `sql`, `database`?, `limit`?, `open_tab`? | Chạy một query read-only. Giới hạn mặc định 1000. `open_tab` mở thêm kết quả trong Manta. |
| `mutate` | `connection`, `statement`, `reason`, `database`?, `preview`?, `wait_secs`? | Gửi một câu lệnh ghi hoặc DDL qua policy của connection và ngăn approval. |
| `wait_approval` | `approval_id`, `wait_secs`? | Tiếp tục chờ một approval đang chờ duyệt hoặc đang thực thi. |
| `open_object` | `connection`, `object`, `database`? | Mở một tab table hoặc view trong Manta. |

`connection` là id của connection hoặc một tên connection duy nhất. Có thể bỏ `database` khi connection có database mặc định hoặc engine có sẵn một database mặc định (ví dụ `main` với SQLite và DuckDB, `postgres` với PostgreSQL).

## Tool trong phạm vi worktree

| Tool | Đối số |
|---|---|
| `status` | không có. Trả về tên connection, engine, database, tag môi trường và chế độ truy cập. |
| `get_schema` | `object`? |
| `query` | `sql`, `limit`?, `open_tab`? |
| `mutate` | `statement`, `reason`, `preview`?, `wait_secs`? |
| `wait_approval` | `approval_id`, `wait_secs`? |
| `open_object` | `object` |

Với protocol `2025-03-26`, tool mang annotation `readOnlyHint` và `destructiveHint`. `mutate` được đánh dấu là destructive.

## Ngôn ngữ query

- SQL engine: SQL. Câu lệnh đọc gồm `SELECT`, `WITH`, `EXPLAIN`, `SHOW`, và `SUMMARIZE` trên DuckDB.
- MongoDB: MQL dạng `db.<collection>.<op>(...)`. Câu lệnh đọc gồm `find`, `aggregate`, `countDocuments` và `distinct`; câu lệnh ghi gồm `insertOne`, `updateOne` và `deleteOne`.
- Redis, Valkey, KeyDB, Dragonfly: lệnh Redis CLI. Lệnh đọc gồm `GET`, `SCAN` và `HGETALL`; lệnh ghi gồm `SET`, `HSET` và `DEL`.

## Kết quả của mutate

| `status` | Ý nghĩa |
|---|---|
| `executed` | Câu lệnh đã chạy. Kèm `rows_affected` và `execution_time_ms`. |
| `pending` | Đang chờ trong ngăn approval. Gọi `wait_approval` với `approval_id`. |
| `executing` | Đã duyệt và đang chạy. Gọi `wait_approval` để lấy kết quả. Kèm câu lệnh được chạy và việc người duyệt có sửa nó hay không. |

Từ chối, lỗi thực thi, hết hạn và hủy được trả về dưới dạng lỗi tool, ví dụ `Mutation rejected by reviewer: <note>`.

## Resource

Phạm vi worktree:

- `manta://status`: trạng thái connection và chế độ truy cập.
- `manta://schema`: schema của database đang hoạt động.

Phạm vi workspace:

- `manta://connections`: các connection được cho phép, không kèm secret.
- `manta://connection/{connection}/{database}/schema`: schema của bất kỳ connection và database nào được cho phép. Hãy percent-encode các đoạn có chứa `/` hoặc khoảng trắng. Manta cũng liệt kê resource này cho mỗi connection có database mặc định.
