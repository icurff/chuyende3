# Healthcare Portal — Problem Statement

## Vấn đề trọng tâm

**CP-01 — Thiếu một hành trình thông tin liên tục từ yêu cầu đặt lịch đến kết quả khám.**

Giả thuyết của nhóm là người bệnh và cơ sở cần cùng biết: yêu cầu đang ở bước nào, giờ nào đã chốt, ai được khám, ai tiếp nhận và kết quả được lưu ở đâu. Phạm vi bài cuối kỳ chọn xây một cổng web kết nối các bước này. Nhóm chưa đo được tần suất, mức độ ảnh hưởng hoặc nhu cầu đổi công cụ của người dùng mục tiêu.

## Các nhu cầu dự kiến

| Mã | Vai trò | Nhu cầu giả thuyết | Dấu hiệu cần tìm |
|---|---|---|---|
| N01 | Người bệnh/người đặt hộ | Hiểu đúng trạng thái và giờ khám, theo dõi thay đổi | Kể được lần gần nhất phải hỏi lại hoặc hiểu sai lịch |
| N02 | Người bệnh | Quản lý đúng người thân và tìm lại hồ sơ/kết quả | Một lần đặt hộ hoặc tìm tài liệu đã xảy ra |
| N03 | Lễ tân | Xử lý yêu cầu, đối chiếu lịch và tiếp đón mà không ghi đè lẫn nhau | Nguồn lịch thực dùng, cách bàn giao, ngoại lệ và xử lý xung đột |
| N04 | Bác sĩ | Xem đúng lịch được phân công và lưu kết quả cho đúng người | Cách mở lịch, xác định người khám, ghi và bàn giao phiếu |
| N05 | Quản trị | Quản lý danh mục, quyền và thông tin chung nhất quán | Quy trình cấp/thu quyền, thay lịch và sửa thông tin |
| N06 | Các vai trò liên quan | Nhận thay đổi kịp thời nhưng chỉ đọc dữ liệu được phép | Một tình huống cần nhận cập nhật và giới hạn chia sẻ |
| N07 | Người bệnh/bác sĩ | Trao đổi riêng về lịch hoặc hướng dẫn đã cung cấp | Kênh đang dùng, nội dung trao đổi và người có quyền đọc |

Những biểu hiện như ghi nhiều nơi, chờ phản hồi hoặc thất lạc giấy tờ là tình huống cần hỏi, không được mặc định xảy ra tại mọi phòng khám.

## Căn cứ và giới hạn

- Người phụ trách chọn sản phẩm web cuối kỳ, bốn vai trò và Supabase dùng chung.
- MediCare Plus là nguồn tham khảo chức năng và concept; cách làm của dự án đó không tự xác nhận nhu cầu của Healthcare Portal.
- Desk research được lưu trong [sổ nguồn](competitor-analysis.md#phu-luc-nguon).
- Mã và test của nhóm cung cấp bằng chứng kỹ thuật cục bộ.
- Word đầu vào, proto-personas và AI nhập vai không phải yêu cầu đã được người dùng xác nhận.

## Các câu hỏi còn mở

Ai đang quản lý nguồn lịch chuẩn? Quy trình tiếp đón/thăm khám thực tế khác mô hình phần mềm ở đâu? Tài liệu nào cần chia sẻ và với ai? Cách mới thay thế hay bổ sung công việc nào? Phạm vi nào phù hợp tiêu chí chấm và khả năng hoàn thành của nhóm?

<a id="trang-thai-gia-dinh"></a>
## Trạng thái giả định

[Assumptions](../assumptions.md) là danh mục đang dùng. [Ưu tiên nghiên cứu](../prioritized-assumptions.md) tập trung vào giá trị hành trình, quy trình vận hành và chia sẻ theo quyền. Chưa có kết quả phỏng vấn người thật. Supabase hosted đã có bằng chứng kỹ thuật tại [CURRENT-STATE](../../course/CURRENT-STATE.md); điều này không xác nhận nhu cầu người dùng hoặc quy trình cơ sở.
