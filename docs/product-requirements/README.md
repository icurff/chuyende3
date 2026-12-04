# Product Requirements

Bộ yêu cầu cho Healthcare Portal web bốn vai trò, dùng React/Vite và Supabase. Đọc cùng [lộ trình project](../PROJECT-ROADMAP.md) và [phân công](../team/README.md).

| Tài liệu | Nội dung |
|---|---|
| [PRD](PRD.md) | Mục tiêu, phạm vi, chức năng, chất lượng và điều kiện bàn giao |
| [Business Rules](BUSINESS-RULES.md) | Quyền, trạng thái, dữ liệu và các bất biến |
| [User Stories](USER-STORIES.md) | US-W01–US-W28 và điều kiện chấp nhận |
| [Product Backlog](PRODUCT-BACKLOG.md) | Lát cắt tích hợp, ưu tiên, phụ thuộc và owner |
| [Traceability](TRACEABILITY.md) | Nhu cầu → chức năng → story → màn → task/test |
| [Test Data](TEST-DATA.md) | Fixture giả, kịch bản và cách ghi kết quả |

## Trạng thái

Frontend và nền Supabase đã có mã; build, unit, browser local và SQL local đã có báo cáo. Nhóm chưa tạo/cấu hình project Supabase được xác minh. Chưa có bằng chứng cloud giữa nhiều tài khoản/thiết bị, UAT hoặc nghiên cứu người dùng thật.

Các AC dưới đây là điều kiện nghiệm thu sản phẩm. Không tự coi tất cả đã đạt từ kết quả local hoặc số màn hình. Phạm vi các tích hợp ngoài được ghi trong PRD, không tự thêm AI y tế/thanh toán online vào trạng thái hoàn tất.

## Quy ước

Mã story dùng US-W để phân biệt bộ web với bộ đặt lịch ban đầu. Khi thay nghiệp vụ, sửa Business Rules, AC, backlog và traceability cùng nhau. Cập nhật qua PR có lý do và kiểm tra ảnh hưởng; estimate/tên người nhận chỉ ghi khi nhóm đã thống nhất.

Tài liệu ý tưởng và các báo cáo kỹ thuật trước vẫn có thể tra cứu trong Git hoặc [bản nguồn lưu](../archive/README.md); tài liệu đang dùng là bộ trong bảng trên.
