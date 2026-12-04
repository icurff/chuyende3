# Healthcare Portal — Customer Journey

Đây là hành trình giải pháp dự kiến của project. Hiện trạng sử dụng công cụ tại cơ sở vẫn cần phỏng vấn/quan sát; luồng trong phần mềm không phải hành vi người dùng đã được chứng minh.

## Hành trình chính

| Bước | Vai trò | Việc cần làm | Màn / kết quả | Điểm cần kiểm chứng |
|---|---|---|---|---|
| J01 — Tiếp cận | Người bệnh | Tìm bác sĩ/chuyên khoa/cơ sở | Tổng quan, bác sĩ, cơ sở, dịch vụ | Cách lựa chọn và thông tin cần có |
| J02 — Xác định người khám | Người bệnh/người đặt hộ | Chọn hồ sơ, tách liên hệ/người khám | Gia đình, form đặt lịch | Đặt hộ có gây nhầm người hay thiếu thông tin không |
| J03 — Gửi yêu cầu | Người bệnh | Chọn ngày/giờ, kiểm tra và gửi | pending; mã yêu cầu; chưa giữ chỗ | Có hiểu đúng việc đang chờ không |
| J04 — Xử lý lịch | Lễ tân | Kiểm tra lịch, chốt hoặc đề nghị giờ khác | confirmed hoặc reschedule | Có làm tăng đối chiếu/nhập lại không |
| J05 — Phản hồi đổi giờ | Người bệnh | Đồng ý/từ chối đúng vòng | accepted/declined; chưa tự chốt | Phân biệt được đồng ý và xác nhận không |
| J06 — Xác nhận và chuẩn bị | Lễ tân + người bệnh | Kiểm tra lại chỗ, chốt; mở phiếu | Giờ đã chốt, QR từ mã yêu cầu | Hướng dẫn tới khám có rõ không |
| J07 — Tiếp đón | Lễ tân | Kiểm tra confirmed/đúng ngày, cấp số, gọi khám | Hàng chờ waiting → examining | Đối chiếu đúng lượt và người thân thế nào |
| J08 — Thăm khám | Bác sĩ | Mở lượt được phân công, lưu phiếu/đơn thuốc | Hồ sơ gắn requestId và patientProfileId | Nội dung cần ghi, sửa và bàn giao |
| J09 — Kết quả và theo dõi | Người bệnh + bác sĩ | Đọc phiếu/tệp, trao đổi; ghi nhật ký thuốc theo đơn | Hồ sơ, xét nghiệm, chat, tủ thuốc | Tìm lại có dễ hơn cách hiện tại không |
| J10 — Quản trị | Quản trị | Danh mục, quyền, đánh giá, báo cáo | Thay đổi có revision và quyền server | Ai quyết định; thay đổi được bàn giao ra sao |

## Nhánh ngoại lệ bắt buộc

- Chọn lại bác sĩ/ngày: xóa giờ cũ, giữ thông tin người.
- Slot vừa bị chiếm: không tự chốt; hiển thị lỗi và cho quyết định lại.
- Giờ mới được đồng ý nhưng hết chỗ: xin phản hồi ở vòng đề nghị mới.
- Hủy: có lý do, giữ lịch sử; chặn khi đã tiếp đón/khám hoặc qua ngày.
- Sai mã/không có quyền: không mở người khác làm phương án thay thế.
- Hai người cùng sửa: revision cũ bị từ chối; không ghi đè âm thầm.
- Mất kết nối/kết quả lưu chưa rõ: đọc lại, không tự báo thành công.
- Đổi tài khoản: không còn dữ liệu người trước trong giao diện.
- Chưa cấu hình Supabase: ghi rõ dữ liệu cục bộ, không gọi là đồng bộ giữa máy.

## Cách kiểm tra hành trình

Dùng dữ liệu giả để thử kỹ thuật và thao tác. Với người tham gia thật, hỏi hành vi trước, sau đó mới cho thử tác vụ để tránh giới thiệu giải pháp dẫn dắt câu trả lời. Ghi riêng điều họ đã làm, quan sát lúc thử và suy luận của nhóm.

[Personas](user-personas.md) · [Interview Guide](../interview-guide.md) · [Business Rules](../../product-requirements/BUSINESS-RULES.md).
