# Healthcare Portal — Proto-personas

Các mô tả dưới đây là giả thuyết vai trò phục vụ thiết kế, không phải người đã phỏng vấn. Không gán tên, tuổi, thu nhập, số lượt khám hoặc lời trích hư cấu.

## P01 — Người bệnh / người đặt cho người thân

**Công việc:** tìm bác sĩ/cơ sở, gửi yêu cầu cho đúng người, theo dõi phản hồi, đến khám và đọc lại hồ sơ.

**JTBD giả thuyết:** khi cần sắp xếp khám cho mình hoặc người thân, tôi muốn biết lịch đang được xử lý thế nào và thông tin sau khám ở đâu, để chủ động bước tiếp theo.

**Nhu cầu dự kiến:** N01, N02, N06, N07. Tách người liên hệ/người khám; nhận biết pending/accepted/confirmed; dùng đúng hồ sơ người thân; mở phiếu QR, kết quả và chat theo quyền.

**Điểm cần kiểm chứng:** cách đặt gần nhất, thông tin phải hỏi lại, người thực sự thao tác, công cụ lưu tài liệu và mức hỗ trợ cần thiết. Không mặc định ai cũng có thể tự dùng web hoặc cần tủ thuốc.

## P02 — Lễ tân / người điều phối tiếp đón

**Công việc:** nhận yêu cầu, đối chiếu lịch, xác nhận/đề nghị, bàn giao và tiếp đón đúng ngày.

**JTBD giả thuyết:** khi có nhiều yêu cầu và thay đổi, tôi muốn thấy việc cần xử lý cùng trạng thái hiện hành, để điều phối đúng mà không ghi đè hoặc bỏ sót.

**Nhu cầu dự kiến:** N03, N06. Danh sách/tìm/lọc; chốt đúng nguồn giờ; hàng chờ; thông tin liên hệ cần thiết. Không cần quyền đọc ghi chú lâm sàng hoặc tệp kết quả riêng tư.

**Điểm cần kiểm chứng:** nguồn lịch chuẩn, quyền ra quyết định, xử lý chỗ bị chiếm, cách đối chiếu người đặt hộ, khách đến ngoài hẹn và công việc vẫn phải làm ngoài hệ thống.

## P03 — Bác sĩ

**Công việc:** xem lịch được phân công, xác định lượt khám, ghi phiếu/đơn thuốc, đính kèm kết quả và trao đổi riêng.

**JTBD giả thuyết:** khi bắt đầu một lượt khám đã tiếp đón, tôi muốn mở đúng thông tin và lưu kết quả cho đúng người, để bàn giao nhất quán và giữ ranh giới truy cập.

**Nhu cầu dự kiến:** N04, N06, N07. Lịch được phép xem; trạng thái gọi khám; dữ liệu có revision; phiếu gắn requestId; quyền tệp và hội thoại.

**Điểm cần kiểm chứng:** dữ liệu cần khi bắt đầu khám, cách kiểm tra danh tính, trường thực sự cần trên phiếu, quy trình ký/sửa và người được đọc. Mẫu phiếu trong project không phải bệnh án đã được cơ sở chuẩn hóa.

## P04 — Quản trị cơ sở

**Công việc:** quản lý bác sĩ/cơ sở/dịch vụ, liên kết tài khoản, cấp/thu vai trò, duyệt đánh giá và xem báo cáo.

**JTBD giả thuyết:** khi danh mục hoặc nhân sự thay đổi, tôi muốn cập nhật có kiểm soát và biết ai được quyền làm gì, để thông tin và quyền không bị lệch giữa các bộ phận.

**Nhu cầu dự kiến:** N05, N06. Danh mục từng bản ghi, revision, tạm dừng, vai trò do server kiểm tra và báo cáo từ dữ liệu thực có.

**Điểm cần kiểm chứng:** ai được quyết định, quy trình thu quyền, cách kiểm soát thay lịch và chỉ số cần đọc. Quản trị ứng dụng khác quyền truy cập dashboard Supabase.

## Cách sử dụng

Gắn P01–P04 vào [Journey](customer-journey-map.md), [User Stories](../../product-requirements/USER-STORIES.md) và bài thử tác vụ. Khi có dữ liệu thật, ghi hành vi/nguồn làm căn cứ điều chỉnh; không dùng persona để chứng minh nhu cầu.
