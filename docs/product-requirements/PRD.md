# Healthcare Portal — Product Requirements Document

## 1. Sản phẩm và mục tiêu

Healthcare Portal là project web cuối kỳ môn Quản lý dự án với Agile/Scrum, phát triển theo hướng chức năng của [MediCare Plus](https://github.com/nguyenthaison2408/medicare-plus). Sản phẩm kết nối người bệnh, lễ tân, bác sĩ và quản trị từ đặt lịch đến theo dõi hồ sơ.

Mục tiêu học phần: một sản phẩm chạy xuyên suốt, giải thích được quyết định từ research/design tới yêu cầu, có phân công/PR/test và bằng chứng bàn giao. Giá trị người dùng vẫn là giả thuyết cần kiểm chứng; chưa có cam kết giảm thời gian chờ, chi phí hoặc cải thiện kết quả điều trị.

## 2. Người dùng và nhu cầu

P01 người bệnh/người đặt hộ; P02 lễ tân; P03 bác sĩ; P04 quản trị. [Personas](../research-discovery/findings/user-personas.md) và nhu cầu N01–N07 trong [Problem Statement](../research-discovery/findings/problem-statement.md) là căn cứ định hướng, chưa phải kết quả phỏng vấn.

## 3. Luồng sản phẩm chính

Tìm bác sĩ/cơ sở → chọn người khám và gửi yêu cầu → lễ tân xác nhận hoặc đề nghị giờ → người bệnh phản hồi → lễ tân kiểm tra lại và chốt → phiếu QR → tiếp đón đúng ngày → gọi vào khám → bác sĩ lưu phiếu/đơn thuốc/tệp → người bệnh đọc và trao đổi theo quyền.

Giữ đủ nhánh từ chối, hủy hợp lệ, hết chỗ, sai mã, thiếu quyền, revision cũ và mất kết nối. [Journey](../research-discovery/findings/customer-journey-map.md).

## 4. Phạm vi chức năng

| Mã | Nhóm chức năng | Vai trò / kết quả |
|---|---|---|
| FR-W01 | Auth và tài khoản | Đăng ký patient, đăng nhập/khôi phục, hồ sơ cá nhân; quyền do server quyết định |
| FR-W02 | Danh mục công khai | Bác sĩ, cơ sở, dịch vụ, tìm/lọc, thông tin và bác sĩ đã lưu |
| FR-W03 | Đặt và theo dõi lịch | Chọn lịch hợp lệ, tách người liên hệ/người khám, mã yêu cầu và lịch sử |
| FR-W04 | Xử lý và đổi/hủy | Lễ tân tìm/lọc, xác nhận đúng giờ, đề nghị/phản hồi theo vòng, hủy có lý do |
| FR-W05 | QR và tiếp đón | Phiếu từ lịch confirmed, kiểm tra đúng ngày, cấp số và gọi khám |
| FR-W06 | Lịch và người bệnh của bác sĩ | Chỉ lịch được phân công và thông tin theo yêu cầu |
| FR-W07 | Phiếu khám, đơn thuốc, kết quả | Bác sĩ ghi đúng lượt, người bệnh đọc của mình; Storage private |
| FR-W08 | Gia đình | CRUD hồ sơ thành viên, patientProfileId, đặt hộ và truy vết đúng người |
| FR-W09 | Thuốc và nhật ký | Ghi thông tin theo đơn, tồn/hạn dùng/giờ nhắc và ghi nhận sử dụng |
| FR-W10 | Chat và thông báo | Hội thoại riêng hai chiều; cập nhật trong ứng dụng và tùy chọn |
| FR-W11 | Quản trị danh mục/quyền | Bác sĩ/cơ sở/dịch vụ, liên kết doctor, cấp/thu vai trò, duyệt đánh giá |
| FR-W12 | Báo cáo | Từ dữ liệu hiện có, phân biệt trạng thái; không suy ra doanh thu chưa xác thực |
| FR-W13 | Dữ liệu dùng chung | Supabase RLS/RPC/Realtime; transaction, idempotency, revision và quyền tệp |
| FR-W14 | Hỗ trợ và trạng thái hệ thống | FAQ, loading/empty/error/permission/conflict, responsive và giới hạn tích hợp |

## 5. Phạm vi tích hợp

**Đã triển khai và có bằng chứng:** React/TypeScript/Vite, Supabase Auth/RPC/RLS/Storage/Realtime, migrations 001–008 và seed; local adapter dùng khi chưa cấu hình. Xem [hiện trạng](../course/CURRENT-STATE.md) để biết commit và phạm vi từng lớp test.

**Cần hoàn tất:** đối chiếu [84 AC](AC-SIGNOFF.csv), UAT người thật, recovery email trọn luồng, xác nhận URL/SHA production và [gate release](../release/RELEASE-GATE.md). Không xem kết quả QA hosted là nghiệm thu nhu cầu.

**Chưa tích hợp dịch vụ:** AI y tế, cổng thanh toán online, camera QR, video khám, eKYC, BHYT và email/push lịch hẹn. Trang hỗ trợ tìm trong hướng dẫn. Lựa chọn thanh toán tại cơ sở lưu unpaid. Không tự báo đã thu tiền, gửi thông báo hoặc gọi AI thành công.

## 6. Kiến trúc và dữ liệu

Frontend dùng provider chung. Cloud đọc qua Data API/RLS và ghi qua RPC. PostgreSQL quản lý quyền, transaction và unique index; Realtime nhận thay đổi rồi đọc lại dữ liệu được phép xem. Storage lưu tệp riêng tư.

Các thực thể: portal_profiles, portal_catalog, portal_requests, portal_operations, portal_entries và bucket medical-documents. Dữ liệu tách theo bản ghi/chủ tài khoản; không dùng một JSON toàn phòng khám cho mọi người ghi chung. [Kiến trúc](../implementation/ARCHITECTURE-WEB-SUPABASE.md) · [Thiết lập Supabase](../../supabase/README.md).

## 7. Chất lượng và quyền

| Mã | Yêu cầu |
|---|---|
| NFR-W01 | Quyền tại server; patient chỉ dữ liệu của mình, doctor đúng phân công; lễ tân không đọc ghi chú lâm sàng/tệp riêng tư |
| NFR-W02 | Một slot chỉ có một confirmed; revision cũ bị từ chối; retry không nhân đôi sự kiện |
| NFR-W03 | Đổi tài khoản xóa dữ liệu người trước; cloud lỗi không trộn fixture; trạng thái kết nối trung thực |
| NFR-W04 | Dùng được ở 375/768/1440px, có focus/label; cần đánh giá thêm bàn phím, zoom và screen reader |
| NFR-W05 | Có log/bằng chứng kiểm tra không chứa khóa bí mật hoặc dữ liệu y tế thật |
| NFR-W06 | Thiết lập, chạy và kiểm tra lại được từ repository; cấu hình public qua env và migration có truy vết |

Chưa cam kết tải, độ trễ, tỷ lệ uptime hoặc mức sử dụng khi chưa có phép đo trên môi trường mục tiêu.

## 8. Điều kiện nghiệm thu

Đối chiếu [US-W01–US-W28](USER-STORIES.md), [Business Rules](BUSINESS-RULES.md) và dữ liệu giả trong [Test Data](TEST-DATA.md). Nghiệm thu cả kết quả được phép và bị từ chối.

Để báo hoàn tất dùng chung cần một luồng qua cloud giữa các tài khoản, kiểm tra chốt slot/xung đột, quyền hồ sơ/chat/tệp, đăng xuất/đổi tài khoản và reconnect. Bản local giúp review giao diện, không thay bằng chứng hosted.

[Backlog](PRODUCT-BACKLOG.md) và [Traceability](TRACEABILITY.md) xác định thứ tự bàn giao. QA ghi AC đạt/chưa đạt/chưa chạy và bằng chứng cụ thể.

## 9. Giả định và điều còn thiếu

Chưa có phỏng vấn người thật, rubric chi tiết, lịch/estimate đã nhóm xác nhận, cơ sở tham gia hoặc dữ liệu vận hành được xác minh. Tên/mức phí/danh mục khởi tạo là dữ liệu phát triển cần thay thông tin được cho phép trước khi công bố.
