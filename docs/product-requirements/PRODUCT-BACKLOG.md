# Product Backlog — Healthcare Portal

**v0.1 · Ưu tiên đề xuất cho demo, chưa phải Sprint Backlog.** Chưa có người nhận, estimate, story points hoặc ngày hoàn thành được nhóm xác nhận. Mọi story đang ở trạng thái **Cần review/refinement**; các cột dưới đây không phải số liệu nghiên cứu người dùng.

## Cách ưu tiên

Áp dụng `prioritize-features`: cân nhắc impact, effort, risk và alignment. Impact được hiểu theo mục tiêu demo G01–G04, không suy thành tác động khách hàng đã đo. Effort chỉ mô tả phần việc/phụ thuộc khi chưa có đội kỹ thuật ước lượng. Risk xét sai trạng thái, sai giờ, sai người và giả định nghiệp vụ chưa kiểm chứng. Alignment dựa trên Vision và phạm vi lịch hẹn hai vai trò.

Không dùng RICE/ICE hay Opportunity Score vì thiếu reach, satisfaction, baseline và estimates phù hợp. P0 là thứ tự ưu tiên cao cho luồng/chất lượng cốt lõi; P1 là hoàn thiện sau phần cốt lõi, không tự loại khỏi PRD. Nếu bỏ một story khỏi phạm vi bàn giao, phải ghi quyết định và cập nhật PRD/traceability, không chỉ đổi nhãn ưu tiên.

## Năm nhóm khả năng nên làm trước — đề xuất

| Thứ tự | Nhóm khả năng | Impact với demo | Effort cần làm rõ | Risk chính | Alignment và đánh đổi |
|---|---|---|---|---|---|
| 1 | Gửi yêu cầu có mã và trạng thái chờ — US-01/02/03 | Tạo đầu vào cho toàn luồng | Form, lịch mẫu, validation và ghi dữ liệu; chưa ước lượng | Trùng mã, trộn người đặt/người khám, báo đã có lịch | G01/G02; tập trung lịch hẹn, chưa thêm tài khoản/thanh toán |
| 2 | Cùng bản ghi và trạng thái — US-04/05/06/13 | Hai phía xử lý đúng yêu cầu | Hợp đồng dữ liệu, điều hướng, lọc và nhánh lỗi | Lấy nhầm hồ sơ hoặc hiện dữ liệu mẫu khi lỗi | G02/G04; số đếm đúng trước dashboard nhiều chỉ số |
| 3 | Xác nhận đúng giờ — US-07/11 | Kết quả cốt lõi của luồng | Ma trận trạng thái và kiểm tra khả dụng lúc chốt | Chốt giờ bị từ chối hoặc nhận trùng một chỗ | G01/G03; kiểm tra lịch mẫu trước tính năng quản lý ca đầy đủ |
| 4 | Thỏa thuận đổi giờ — US-08/09/10 | Trình diễn nhánh khác biệt và trách nhiệm hai phía | Lưu đề nghị/phản hồi, khóa thao tác, nhánh từ chối | Đồng ý bị hiểu là đã xác nhận; ghi đè giờ gốc | G03; chỉ đổi giờ cùng ngày/bác sĩ, chưa mở đổi lịch tổng quát |
| 5 | Lỗi, khả năng sử dụng và diễn tập — US-12/14/15/16 | Demo có thể kiểm tra và giải thích | Tích hợp lỗi/retry, mobile/bàn phím, lịch sử và reset | Chỉ có happy path; không truy được các vòng đổi giờ | G03/G04; lồng US-12/13/14 vào từng nhóm, không trì hoãn lỗi nghiêm trọng đến cuối |

Đây là thứ tự phụ thuộc/value cho bài demo, không phải xếp hạng nhu cầu thị trường. Hủy lịch, QR/check-in, bệnh án, thanh toán, AI và admin/bác sĩ riêng được để ngoài vì chưa có nguồn nhu cầu/phạm vi đã chọn, không vì đã chứng minh chúng ít giá trị.

## Backlog story

Phụ thuộc là điều cần có để nghiệm thu story đầy đủ; có thể refinement hoặc phát triển các phần độc lập song song nếu nhóm thống nhất hợp đồng dữ liệu. Chưa phân công song song cho bất kỳ thành viên nào.

| Story | Tên | Ưu tiên | Phụ thuộc story | Điểm cần review/estimate |
|---|---|---|---|---|
| US-01 | Chọn bác sĩ/ngày/giờ | P0 | — | Dữ liệu lịch mẫu, đổi lựa chọn và trạng thái hết giờ |
| US-02 | Người liên hệ/người khám | P0 | — | Tự đặt/đặt hộ; trường bắt buộc/tùy chọn |
| US-03 | Gửi yêu cầu và mã mới | P0 | US-01, US-02 | Cùng một lượt gửi vs lượt độc lập; cách lưu và xử lý lỗi |
| US-04 | Xem trạng thái | P0 | US-03 | Trạng thái động, reload và giờ đã chốt khi có |
| US-05 | Danh sách/tìm/lọc | P0 | US-03 | D01: nhóm lọc loại trừ nhau; empty/no-result |
| US-06 | Chi tiết yêu cầu | P0 | US-05 | Đúng bản ghi và thao tác được phép |
| US-07 | Xác nhận đúng giờ | P0 | US-06 | D03: một chỗ/giờ mẫu, kiểm tra lại khi chốt |
| US-08 | Đề nghị giờ khác | P0 | US-06 | D02: thời điểm được đề nghị, giờ hợp lệ và lý do |
| US-09 | Đồng ý đề nghị | P0 | US-08 | Chưa confirmed, khóa quyết định sau phản hồi |
| US-10 | Từ chối đề nghị | P0 | US-08 | Giữ giờ mong muốn, không giữ chỗ; vòng đề nghị mới |
| US-11 | Kết quả xác nhận | P0 | US-07, US-09, US-10 | Nghiệm thu cả giờ gốc/giờ mới/từ chối/mở nhầm URL |
| US-12 | Lỗi và thử lại | P0 | US-03, US-07 | Xác định kết quả lưu và tránh nhân đôi; lỗi giờ vừa hết |
| US-13 | Mã không có/dữ liệu lỗi | P0 | US-03, US-06 | Phân biệt chưa có dữ liệu với dữ liệu hỏng, không lộ record khác |
| US-14 | Mobile/bàn phím | P0 | US-01, US-05, US-08 | Thực hiện cùng từng màn; hoàn tất sau khi các luồng đã có |
| US-15 | Diễn biến/lịch sử | P1 | US-03, US-07, US-08, US-09, US-10 | D04: ghi các vòng, nguồn thời gian và hiển thị văn bản |
| US-16 | Mở/reset demo | P1 | US-13 | D05: cách chạy/lưu và reset phạm vi demo sau xác nhận |

Chưa chọn story nào vào Sprint. Không gán Done cho US-01–US-16 từ kết quả kiểm thử prototype ngày 01/12; các AC mới cần kiểm tra trên bản được nhóm triển khai.

## Refinement trước Sprint Planning

- TV phụ trách sản phẩm và các thành viên rà D01–D05 trong TRACEABILITY, ghi rõ chấp nhận/sửa/hoãn và người quyết định thực tế.
- Chọn cách lưu, dữ liệu fixture, thành phần dùng chung và cách kiểm tra trạng thái; không mặc định số người bằng năng lực hoàn thành.
- Với mỗi story: xác nhận AC, phụ thuộc, dữ liệu vào/ra, rủi ro, cách demo và chia task UI/logic/kiểm tra phù hợp. Không ước lượng hộ nhóm.
- Nếu story quá lớn cho một Sprint, tách theo nhánh có giá trị (ví dụ xác nhận giờ gốc trước, đổi giờ sau), giữ AC không bị mất và cập nhật ID con thực tế khi tách.
- Nhóm chọn Sprint Goal và số story theo năng lực thật, rồi mới điền owner/estimate/ngày. Chưa có thông tin để chốt số Sprint hoặc deadline.

## Definition of Ready — đề xuất

Story có giá trị rõ, AC quan sát được, quy tắc/phụ thuộc đã hiểu; dữ liệu thử và cách kiểm tra có thể chuẩn bị; câu hỏi mở quan trọng đã có người xử lý; người triển khai/kiểm tra đồng ý estimate sau review. Nhãn giả thuyết nghiên cứu vẫn giữ; Ready không đồng nghĩa nhu cầu đã validated.

## Definition of Done — đề xuất

Phần được chọn đã triển khai và review; tất cả AC tương ứng có bằng chứng đạt trên bản thực; kiểm tra lỗi/trạng thái/mobile liên quan đã chạy; không còn lỗi sai người/mã/giờ/trạng thái trong phạm vi; tài liệu/traceability cập nhật và demo tái hiện được. Người duyệt ghi ngày/bản thực, không tự tích Done trong tài liệu chuẩn bị.

Khi có dữ liệu nghiên cứu thật, ưu tiên có thể thay đổi theo vấn đề và hành vi được hỗ trợ; giữ lý do thay đổi, không dùng điểm ưu tiên để thay bằng chứng nhu cầu.