---
title: So sánh và đồng bộ
description: So sánh schema hoặc dữ liệu của hai database và tạo SQL để đưa database đích về giống database nguồn.
sidebar:
  order: 5
---

Compare & Sync so sánh database nguồn (source) với database đích (target) và tạo SQL để đích khớp với nguồn.

Mở bằng `Ctrl+Shift+Y` (trên macOS là `Cmd+Shift+Y`), **Compare & Sync…** trong menu của database, **Compare & Sync** trong menu **+**, hoặc **Compare & Sync Databases…** trong command palette.

## Chế độ Schema

**Schema** so sánh bảng, view và routine. Mỗi đối tượng được đánh dấu **Only Source**, **Different**, **Only Target** hoặc **Identical**. Lọc theo **All**, **Tables**, **Views** hoặc **Routines**, và chọn từng đối tượng hoặc chọn nhanh bằng **Safe**, **All** hoặc **None**.

Manta sắp xếp các câu lệnh được tạo sao cho khóa ngoại chỉ được tạo sau các bảng mà nó tham chiếu.

Đồng bộ schema tự động hoạt động giữa các database cùng họ engine:

- PostgreSQL với PostgreSQL
- SQLite với SQLite
- MySQL hoặc MariaDB với MySQL hoặc MariaDB

Các cặp khác vẫn so sánh được, nhưng đồng bộ schema bị tắt.

## Chế độ Rows

**Rows** so sánh dữ liệu của một bảng ở hai phía theo các cột khóa bạn chọn, kèm bộ lọc `WHERE` tùy chọn. Tối đa 50.000 dòng mỗi phía được so sánh. Giá trị được chuyển đổi giữa các engine khi cần.

## Xem lại và áp dụng

Pane **Live SQL** hiện SQL được tạo khi bạn chọn đối tượng.

- **Copy SQL** sao chép SQL.
- **Open in Query** mở SQL trong một tab query trên database đích, để bạn tự sửa và chạy.
- **Apply Sync…** chạy SQL sau khi bạn xác nhận. Với database đích gắn tag `prod`, bạn phải gõ tên database.

Apply bị chặn khi connection đích là read-only, khi hai engine khác nhau trong lúc đồng bộ schema, hoặc khi kết quả so sánh dòng bị cắt bớt. Trên PostgreSQL và SQLite, việc đồng bộ chạy trong một transaction. MySQL và MariaDB tự commit các câu lệnh DDL, nên một lần đồng bộ schema thất bại có thể để lại các câu lệnh trước đó đã được áp dụng.

:::note
Compare & Sync là công cụ cho bạn, không phải cho agent. **Apply Sync** chạy trực tiếp sau khi bạn xác nhận và không đi qua ngăn approval.
:::

Các preset so sánh có thể được lưu và dùng lại.
