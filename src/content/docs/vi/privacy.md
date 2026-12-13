---
title: Chính sách quyền riêng tư
description: Ứng dụng Manta và website này thu thập gì, kết nối tới đâu, và dữ liệu của bạn được lưu ở đâu.
---

Cập nhật lần cuối: 13 tháng 12 năm 2026.

## Ứng dụng Manta

### Không có telemetry

Manta không thu thập gì về bạn. Mã nguồn không có telemetry, analytics hay báo cáo lỗi tự động, và không có tài khoản người dùng. Những nơi Manta tự liên hệ chỉ gồm GitHub để kiểm tra bản cập nhật (xem [Kiểm tra cập nhật](#update-checks)) và, nếu bạn kích hoạt key Pro, `billing.mantadb.dev` (xem [Kích hoạt giấy phép Pro](#pro-licence)). Bản Free không bao giờ liên hệ `billing.mantadb.dev`.

### Manta kết nối tới đâu

Manta chỉ kết nối tới những gì bạn thiết lập hoặc yêu cầu:

- các cơ sở dữ liệu, máy chủ SSH, lệnh tunnel, proxy và dịch vụ cloud (đăng nhập AWS IAM, dò RDS, Cloud SQL, Cloudflare tunnel) trong các kết nối của bạn;
- trang đăng nhập của nhà cung cấp agent, mở trong trình duyệt, khi bạn đăng nhập Claude Code hoặc Codex từ Settings;
- các link bạn bấm, như tài liệu hoặc trang mua Pro, mở trong trình duyệt.

<span id="update-checks"></span>

### Kiểm tra cập nhật

Các bản phát hành của Manta kiểm tra GitHub xem có phiên bản mới không:

- **Lấy gì:** `manifest.json` và chữ ký của nó từ [GitHub Releases](https://github.com/manta-db/manta/releases) của dự án. Với kênh Beta, Manta hỏi GitHub releases API (`api.github.com`) để tìm bản pre-release mới nhất.
- **Khi nào:** vài giây sau khi mở app, rồi cứ 6 giờ một lần, và khi bạn bấm **Check now**.
- **Gửi gì:** một request HTTPS thông thường với header `User-Agent: Manta/<version>`. Không kèm bất kỳ thông tin nào về bạn, các kết nối hay dữ liệu của bạn. GitHub thấy địa chỉ IP của bạn, như với mọi lượt tải; xem [tuyên bố quyền riêng tư của GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).
- **Tải về:** phiên bản mới chỉ được tải khi bạn bấm **Update**.
- **Tắt:** Settings → **Updates** → **Check for updates automatically**.

Bản build từ mã nguồn và bản dev không bao giờ kiểm tra cập nhật.

<span id="pro-licence"></span>

### Kích hoạt giấy phép Pro

- **Chỉ áp dụng cho Pro:** Bản Free không bao giờ liên hệ `billing.mantadb.dev`.
- **Khi nào:** Khi bạn bấm **Activate** hoặc **Remove key** trong Settings → **License**, và mỗi 24 giờ một lần ở chế độ nền khi giấy phép Pro đang hoạt động (để đồng bộ gia hạn và kiểm tra xem thiết bị có bị gỡ trên `billing.mantadb.dev/manage` hay không). Các máy đã kích hoạt vẫn tiếp tục hoạt động offline.
- **Gửi gì:** Key Pro của bạn, mã băm SHA-256 một chiều của machine ID (không bao giờ gửi số serial phần cứng thô), hostname của máy tính, tên hệ điều hành (`macos`, `windows`, hoặc `linux`), và phiên bản Manta.
- **Giới hạn thiết bị và quản lý:** Một giấy phép Pro kích hoạt được trên tối đa 3 thiết bị. Xem hoặc gỡ các thiết bị đang hoạt động tại [billing.mantadb.dev/manage](https://billing.mantadb.dev/manage).

### Agent là chương trình riêng

Các agent CLI bạn chạy từ Manta (Claude Code, Codex, Gemini CLI và các agent khác) là chương trình riêng. Chúng gửi prompt của bạn, và mọi dữ liệu chúng đọc qua CLI `manta`, tới nhà cung cấp của chúng theo chính sách quyền riêng tư của nhà cung cấp đó. Manta giới hạn kết nối mà mỗi agent được dùng và bắt mọi lệnh ghi phải chờ bạn duyệt, nhưng không kiểm soát những gì agent gửi tới nhà cung cấp.

### Dữ liệu lưu trên máy bạn

- **Mật khẩu và khóa** nằm trong keyring của hệ điều hành: Keychain trên macOS, Credential Manager trên Windows, Secret Service trên Linux.
- **Kết nối, cài đặt, tab và nội dung đang soạn** nằm trong thư mục cấu hình và dữ liệu của Manta.
- **Lịch sử truy vấn** được lưu trên máy, mặc định 90 ngày. Tắt hoặc đổi thời gian lưu trong Settings → **Data**.
- **Key Pro** và activation lease đã ký được lưu trong thư mục cấu hình của Manta và xác minh cục bộ không cần mạng khi khởi động (xem [Kích hoạt giấy phép Pro](#pro-licence)).

Ngoài việc kích hoạt giấy phép Pro, không dữ liệu nào trong số này được gửi tới nhóm phát triển Manta.

## Website này

mantadb.dev được host trên GitHub Pages, nơi ghi lại địa chỉ IP người truy cập vì lý do bảo mật; xem [tuyên bố quyền riêng tư của GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement). Các trang tải font từ Google Fonts. Website không tự đặt cookie và không dùng analytics.

## Liên hệ

Câu hỏi về quyền riêng tư: mở issue trên [GitHub](https://github.com/manta-db/manta/issues).
