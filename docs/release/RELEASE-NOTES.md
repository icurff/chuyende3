# Release Notes — Unreleased / bản ứng viên
Chưa tạo tag hay phê duyệt release. Nguồn: PR #19, mã đã test 7b6c949, migrations 001–008; không đồng nhất main.
## Khả năng triển khai
Web bốn vai trò: Auth, danh mục, đặt hộ, đề nghị/phản hồi/chốt/hủy, QR, tiếp đón, phiếu khám/đơn/tệp private, thuốc/nhật ký, chat/thông báo, quản trị và cập nhật theo quyền.
## Sửa lỗi có bằng chứng
Guard URL bác sĩ/thành viên sai không tự thay người; ngày sinh gia đình và ngày nhật ký bắt buộc chuẩn; giới hạn hủy sau tiếp đón; xử lý cleanup và ownership. Xem [báo cáo sau sửa](../implementation/evidence/2026-12-09/round-02-fix-verification/index.html).
## Kiểm chứng
Nguồn ghi 40 unit, 115 SQL local, 14 script stub, 51 E2E fixture và 22 cloud checks đạt; hosted chức năng 57 pass/1 partial email. Đây là kết quả lịch sử trên commit nguồn, không phải lần chạy mới của đợt tài liệu.
Chưa nghiệm thu đủ 84 AC/UAT, recovery email trọn luồng, production chứa bản sửa, tải cao, screen reader hoặc Safari/Firefox. Main chunk ~674 kB là cảnh báo build.
## Chưa tích hợp
Thanh toán online, AI y tế, push/email nhắc lịch, camera QR, video/eKYC/BHYT và PDF đơn ký số. Phí tham khảo/unpaid không phải giao dịch.
## Triển khai
Chọn SHA/URL, review PR, đối chiếu migration/backend, Auth redirect, [smoke](SMOKE-CHECKLIST.md) và [gate](RELEASE-GATE.md). Không sửa migration đã áp dụng. Tài liệu không phải lệnh merge hoặc thay đổi backend live.
