# Kịch bản trình diễn — đề xuất 10–12 phút
## Chuẩn bị
Chọn SHA/URL rõ ràng, bốn tài khoản QA khác nhau, doctor liên kết UID và dữ liệu giả. Chạy [smoke](../release/SMOKE-CHECKLIST.md). Ghi bản/URL vào slide; không chia sẻ mật khẩu trên màn chiếu.
Slot phải thuộc lịch làm việc và còn hợp lệ. Tiếp đón chỉ confirmed **đúng hôm nay theo Việt Nam**. Nếu ngày trình bày không có lịch hợp lệ (ví dụ Chủ nhật), đừng hứa demo live toàn chuỗi: trình diễn đặt lịch tương lai và dùng báo cáo/ảnh đã ghi cho tiếp đón/khám, nói rõ phần ghi lại. Không đổi đồng hồ/nới backend.
## Luồng và lời dẫn
1. Patient: tìm bác sĩ, chọn hồ sơ gia đình, gửi. “Đây là pending, chưa giữ chỗ; hệ thống tách người đặt với người khám.”
2. Reception ở phiên khác: mở đúng request, đề nghị giờ khác có lý do.
3. Patient: xem cập nhật và đồng ý. “Đồng ý chưa phải lịch đã chốt.”
4. Reception: xác nhận còn chỗ; patient thấy confirmed và phiếu QR.
5. Nếu đủ điều kiện hôm nay, reception nhập mã tại tiếp đón; server cấp số và chặn lần hai. Nếu không, mở bằng chứng đã ghi có nhãn.
6. Doctor được phân công: mở lượt đang khám, lưu phiếu và file QA hợp lệ; patient đọc lại. Lễ tân không được đọc tệp lâm sàng.
7. Mở URL bác sĩ/member sai để cho thấy không tự thay người; cho xem một ca sai quyền/xung đột an toàn bằng báo cáo thay vì phá dữ liệu thật.
8. Admin: minh họa danh mục/role/báo cáo từ dữ liệu QA, nói rõ phí không phải doanh thu.
## Đóng phần demo
Chỉ ra traceability story → code → test; mở baseline và ghi giới hạn email/UAT. Nêu AI giúp tạo/kiểm tra artifact, người chịu trách nhiệm phải review.
## Dự phòng
Mạng lỗi: dùng local fixture để giới thiệu UI với nhãn local, kết hợp report cloud đã ghi; không nói local switch là xác thực nhiều tài khoản. Lỗi live: ghi actual, không âm thầm chỉnh dữ liệu/che kết quả. Không tự tạo người dùng khảo sát hoặc kết quả UAT để hoàn tất báo cáo.
