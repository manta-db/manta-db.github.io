---
title: Chính sách quyền riêng tư
description: Ứng dụng Manta và website này thu thập gì, kết nối tới đâu, và dữ liệu của bạn được lưu ở đâu.
---

Cập nhật lần cuối: 13 tháng 12 năm 2026.

## Ứng dụng Manta

### Không có telemetry

Manta không thu thập gì về bạn. Mã nguồn không có telemetry, analytics hay báo cáo lỗi tự động, không có tài khoản người dùng, và không tự kiểm tra cập nhật.

### Manta kết nối tới đâu

Manta chỉ kết nối tới những gì bạn thiết lập hoặc yêu cầu:

- các cơ sở dữ liệu, máy chủ SSH, lệnh tunnel, proxy và dịch vụ cloud (đăng nhập AWS IAM, dò RDS, Cloud SQL, Cloudflare tunnel) trong các kết nối của bạn;
- trang đăng nhập của nhà cung cấp agent, mở trong trình duyệt, khi bạn đăng nhập Claude Code hoặc Codex từ Settings;
- các link bạn bấm, như tài liệu hoặc trang mua Pro, mở trong trình duyệt.

### Agent là chương trình riêng

Các agent CLI bạn chạy từ Manta (Claude Code, Codex, Gemini CLI và các agent khác) là chương trình riêng. Chúng gửi prompt của bạn, và mọi dữ liệu chúng đọc qua CLI `manta`, tới nhà cung cấp của chúng theo chính sách quyền riêng tư của nhà cung cấp đó. Manta giới hạn kết nối mà mỗi agent được dùng và bắt mọi lệnh ghi phải chờ bạn duyệt, nhưng không kiểm soát những gì agent gửi tới nhà cung cấp.

### Dữ liệu lưu trên máy bạn

- **Mật khẩu và khóa** nằm trong keyring của hệ điều hành: Keychain trên macOS, Credential Manager trên Windows, Secret Service trên Linux.
- **Kết nối, cài đặt, tab và nội dung đang soạn** nằm trong thư mục cấu hình và dữ liệu của Manta.
- **Lịch sử truy vấn** được lưu trên máy, mặc định 90 ngày. Tắt hoặc đổi thời gian lưu trong Settings → **Data**.
- **Key Pro** được kiểm tra ngay trên máy bạn, không cần mạng. Manta không gửi nó đi đâu.

Không dữ liệu nào trong số này được gửi tới nhóm phát triển Manta.

## Website này

mantadb.dev được host trên GitHub Pages, nơi ghi lại địa chỉ IP người truy cập vì lý do bảo mật; xem [tuyên bố quyền riêng tư của GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement). Các trang tải font từ Google Fonts. Website không tự đặt cookie và không dùng analytics.

## Liên hệ

Câu hỏi về quyền riêng tư: mở issue trên [GitHub](https://github.com/manta-db/manta/issues).
