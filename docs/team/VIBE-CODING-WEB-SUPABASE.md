# Phân công hiện hành — web cuối kỳ + Supabase

**04/12/2026 · 3 người phát triển + bạn phụ trách QA/sửa lỗi.** Tài liệu này cập nhật phương án trước theo yêu cầu mở rộng MediCare Plus trên web. Chưa gán tên hoặc thời gian giả cho thành viên.

Bản nền đã có frontend cho bốn vai trò, migration/RPC/RLS/Supabase client và kiểm thử cục bộ. Công việc của nhóm là review, hoàn thiện và tích hợp trên project dùng chung; không coi mã đã sinh là bằng chứng các thành viên đã làm hoặc AC đã được nghiệm thu.

| Người | Sở hữu chính | Đầu việc tiếp theo | Bằng chứng bàn giao |
|---|---|---|---|
| Thành viên 1 | Frontend người bệnh | Review tổng quan/bác sĩ/cơ sở/dịch vụ; đặt lịch/người thân; phiếu QR; hồ sơ/thuốc/tin nhắn; nối dữ liệu cloud đã có adapter; xử lý UX/lỗi/responsive | PR theo luồng; ảnh; test; danh sách AC thực sự chạy |
| Thành viên 2 | Frontend lễ tân/bác sĩ/quản trị, UI chung | Review lịch/tiếp đón/hàng chờ; phiếu khám/kết quả; quản lý danh mục/quyền; giữ tokens và thành phần thống nhất; thử xung đột revision với thành viên 1/3 | PR khu vực chuyên môn; minh chứng đúng vai trò; test nhập/lưu/kết quả |
| Thành viên 3 | Supabase và tích hợp | Tạo project; áp dụng năm migration/seed; Auth/redirect; bootstrap admin; liên kết doctor UUID; kiểm chứng RLS/Storage/Realtime giữa tài khoản/máy; migration ledger; chuẩn bị cấu hình deploy | Project chạy chung; log migration; kịch bản hai tài khoản; cấu hình public mẫu không chứa bí mật |
| Bạn | QA + sửa lỗi | Review luồng xuyên suốt và quyền; ghi bug/retest; đối chiếu bài chấm/PRD; sửa lỗi với phạm vi rõ; tổng hợp bằng chứng báo cáo | Bug list; test report; trạng thái AC và giới hạn còn mở |

## Cách bắt đầu

1. Cả ba người chạy `npm run setup` rồi `npm run dev`; đọc [screen map](../implementation/FRONTEND-SCREEN-MAP.md), [PRD v0.3](../product-requirements/PRD-WEB-v0.3.md).
2. Người 3 thiết lập theo [Supabase README](../../supabase/README.md). Hai bạn FE có thể review giao diện cục bộ trong lúc chờ.
3. Thống nhất dữ liệu kiểm thử giả và các tài khoản người bệnh/lễ tân/bác sĩ/quản trị. Mỗi người dùng tài khoản riêng.
4. Chạy một lượt: người bệnh đặt → lễ tân đề nghị → người bệnh đồng ý → lễ tân chốt → QR/tiếp đón đúng ngày → bác sĩ lưu phiếu/tệp → người bệnh đọc.
5. Thử hai tài khoản sửa cùng danh mục, hai lượt chốt cùng slot, xem nhầm hồ sơ/chat/tệp và đăng xuất đổi tài khoản. Giữ nguyên bằng chứng lỗi để sửa.
6. Chỉ sau khi kiểm chứng hosted mới báo đã đồng bộ realtime và dùng chung giữa thiết bị.

## Ranh giới sửa mã

- Người 1: Home, CatalogPages, AppointmentPages, HealthPages, CommunicationPages, Booking.
- Người 2: StaffPages, AdminUsers, Shell, UI/tokens và responsive.
- Người 3: supabase/, lib/supabase, PortalProvider và hợp đồng RPC.
- App.tsx, domain/model.ts và các type dùng chung cần phối hợp trước khi đổi. Bạn QA/sửa lỗi có thể sửa ở các vùng này với ghi rõ tác động.

Dùng nhánh/PR nhỏ; không chia thành ba kho dữ liệu hoặc tự đổi enum trạng thái. Estimate/ngày hoàn thành cần nhóm xác nhận theo năng lực và lịch thật. Tài liệu nghiên cứu người dùng vẫn cần bổ sung riêng.
