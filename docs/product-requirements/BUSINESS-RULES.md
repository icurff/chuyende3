# Quy tắc nghiệp vụ — Healthcare Portal

**v0.1 · ĐỀ XUẤT CHO DEMO, chưa phải chính sách phòng khám.** Đây là nguồn chung cho PRD, stories và kiểm tra trạng thái. Các điểm mới so với prototype cần review tại TRACEABILITY.

## Thuật ngữ và trạng thái

Giờ mong muốn (`requestedTime`) là giờ người đặt yêu cầu, không phải cam kết giữ chỗ. Giờ đề nghị (`proposedTime`) là phương án nhân viên đưa ra, chưa có hiệu lực xác nhận. Giờ đã chốt (`confirmedTime`) là lịch nhân viên xác nhận thành công. Không sửa giờ gốc để giả rằng người đặt đã yêu cầu giờ mới ngay từ đầu.

| Giá trị | Nhãn | Ý nghĩa và thao tác chính |
|---|---|---|
| pending | Chờ xác nhận | Nhân viên có thể xác nhận giờ gốc hoặc đề nghị giờ khác |
| reschedule | Chờ phản hồi đề nghị giờ mới | Người đặt có thể đồng ý/từ chối; nhân viên chưa được xác nhận |
| reschedule_accepted | Đã đồng ý giờ mới — chờ xác nhận | Nhân viên kiểm tra và xác nhận giờ đề nghị |
| reschedule_declined | Đã từ chối giờ mới — chờ xử lý | Giữ giờ mong muốn gốc; nhân viên kiểm tra rồi xác nhận hoặc đề nghị khác |
| confirmed | Đã xác nhận | Có giờ đã chốt; các thao tác xác nhận/đề nghị/phản hồi của luồng này bị khóa |
| cancelled | Đã hủy | Chỉ nhận diện/khóa nếu fixture có; chưa có tính năng chuyển sang trạng thái này |

## Ma trận chuyển trạng thái

| Trước | Hành động/tác nhân | Điều kiện | Sau | Dữ liệu thay đổi |
|---|---|---|---|---|
| Chưa có bản ghi | Gửi / người đặt | Dữ liệu và giờ hợp lệ, lưu thành công | pending | Tạo mã mới, giờ gốc và thông tin người; chưa có confirmedTime |
| pending | Xác nhận / nhân viên | Giờ gốc còn hợp lệ trong lịch mẫu | confirmed | confirmedTime = giờ gốc kèm ngày |
| pending hoặc reschedule_declined | Đề nghị giờ khác / nhân viên | Giờ khác giờ gốc, cùng bác sĩ/ngày, có lý do và hợp lệ | reschedule | Lưu đề nghị/lý do; giữ giờ gốc; chưa có giờ đã chốt |
| reschedule | Đồng ý / người đặt | Đúng bản ghi và đề nghị còn chờ | reschedule_accepted | Ghi phản hồi; chưa đặt confirmedTime |
| reschedule | Từ chối / người đặt | Đúng bản ghi và đề nghị còn chờ | reschedule_declined | Ghi phản hồi; giữ giờ gốc/đề nghị để đối chiếu |
| reschedule_accepted | Xác nhận / nhân viên | Giờ đề nghị còn hợp lệ | confirmed | confirmedTime = giờ đề nghị kèm ngày |
| reschedule_declined | Xác nhận / nhân viên | Giờ gốc còn hợp lệ | confirmed | confirmedTime = giờ gốc, không lấy giờ bị từ chối |
| Bất kỳ trạng thái được thao tác | Gửi/xác nhận gặp lỗi hoặc giờ hết chỗ | Chưa có kết quả lưu thành công | Giữ trạng thái trước | Giữ dữ liệu; thông báo lỗi; không sinh lịch đã chốt giả |

Ngoài ma trận: không chuyển. Chưa có luồng người đặt tự hủy, tái mở confirmed hoặc gửi lại đề nghị trong khi reschedule đang chờ/reschedule_accepted đã đồng ý. Muốn bổ sung cần story/quy tắc riêng. Tải lại trang hoặc mở nhầm URL không phải hành động chuyển trạng thái.

## Các quy tắc cần giữ

- **BR-01 — Vai trò và người:** người liên hệ/người khám tách biệt; người đặt không thực hiện hành động xác nhận của nhân viên. Tab vai trò chỉ phục vụ demo, chưa phải kiểm soát quyền dùng thật.
- **BR-02 — Chọn giờ:** chỉ gửi với bác sĩ/ngày/giờ hợp lệ; đổi bác sĩ hoặc ngày xóa lựa chọn giờ, giữ thông tin đã nhập; không tự chọn giờ thay thế.
- **BR-03 — Dữ liệu nhập:** họ tên liên hệ, số liên hệ, tên người khám và lịch bắt buộc; tuổi/quan hệ/ghi chú tùy chọn. Không đặt regex số điện thoại/giới hạn độ dài mới khi chưa thống nhất dữ liệu chấp nhận. Dùng tên có dấu và dữ liệu giả khi demo.
- **BR-04 — Mã và gửi:** mỗi lượt gửi có chủ ý, thành công tạo một mã mới chưa có; bấm lặp trong lúc cùng lượt đang xử lý không tạo nhiều bản ghi. Lượt gửi mới độc lập không ghi đè yêu cầu trước dù trùng tên. Lỗi không được báo là đã tạo thành công.
- **BR-05 — Trạng thái:** chỉ áp dụng ma trận trên, cùng nhãn/ý nghĩa ở mọi màn; mặc định gửi xong là pending, không phải confirmed.
- **BR-06 — Đề nghị:** giờ đề nghị và giờ gốc được lưu riêng; đề nghị chỉ thuộc cùng ngày/bác sĩ của yêu cầu, phải khác giờ gốc và có lý do. Một đề nghị chờ phản hồi tại một thời điểm; không tự dựng 10:30 khi chưa có dữ liệu đề nghị.
- **BR-07 — Quyết định:** chỉ phản hồi khi reschedule; phản hồi xong khóa cả đồng ý/từ chối cho đề nghị đó, kể cả tải lại. Một đề nghị mới sau từ chối là một vòng mới, không sửa phản hồi cũ trong lịch sử.
- **BR-08 — Giờ đã chốt:** pending/reschedule_declined xác nhận giờ gốc; reschedule_accepted xác nhận giờ đề nghị. Chỉ ghi confirmedTime cùng confirmed khi xác nhận thành công; luôn giữ requestedTime. Không dùng “proposedTime có giá trị” làm tiêu chí chọn giờ đã chốt.
- **BR-09 — Kiểm tra khả dụng:** trong demo, một chỗ cho cùng doctorId/date/time; pending/đề nghị không giữ chỗ. Trước gửi/đề nghị/xác nhận kiểm tra dữ liệu lịch mẫu hiện hành; giờ không còn hợp lệ thì báo lỗi và giữ trạng thái, không đổi âm thầm. Chống tranh chấp nhiều người dùng là câu hỏi kỹ thuật chưa được giải quyết bởi demo browser storage.
- **BR-10 — Bản ghi và lỗi đọc:** mã query hoặc active không tồn tại phải báo không tìm thấy; không chọn list[0] thay. Dữ liệu JSON/schema lỗi ẩn thông tin cũ, khóa thao tác, có hướng phục hồi. Chỉ tạo mẫu khi khởi tạo có chủ ý/chưa có dữ liệu theo quy tắc demo, không tự ghi đè dữ liệu hỏng.
- **BR-11 — Kết quả:** màn xác nhận chỉ báo thành công khi status=confirmed và có confirmedTime hợp lệ; mọi màn kết quả đọc trạng thái thực. Không hứa SMS/đặt lịch thật, không hứa bắt đầu khám đúng phút.
- **BR-12 — Tìm kiếm và lọc:** nhóm “Chờ xử lý” gồm pending/reschedule_accepted/reschedule_declined; “Chờ phản hồi đổi giờ” chỉ reschedule; “Đã xác nhận” chỉ confirmed. Các nhóm loại trừ nhau; nhãn phải giải thích đúng phạm vi, không dùng “Chờ xác nhận” cho reschedule. Tất cả gồm mọi bản ghi, kể cả cancelled nếu fixture có; count mỗi bộ lọc dựa cùng dữ liệu với danh sách.
- **BR-13 — Lịch sử:** lưu tối thiểu hành động gửi/đề nghị/phản hồi/xác nhận của cùng mã, giữ trước/sau và nguồn thời gian thực nếu có. Không gán timestamp thật cho dữ liệu fixture; không gọi timeline dựng từ trạng thái hiện tại là log đầy đủ các vòng trước. Văn bản người dùng được escape/render như văn bản.
- **BR-14 — Thử lại:** lỗi giữ thông tin nhập; retry chỉ gửi dữ liệu hợp lệ, không tạo thông báo thành công hoặc record trùng của cùng lượt. Giờ đã mất khả dụng phải chọn/kiểm tra lại theo ngữ cảnh.
- **BR-15 — Đặt lại:** chỉ reset dữ liệu mẫu của demo sau xác nhận rõ; từ chối reset giữ nguyên. Lỗi đọc không tự reset. Không yêu cầu nhập dữ liệu khám hoặc nhận diện thật.

## Quyết định cần nhóm rà trước triển khai

BR-06/09/12/13 là các điểm làm rõ mới, không tự là chính sách đã có ở prototype hoặc cơ sở. Nhóm cần review theo D01–D05 ở [TRACEABILITY.md](TRACEABILITY.md). Nếu thay đổi ma trận, cập nhật AC và phụ thuộc backlog; không sửa riêng nhãn trong giao diện rồi coi nghiệp vụ đã thống nhất.