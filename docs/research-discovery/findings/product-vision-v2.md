# Healthcare Portal — Product Vision

## Tầm nhìn

> Kết nối người bệnh và cơ sở y tế trong một hành trình chăm sóc rõ ràng, từ đặt lịch đến theo dõi hồ sơ sau khám.

Healthcare Portal là cổng web cho người bệnh, lễ tân, bác sĩ và quản trị. Sản phẩm dự kiến giúp mỗi vai trò biết thông tin cần dùng, việc cần làm và giới hạn quyền của mình trên cùng nguồn dữ liệu.

## Giá trị đề xuất

| Vai trò | Giá trị dự kiến |
|---|---|
| Người bệnh | Chọn bác sĩ, theo dõi lịch, đặt cho người thân và đọc hồ sơ đúng tài khoản |
| Lễ tân | Thấy yêu cầu cần xử lý, kiểm tra giờ, phản hồi và tiếp đón đúng lịch |
| Bác sĩ | Xem lịch được phân công, ghi phiếu khám/đơn thuốc và bàn giao kết quả |
| Quản trị | Quản lý danh mục, tài khoản và quyền; theo dõi hoạt động từ dữ liệu có thật |

Các giá trị này là định hướng cần kiểm chứng. Chưa có bằng chứng sản phẩm giảm chờ, giảm công việc, tăng doanh thu hoặc cải thiện kết quả điều trị.

## Phạm vi sản phẩm

- Auth và phân quyền bốn vai trò.
- Bác sĩ, cơ sở, dịch vụ và lịch làm việc.
- Đặt lịch, phản hồi đổi giờ, xác nhận, hủy và phiếu QR.
- Tiếp đón, hàng chờ và thông tin theo yêu cầu.
- Phiếu khám, đơn thuốc và tệp kết quả riêng tư.
- Hồ sơ gia đình, tủ thuốc và nhật ký sử dụng.
- Chat riêng, thông báo trong ứng dụng, hồ sơ cá nhân.
- Danh mục, duyệt đánh giá, báo cáo và quản lý quyền.
- Supabase cho dữ liệu dùng chung và nhận thay đổi theo quyền.

AI y tế, cổng thanh toán online, camera QR, video khám, eKYC, BHYT tích hợp và thông báo ngoài ứng dụng cần quyết định/tích hợp riêng. Lựa chọn thanh toán tại cơ sở không phải giao dịch đã thu tiền.

## Mục tiêu của bài cuối kỳ

Hoàn thành các luồng xuyên suốt trên web, giải thích được quyết định sản phẩm và cách chia việc, kiểm chứng quyền/xung đột, có tài liệu và bằng chứng bàn giao. Không đồng nhất mục tiêu học phần với sản phẩm đã được phép vận hành y tế thực tế.

## Nguyên tắc

Một nguồn dữ liệu theo quyền; không coi gửi yêu cầu là đã xác nhận; không gộp người thân bằng tên; không ghi đè dữ liệu cũ khi xung đột; không báo thành công khi dịch vụ ngoài chưa hoạt động.

[Problem Statement](problem-statement.md) · [Journey](customer-journey-map.md) · [PRD](../../product-requirements/PRD.md).
