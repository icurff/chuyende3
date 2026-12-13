# Hiện trạng và nguồn kiểm chứng

## Phiên bản

| Đối tượng | Trạng thái có nguồn |
|---|---|
| Mã được kiểm thử gần nhất | 7b6c9493b5ac6c7b8c1ba7c74610cc2922d34d43 |
| Hồ sơ trước đợt bổ sung này | a9ebd509fe7f67bc25e32d021d10daf418d90ae3 |
| Nhánh làm việc | docs/team-follow-up-3160836 |
| PR | [#19](https://github.com/icurff/chuyende3/pull/19) đang mở, chưa merge tại lần đối chiếu |
| Main | fa72a63b3f87742edddd82a165a770b9aa65e1d1 |
| Frontend | React / TypeScript / Vite |
| Backend | Supabase Auth, PostgreSQL/RLS, RPC, Storage private, Realtime |
| Migration đã kiểm chứng | 001–008; 008 có preflight và giữ ngày lịch sử |
| Preview / CI | Web checks và Vercel báo success ở snapshot nguồn |
| Production | Chưa xác nhận đã chứa bản sửa PR #19; không đồng nhất preview với main |

[Snapshot GitHub](verified-evidence.json) là ảnh chụp trạng thái, không phải giám sát trực tiếp. Không tự merge/deploy chỉ vì có hồ sơ này.

## Kiểm thử có bằng chứng

Nguồn chính: [baseline](../implementation/evidence/2026-12-09/round-02-fix-verification/baseline.json) và [báo cáo đầy đủ](../implementation/evidence/2026-12-09/round-02-fix-verification/index.html).

| Lớp | Kết quả đã ghi | Môi trường / giới hạn |
|---|---|---|
| Unit | 40 đạt | Vitest cục bộ |
| SQL/RLS | 115 đạt | PGlite; không phải 115 thao tác hosted |
| Cloud script | 14 đạt | Unit/stub của script |
| E2E | 51 đạt, không skipped/flaky | Chromium; fixture cục bộ ở ba kích thước |
| Cloud thật | 22 đạt | Auth/RPC/RLS/Storage với tài khoản QA |
| Route / quyền | 285 đạt, 0 lỗi JavaScript | 53 mẫu đường dẫn, ba kích thước |
| Kịch bản hosted | 57 đạt, 1 chưa trọn luồng | Email recovery chưa xác nhận thư đến/hoàn tất đổi mật khẩu |

Kết quả trên có thời điểm trong file nguồn; chưa chạy lại toàn bộ test ứng dụng trong đợt bổ sung tài liệu này.

## Giới hạn đang mở

- Chưa có bằng chứng phỏng vấn/quan sát người thật hoặc UAT được nhóm xác minh.
- Chưa nghiệm thu riêng đủ 84 AC, chưa đo outcome thực tế.
- Email recovery API nhận yêu cầu chưa chứng minh thư đến hay đổi mật khẩu hoàn tất.
- Chưa khẳng định tải, screen reader, Safari/Firefox hoặc máy quét vật lý.
- Thanh toán online, AI y tế, push/email nhắc lịch, camera QR và chữ ký số chưa được tích hợp.
- Tên, phí và hồ sơ QA là dữ liệu giả; không dùng làm bằng chứng khách hàng thật.

Phân biệt phạm vi nghiên cứu, triển khai, test và release bằng [sổ nguồn](../showcase/EVIDENCE-REGISTER.md).
