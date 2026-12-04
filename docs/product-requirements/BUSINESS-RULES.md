# Healthcare Portal — Business Rules

## Dữ liệu và vai trò

- **BR-W01 — Quyền:** patient tạo/theo dõi yêu cầu của mình; reception xử lý lịch/tiếp đón; doctor xem lịch được phân công và ghi chuyên môn; admin quản lý danh mục/quyền. UI guard hỗ trợ điều hướng; database kiểm tra quyền thật. Lễ tân không đọc ghi chú lâm sàng hoặc tệp kết quả riêng tư.
- **BR-W02 — Đúng người:** người liên hệ khác người khám; hồ sơ người thân dùng patientProfileId thuộc tài khoản. Hồ sơ chuyên môn gắn requestId; không gộp bằng tên.
- **BR-W03 — Lịch:** date chuẩn YYYY-MM-DD, giờ HH:mm. Chỗ theo doctorId/date/time, bác sĩ đang nhận, ngày/giờ trong lịch. Đổi bác sĩ/ngày xóa giờ cũ, giữ form. Không đồng nhất lịch hẹn và cam kết bắt đầu khám đúng phút.
- **BR-W04 — Validation:** trim tên/liên hệ, bắt buộc người liên hệ, số liên hệ, người khám và lịch hợp lệ. Bản hiện tại chưa xác minh số điện thoại thật; cần thống nhất định dạng trước khi yêu cầu bổ sung. Text người dùng render dạng text.

## Trạng thái đặt lịch

| Trạng thái | Nghĩa |
|---|---|
| pending | Đã gửi, chờ kiểm tra; chưa giữ chỗ |
| reschedule | Có vòng đề nghị mới đang chờ người đặt |
| reschedule_accepted | Đã đồng ý giờ mới, vẫn chờ lễ tân xác nhận |
| reschedule_declined | Đã từ chối giờ mới; giữ giờ mong muốn ban đầu |
| confirmed | Đã chốt confirmedTime hợp lệ |
| cancelled | Đã hủy; khóa thao tác của lượt |

| Trước | Tác nhân / hành động | Điều kiện | Sau |
|---|---|---|---|
| Chưa có | Patient gửi | Form/lịch hợp lệ, lượt chưa xử lý, lưu thành công | pending |
| pending/declined | Reception/admin xác nhận | Giờ gốc còn trống | confirmed theo requestedTime |
| pending/declined | Reception/admin đề nghị | Giờ khác giờ gốc, cùng ngày/bác sĩ, còn trống, có lý do | reschedule, proposalId mới |
| reschedule | Chủ yêu cầu đồng ý/từ chối | Đúng revision/proposalId đang chờ | accepted/declined |
| accepted | Reception/admin xác nhận | Giờ đã đồng ý còn trống | confirmed theo proposedTime |
| accepted, giờ hết chỗ | Reception/admin đề nghị lại | Giờ thay thế hợp lệ khác giờ đề nghị trước, có lý do | reschedule, xin phản hồi mới |
| Yêu cầu còn hiệu lực | Chủ yêu cầu hoặc reception/admin hủy | Có lý do, chưa qua ngày, chưa tiếp đón/khám | cancelled |

## Bất biến thao tác

- **BR-W05 — Xác nhận:** chỉ confirmed giữ slot. Pending/proposal/accepted chưa giữ chỗ. Kiểm tra lại tại thời điểm ghi; unique index ngăn hai confirmed cùng slot.
- **BR-W06 — Đổi giờ:** giữ requestedTime; mỗi vòng có proposalId; không ghi đè vòng đang chờ. Chỉ có ngoại lệ đề nghị lại khi accepted hết chỗ, và phải xin phản hồi mới.
- **BR-W07 — Phiên bản/retry:** revision tăng khi thay đổi thành công; operationId/submissionId nhận diện lượt. Retry cùng khóa/nội dung trả kết quả đã ghi, không thêm sự kiện; cùng khóa khác nội dung bị từ chối. Revision cũ phải được xem lại, không tự ghi đè.
- **BR-W08 — Hủy:** có lý do, giữ lịch sử và giải phóng slot confirmed. Không hủy khi đã tiếp đón/khám hoặc qua ngày. Phiếu QR không còn hợp lệ sau hủy.
- **BR-W09 — QR:** chỉ tạo phiếu cho confirmed, chứa mã yêu cầu chứ không chứa nội dung sức khỏe; quầy vẫn kiểm tra trạng thái/ngày tại server.
- **BR-W10 — Tiếp đón:** chỉ confirmed đúng ngày; một lượt tiếp đón mỗi yêu cầu, số thứ tự do server cấp. waiting → examining qua thao tác được phép; hoàn tất khi lưu phiếu khám. Không tin số/thông tin sở hữu client gửi.
- **BR-W11 — Chuyên môn:** doctor đúng phân công hoặc admin ghi; phiếu khám cần đã bắt đầu khám. Owner/người khám lấy từ yêu cầu; không đổi liên kết phiếu đã lưu sang yêu cầu khác. Lưu phiếu và hoàn tất hàng chờ cùng transaction.
- **BR-W12 — Tệp:** PDF/PNG/JPG tối đa 2MB theo cấu hình hiện tại, bucket private; upload bởi doctor/admin, đọc theo quyền hồ sơ. Không dùng URL public vĩnh viễn hoặc JSON chứa tệp để thay Storage cloud.
- **BR-W13 — Chat:** chỉ người gửi/nhận đọc, danh sách liên hệ có căn cứ quyền/hội thoại; gửi thành công được lưu, không tự sinh phản hồi. Không ghi đè tin đã gửi.
- **BR-W14 — Gia đình/thuốc:** chủ tài khoản quản lý; nhật ký thuốc gắn thuốc/ngày và không tự trở thành chỉ định điều trị.
- **BR-W15 — Danh mục/quyền:** thay đổi có revision; tạm dừng vẫn giữ liên kết lịch sử. Tài khoản mới là patient; metadata/đổi UI không cấp vai trò thật. Không hạ quyền admin cuối cùng.
- **BR-W16 — Đánh giá/báo cáo:** người có lượt khám phù hợp gửi, admin duyệt công bố; báo cáo từ dữ liệu có thật. Chưa có giao dịch xác thực thì không gọi phí tham khảo là doanh thu.
- **BR-W17 — Chi phí/thông báo/hỗ trợ:** thanh toán tại cơ sở là unpaid. Thông báo trong app khác email/push; hướng dẫn tìm kiếm khác AI y tế. Chưa tích hợp không báo thành công giả.
- **BR-W18 — Lỗi và phiên:** cloud lỗi không trộn fixture; dữ liệu rỗng khác dữ liệu hỏng. Mã lạ không mở bản ghi khác. Đổi tài khoản xóa dữ liệu người trước. Mất kết nối hoặc kết quả lưu chưa rõ phải đọc lại trước khi quyết định. Chỉ reset dữ liệu phát triển sau xác nhận; không dùng reset local xóa cloud.

## Tìm và lọc

**BR-W19:** trim từ khóa, tìm không phân biệt hoa/thường theo mã/tên người khám/liên hệ; chưa cam kết bỏ dấu. Count tính sau keyword, trước status filter. Chờ xử lý gồm pending/accepted/declined; chờ người đặt gồm reschedule; confirmed riêng; cancelled có thể chỉ nằm ở Tất cả. Không buộc tổng các nhóm bằng Tất cả khi có cancelled.

Các quy tắc là hợp đồng của project, chưa phải chính sách cơ sở hoặc mẫu bệnh án đã được xác nhận. Khi có phản chứng, điều chỉnh PRD/story/test cùng nhau.
