# Lời trình bày theo slide

Bản gợi ý để nhóm diễn tập. Slide đã chuẩn bị, chưa là buổi báo cáo thực tế. Không đọc nguyên mọi dòng; mở ứng dụng và bằng chứng khi cần. Tổng thời lượng do nhóm/thầy thống nhất; 15–20 phút là đề xuất.

## 1. Healthcare Portal

Nhóm giới thiệu Healthcare Portal là sản phẩm web cuối kỳ. Tên thành viên và người nói cần nhóm bổ sung sau khi xác nhận. Không nhận phần agent làm thành đóng góp cá nhân.

## 2. Vấn đề và cơ hội

Ba vấn đề là rà soát bổ sung từ tài liệu dự án, không phải lịch sử một cuộc họp lựa chọn. Chúng tôi chưa đo tần suất hay hậu quả thực tế.

## 3. Giá trị dự kiến và giới hạn

Vision, personas và canvas định hướng thiết kế; persona hiện là proto-persona. Business goals là mục tiêu đề xuất, chưa là KPI đã đạt. Không lấy số test làm mức hài lòng.

## 4. Design system và prototype

Stitch giúp khám phá giao diện; React hiện là mã sản phẩm. Thay React không có nghĩa đã đồng bộ ngược vào Stitch. Kiểm thử prototype chưa chứng minh nhu cầu.

## 5. Luồng sản phẩm xuyên vai trò

Cho thấy nhóm hiểu domain. Server kiểm tra quyền, slot và revision; UI không tự biến thao tác thành thành công. Tiếp đón phải đúng hôm nay theo Việt Nam.

## 6. PRD, stories và truy vết

Mở một story và case tương ứng khi thầy hỏi. Nhu cầu N01–N07 vẫn giả thuyết; test case được gắn AC chỉ là bằng chứng trong phạm vi case.

## 7. Kiến trúc và dữ liệu dùng chung

Không dùng một JSON toàn cơ sở cho mọi người ghi chung. File y tế private mở bằng quyền/URL có hạn. Migrations đã áp dụng không sửa lại tùy ý.

## 8. Agile và phân công nhóm

Mở GitHub Project https://github.com/users/nguyenthaison2408/projects/2/views/2. Cả 38 mục đã có assignee. 15 Backlog giao thuan09523 4 mục, il2dottore 5 mục, icurff 6 mục; nguyenthaison2408 giữ QA/sửa lỗi và phụ trách PR #19. Issue có bước làm, đầu ra và phụ thuộc. Assignee Done là người bảo trì hiện tại, không biến họ thành tác giả quá khứ. 22 Done vẫn gồm 17 gói đầu ra và 5 PR đã merge; chưa tự gán ngày/estimate hoặc xác nhận bắt đầu. PO/SM và Sprint Goal/capacity cần nhóm thống nhất.

## 9. AI Skills Kit bốn vai trò

Nêu rõ skills healthcare do agent hỗ trợ soạn, dựa trên quy tắc project. Bộ PM tham khảo giữ nguồn phuryn/pm-skills. Gọi skill không tự cấp quyền merge hoặc sửa live.

## 10. Kiểm thử: tách rõ môi trường

Không cộng các mẫu số khác lớp. Không tuyên bố vừa chạy lại trong đợt bổ sung tài liệu. Fixture local không chứng minh hosted Auth/Realtime; số route không là số tính năng.

## 11. Ví dụ sửa lỗi có kiểm chứng

Mở ảnh invalid-doctor-fixed.png hoặc invalid-member-fixed.png từ báo cáo sau sửa. Dữ liệu ảnh là QA. Không dùng báo cáo trước sửa để nói lỗi hiện còn nếu đã có retest.

## 12. Demo: công việc và trạng thái

Ngày tiếp đón phải là hôm nay và lịch cơ sở hợp lệ. Nếu không có slot, demo đặt tương lai và dùng report đã ghi cho tiếp đón/khám; không đổi clock hoặc nới rule. Local fallback phải ghi rõ local.

## 13. UAT và kiểm chứng nhu cầu

Nói thẳng phần research/UAT đang chờ người tham gia. Không dùng bạn học nhập vai thành UAT đối tượng thực hoặc tạo khảo sát để đủ hồ sơ.

## 14. Release candidate và giới hạn

Không tuyên bố đã deploy production bản sửa chỉ vì preview xanh. Email API HTTP 200 không chứng minh thư đến. Danh sách ngoài tích hợp giữ thống nhất với PRD.

## 15. Đối chiếu đầu ra học phần

Mở ma trận để thầy chọn mục cần kiểm tra. Không nói đã hoàn thành 36/36; các mục cần người thật được đánh dấu chờ thực hiện.

## 16. Việc nhóm cần hoàn tất

Kết thúc bằng việc cần làm thực tế, không hứa đã hoàn tất vận hành. Mời thầy phản hồi phạm vi và phương pháp kiểm chứng, ghi lại quyết định thật vào log.
