# FE1-06 — Theo dõi, phản hồi, hủy, QR và chi phí

## Phạm vi đối chiếu

- `AppointmentPages.tsx`: danh sách/tab/search, hủy, QR ticket, payment preference.
- `Lookup.tsx`: tra cứu mã yêu cầu và danh sách gần đây.
- `RequestDetail.tsx`: trạng thái, vòng đề nghị, phản hồi, hủy, revision/stale, timeline.
- `domain/model.ts`, `PortalProvider.tsx`, booking RPC và payment entry policy.
- US-W06, US-W09, US-W10, US-W11; BR-W05/06/08/09/18.

## Phát hiện và thay đổi

| Mức | Phát hiện | Thay đổi |
|---|---|---|
| P1 | Danh sách lịch hẹn vẫn hiện nút hủy sau khi người bệnh đã được tiếp đón nhưng chưa có phiếu khám | Ẩn nút hủy khi request có checkin; RequestDetail vẫn khóa theo checkin/record và server vẫn là nguồn quyết định |
| P1 | QR state của Ticket không được xóa khi route chuyển sang request confirmed khác; trong lúc QR mới tạo bất đồng bộ có thể còn ảnh cũ | Xóa QR và lỗi cũ trước mỗi lần tạo theo request/status hiện tại |
| P2 | Payment page có thể làm người dùng hiểu nhầm phương thức lưu là đã thu tiền | Hiển thị rõ trạng thái unpaid và thông báo riêng khi request đã hủy; không có cổng thanh toán online |
| P2 | Nhãn thao tác hủy ở màn patient ghi “thay người đặt”, không đúng ngữ cảnh | Phân biệt nhãn patient và staff |
| P2 | Hướng dẫn tra cứu ghi chỉ có thể tìm lại trên cùng trình duyệt, không đúng với tài khoản cloud | Sửa hướng dẫn: dùng mã yêu cầu và đăng nhập đúng tài khoản |

## Các quy tắc hiện có được giữ

- Chỉ confirmed mới render/tải QR; mã QR chỉ chứa `ANTAM:<requestId>`, không chứa nội dung sức khỏe.
- Accepted giờ mới vẫn chờ lễ tân xác nhận; declined giữ giờ ban đầu.
- Phản hồi gắn đúng proposalId/revision; lịch sử vòng đề nghị không bị ghi đè.
- Hủy cần lý do; đã qua ngày, đã tiếp đón hoặc đã khám bị khóa.
- Hủy lịch confirmed giải phóng slot nhưng lịch sử giờ đã chốt vẫn còn.
- Lưu phương thức thanh toán tại cơ sở tạo payment `unpaid`; không tuyên bố đã thu tiền hoặc đã thanh toán online.

## Kiểm thử được bổ sung

- Trong luồng E2E booking/reschedule/QR/cancel, lưu phương thức tại cơ sở và kiểm tra entry là `unpaid`.
- Trong luồng tiếp đón/khám, sau khi check-in, xác nhận danh sách lịch hẹn không còn nút hủy và RequestDetail khóa thao tác.
- Các kịch bản hiện có tiếp tục kiểm tra accepted chưa confirmed, QR bị ẩn sau cancel, lịch sử và hủy có lý do.

## Trạng thái

- [x] Rà soát list/detail/lookup, QR và payment.
- [x] Khóa hủy sau check-in ngay tại danh sách patient.
- [x] Reset QR state khi đổi request/status.
- [x] Làm rõ unpaid và nội dung hướng dẫn.
- [x] Bổ sung E2E cho check-in cancellation lock và payment unpaid.
- [ ] Chạy build, unit test, Playwright và format check.
- [ ] Kiểm tra QR download trên trình duyệt desktop/mobile.
- [ ] Kiểm chứng RLS/RPC cancellation và payment policy trên hosted bằng tài khoản riêng.
- [ ] Kiểm tra realtime khi trạng thái chuyển sang cancelled/checked-in trong lúc patient đang mở trang.

**Không đánh dấu Done:** chưa chạy test hoặc hosted verification.
