---
title: Agent CLI
description: Mọi lệnh, flag, biến môi trường và exit code của manta CLI mà agent dùng để truy cập database.
sidebar:
  order: 1
---

`manta` CLI là cách duy nhất để agent truy cập database. CLI giao tiếp với ứng dụng Manta đang chạy qua IPC cục bộ (Unix domain socket trên Linux và macOS, Named Pipe chỉ chủ sở hữu được truy cập trên Windows) và xác thực bằng token. Khi bạn khởi chạy agent từ một workspace, Manta thiết lập sẵn những thứ này cho bạn. Xem [Agents](../../guides/agents/).

## Cách dùng

```text
manta <command> [options]

commands:
  status
  schema [object]
  query <sql> [--limit N] [--open-tab]
  mutate <statement> --reason <why> [--preview <read query>]
  wait <approval-id>
  open <object>
  mcp [--socket <path>] [--token <token>]
```

`manta`, `manta help`, `manta -h` và `manta --help` in ra phần hướng dẫn này. Chạy `manta` không kèm lệnh sẽ in nó ra stderr và thoát với `1`.

Mỗi lệnh nhận tối đa một đối số vị trí (positional argument). Hãy đặt cả câu lệnh trong dấu nháy để thành một đối số:

```bash
manta query "SELECT id, email FROM users WHERE active"
```

Option không xác định (bất cứ thứ gì bắt đầu bằng `--` mà lệnh không nhận ra) là lỗi.

## Biến môi trường

| Biến | Ý nghĩa |
|---|---|
| `MANTA_SOCKET` | Đường dẫn của endpoint bridge. Bắt buộc với mọi lệnh trừ `mcp`. |
| `MANTA_TOKEN` | Token của session. Bắt buộc với mọi lệnh. |
| `MANTA_WAIT_SECS` | Thời gian `mutate` và `wait` chờ quyết định, tính bằng số giây nguyên. |

Agent khởi chạy từ Manta đã có sẵn các biến này. Nếu thiếu `MANTA_SOCKET` hoặc `MANTA_TOKEN`, lệnh thất bại với `MANTA_SOCKET is not set` hoặc `MANTA_TOKEN is not set`.

Nếu không đặt `MANTA_WAIT_SECS`, bridge chờ 90 giây. Giá trị bị giới hạn tối đa 600 giây và được nâng lên tối thiểu 1 giây.

## Các lệnh

### status

```bash
manta status
```

In ra connection mà session đang gắn với:

```text
connection: <name>
engine: <engine>
database: <database>
access_mode: <ReadOnly | ApprovalRequired | AutoApprove>
env: <Local | Staging | Prod>
```

### schema

```bash
manta schema            # every table and view with its columns
manta schema orders     # one object
```

In ra từng table hoặc view kèm các cột, kiểu dữ liệu, dấu `PK` và `NOT NULL`. Function, procedure, trigger, sequence, event và macro được liệt kê dưới `routines:`. Truyền tên một routine làm object để lấy DDL của nó.

### query

```bash
manta query "SELECT * FROM orders WHERE status = 'open'" --limit 50
manta query "SELECT count(*) FROM orders" --open-tab
```

| Flag | Ý nghĩa |
|---|---|
| `--limit N` | Số dòng tối đa trả về. Mặc định 1000. |
| `--open-tab` | Mở thêm kết quả trong một tab của Manta để bạn xem. |

`query` chỉ nhận câu lệnh đọc. Câu lệnh mà bộ phân loại (classifier) không đánh dấu là đọc sẽ bị từ chối với `statement is not read-only (...); use manta mutate for writes`. Đầu ra là một bảng văn bản căn cột, theo sau là dòng cuối như `(12 rows, 4 ms)`; `truncated` được thêm vào khi giới hạn đã cắt bớt kết quả.

Timeout query cho agent của connection được áp dụng (mặc định 30 giây, `0` nghĩa là không giới hạn). Xem [Connections](../../guides/connections/).

### mutate

```bash
manta mutate "UPDATE orders SET status = 'closed' WHERE id = 42" \
  --reason "close the order the customer cancelled" \
  --preview "SELECT * FROM orders WHERE id = 42"
```

| Flag | Ý nghĩa |
|---|---|
| `--reason <why>` | Bắt buộc. Hiển thị cho người duyệt trên thẻ approval. |
| `--preview <read query>` | Query đọc, không bắt buộc. Manta chạy nó và hiển thị tối đa 50 dòng cạnh câu lệnh. |

Kết quả phụ thuộc vào policy của connection:

- **Read-only**: câu lệnh bị chặn và lệnh thoát với `1`.
- **Approval required** (mặc định): câu lệnh được đưa vào ngăn approval (approval drawer). Lệnh chờ quyết định trong khoảng thời gian chờ. Nếu người duyệt chưa quyết định, lệnh in ra `still waiting for human approval; run: manta wait <id>` và thoát với `3`.
- **Auto-approve**: câu lệnh chạy ngay.

`mutate` từ chối câu lệnh đọc với `statement is read-only; use manta query for reads`.

Khi thành công, lệnh in ra `executed (<n> rows affected)`.

### wait

```bash
manta wait 6f1c2d3e-...
```

Tiếp tục chờ một approval do `mutate` trả về. Lệnh thoát với cùng các exit code như `mutate`.

### open

```bash
manta open orders
```

Mở một table hoặc view trong một tab của Manta, để bạn xem cùng dữ liệu với agent.

### mcp

```bash
manta mcp [--socket <path>] [--token <token>]
```

Chạy MCP server tích hợp qua stdio. Xem [MCP server](../mcp/).

## Câu lệnh session bị chặn

`USE`, `SET`, `RESET` và `ATTACH` được phân loại là chuyển session (session switch) và bị cả `query` lẫn `mutate` từ chối. Mỗi lần chạy dùng một connection lấy từ pool, nên trạng thái session sẽ không được giữ lại. Thay vào đó, hãy mở một workspace trên database kia.

## Đầu ra JSON

Mọi lệnh đều nhận `--json`. Khi đó stdout chỉ chứa tài liệu JSON do ứng dụng trả về. Với `mutate` và `wait` có exit code `3`, gợi ý `manta wait <id>` được ghi ra stderr để stdout vẫn là JSON hợp lệ.

```bash
manta query "SELECT id FROM users" --limit 5 --json
```

## Exit code

| Code | Ý nghĩa |
|---|---|
| `0` | OK, hoặc lệnh ghi đã được thực thi. |
| `1` | Lỗi, bị policy chặn, hoặc lệnh ghi đã được duyệt nhưng thất bại. |
| `2` | Bị người duyệt từ chối. Ghi chú của người duyệt, nếu có, được in ra dưới dạng `rejected by reviewer: <note>`. |
| `3` | Vẫn đang chờ. Chạy `manta wait <id>`. |
| `4` | Approval đã hết hạn hoặc bị hủy. |

Lỗi được ghi ra stderr với tiền tố `manta:`.

## Lỗi SSH host key

Nếu connection dùng SSH tunnel và host key chưa biết hoặc đã thay đổi, CLI thêm một gợi ý:

- Key chưa biết: `open Manta and trust the host key for this connection`.
- Không khớp: `the server's host key does not match the recorded one — verify it with your administrator`.

## Lệnh nội bộ

`manta agent-status` và `manta claude-statusline` tồn tại cho các tích hợp agent của chính Manta (status hook và status line của Claude Code). Bạn không cần gọi chúng.
