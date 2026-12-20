# Opportunity Backlog — ba vấn đề ứng viên

**Trạng thái: rà soát bổ sung để nhóm review.** Đây là ba cách diễn đạt vấn đề dựa trên tài liệu đang có, không phải bằng chứng nhóm đã so sánh chúng trong một cuộc họp trước đây.

| Mã | Vấn đề ứng viên | Người chịu ảnh hưởng dự kiến | Cách hiện tại cần tìm hiểu | Căn cứ đang có | Điều chưa biết |
|---|---|---|---|---|---|
| OP-01 | Không biết yêu cầu đặt lịch đang chờ, được đề nghị hay đã xác nhận giờ | Người đặt, lễ tân | Gọi điện/tin nhắn/sổ lịch có được dùng và bàn giao thế nào | N01/N03, A01, luồng đặt/đổi/chốt trong PRD | Tần suất, hệ quả và mức khó khăn thực tế |
| OP-02 | Đặt hộ và tìm hồ sơ/kết quả của người thân có thể nhầm người hoặc thiếu liên kết | Người đặt hộ, người bệnh, bác sĩ | Cách nhận diện người khám, lưu giấy tờ và chia sẻ quyền | N02/N04, patientProfileId, quy tắc quyền | Đây có phải điểm đau thường gặp; ai được phép truy cập |
| OP-03 | Bàn giao từ lịch hẹn sang tiếp đón, khám và trả kết quả có thể đứt đoạn | Lễ tân, bác sĩ, quản trị | Nguồn lịch chuẩn, thao tác nhập lại và ngoại lệ | N03/N04/N06, A04, journey hiện hành | Có tăng việc hoặc không khớp quy trình cơ sở không |

## So sánh định tính đề xuất

OP-01 gắn trực tiếp với ưu tiên lịch hẹn trước mà người phụ trách đã chọn và có thể trình diễn xuyên vai trò. OP-02 là rủi ro định danh/quyền cần xử lý trong luồng đặt hộ. OP-03 là cơ hội giá trị rộng hơn nhưng cần người vận hành xác nhận quy trình. Chưa có dữ liệu để chấm điểm định lượng hay xếp hạng thị trường.

**Hướng nghiên cứu đề xuất:** lấy OP-01 làm điểm vào, xem OP-02/03 là nhánh/hypothesis cần đối chiếu. Phạm vi Healthcare Portal đã được chọn để phát triển; tài liệu này không viết lại lịch sử thành một quyết định lựa chọn đã được nghiên cứu xác thực.

## Cách quyết định

Tìm sự việc gần nhất, tác động, công cụ đang dùng, cách khắc phục và trường hợp không có vấn đề. Nếu người tham gia không có khó khăn hoặc luồng mới tăng việc, giữ phản chứng và sửa giả thuyết/phạm vi. Ghi quyết định trong [Decision Log](../../agile/DECISIONS.md), không tự điền kết quả.

Nguồn: [Problem Statement](problem-statement.md), [giả định](../assumptions.md), [ưu tiên](../prioritized-assumptions.md), [Vision](product-vision-v2.md).
