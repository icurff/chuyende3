# Dữ liệu và tình huống nghiệm thu đề xuất

**v0.2 · TẤT CẢ LÀ DỮ LIỆU GIẢ / CHƯA CHẠY.** Các số đếm là oracle của fixture được định nghĩa dưới đây, không phải khảo sát, người tham gia hoặc số liệu cơ sở. Khởi tạo mới cho từng TD, không gộp các TD rồi dùng lại kỳ vọng. Tên TST/DEMO không phải bệnh nhân hoặc phòng khám thật.

Quy ước chung: bác sĩ `DEMO-DR-01`, ngày cố định `2026-12-21`, các giờ `09:00`, `10:30`, `13:30`, `14:00`, `15:00`; một chỗ mỗi ô. Ban đầu các giờ mở trừ giờ đã confirmed hoặc được tình huống khóa rõ. Ngày fixture không được dùng để tuyên bố có lịch nhận khám thật.

Các bản ghi fixture phải có nhãn nguồn giả; nếu có sự kiện, dùng `source=fixture`, số thứ tự và thời gian mẫu có nhãn. Tạo đúng proposalId/phản hồi cho trạng thái cần chúng. Đây là dữ liệu logic để người triển khai dựng fixture theo schema đã chọn, không phải JSON hoàn chỉnh được nói là đã load thành công.

## TD-01 — Đếm nhóm trạng thái

| requestId | Người khám giả | Trạng thái | Giờ gốc | Đề nghị hiện có | Giờ đã chốt |
|---|---|---|---|---|---|
| TST-01 | Nguyễn An | pending | 09:00 | Trống | Trống |
| TST-02 | Người khám B | reschedule_accepted | 09:00 | 10:30, vòng P-B có đồng ý | Trống |
| TST-03 | Người khám C | reschedule_declined | 09:00 | 10:30, vòng P-C có từ chối | Trống |
| TST-04 | Người khám D | reschedule | 09:00 | 13:30, vòng P-D đang chờ | Trống |
| TST-05 | Nguyễn Bình | confirmed | 14:00 | Trống | 14:00 |
| TST-06 | Người khám E | cancelled | 15:00 | Trống | Trống |

Số liên hệ dùng chuỗi `DEMO-PHONE-A`... khi cần, theo validation không rỗng của bản demo; không kiểm chứng số điện thoại thật. Tên liên hệ ở từng record có thể là `Liên hệ A`...; không dùng từ Nguyễn trong tên liên hệ của các record ngoài TST-01/05.

Kỳ vọng không tìm kiếm: Tất cả=6; Chờ xử lý=3; Chờ phản hồi đổi giờ=1; Đã xác nhận=1. TST-06 chỉ có ở Tất cả, nên không buộc 3+1+1=6. TST-05 chiếm giờ 14:00; các trạng thái chưa confirmed không giữ chỗ.

Phủ US-05-AC2/AC4, BR-09/12. Cùng kết quả ở list desktop/mobile, không thay đổi vì đang chọn một tab khác.

## TD-02 — Tìm kiếm và số đếm

Khởi tạo TD-01. Nhập `  NGUYỄN  `: sau trim và so không phân biệt hoa/thường, chỉ TST-01 và TST-05 khớp. Tất cả=2; Chờ xử lý=1; Chờ phản hồi đổi giờ=0; Đã xác nhận=1. Chọn tab Đã xác nhận chỉ có TST-05 nhưng count các nhóm vẫn lấy tập sau từ khóa, không chỉ lấy dòng đang hiển thị.

Tìm `KHONG-CO-MA` không có kết quả; hiện trạng thái không khớp, được xóa bộ lọc/từ khóa. Xóa toàn bộ tìm/lọc trở về TD-01. Không mặc định chuỗi `nguyen` bỏ dấu phải khớp `Nguyễn`; phạm vi tìm kiếm hiện tại chưa yêu cầu bỏ dấu.

## TD-03 — Giờ đã đồng ý hết chỗ và phản hồi cũ

1. Dataset riêng có TST-A đang reschedule_accepted, requestedTime=09:00, đề nghị P-1=10:30 đã đồng ý; chưa có confirmedTime. Giữ một màn mô phỏng đang hiển thị P-1/revision cũ để thử hành động cũ, không yêu cầu nhiều tab ghi thật.
2. Trong dữ liệu hiện hành, TST-B đã confirmed 10:30 cùng bác sĩ/ngày. Xác nhận TST-A phải thất bại, vẫn accepted, không ghi sự kiện xác nhận thành công.
3. Nhân viên chọn đề nghị lại 09:00 còn trống, lý do giờ 10:30 hết khả dụng. Mặc dù 09:00 là giờ gốc, ngoại lệ phục hồi cho phép xin ý kiến lại. Tạo P-2 mới, status=reschedule, phản hồi P-2 trống; P-1/đồng ý cũ còn trong lịch sử.
4. Gửi hành động đồng ý hoặc từ chối với P-1/revision cũ: bị chặn; P-2 không đổi. Không cho click cũ tự áp dụng cho vòng mới.
5. Người đặt mở dữ liệu hiện hành và đồng ý P-2: accepted; nhân viên kiểm tra 09:00 còn trống rồi chốt: confirmed, confirmedTime=09:00. requestedTime vẫn 09:00; các vòng P-1/P-2 phân biệt được.
6. Biến thể: không còn giờ cùng ngày; giữ chờ xử lý và thông báo chưa có lựa chọn, không tự hủy, đổi bác sĩ/ngày hoặc xác nhận giờ bất kỳ.

Phủ US-07-AC3/AC5/AC6, US-08-AC5, US-09-AC4, US-10-AC4, US-15-AC2; BR-06/07/08/09/13/14. Các bước thay đổi fixture là mô phỏng có kiểm soát, không được gọi là kiểm thử giao dịch đồng thời đa người dùng.

## TD-04 — Đã lưu nhưng chưa nhận kết quả

- Lượt gửi S-1 đã lưu TST-10/pending và đúng một sự kiện gửi; mô phỏng mất kết quả hiển thị sau khi lưu, không xóa dữ liệu.
- Retry cùng submissionId S-1 và cùng nội dung: đọc được TST-10 thì trả cùng mã, không tăng số request/sự kiện/revision. Nếu vẫn không đọc được thì báo chưa xác định, không tạo record khác.
- Cùng S-1 nhưng nội dung khác: báo xung đột lượt/dữ liệu, không sửa request đã lưu; muốn gửi yêu cầu độc lập phải chủ ý tạo lượt S-2 mới.
- Với xác nhận OP-C1 đã thành công, retry OP-C1 trả kết quả trước, không thêm sự kiện hoặc tăng revision. Kiểm tra operationId đã xử lý trước khi báo stale revision; một thao tác mới có revision cũ vẫn bị chặn.
- Biến thể lỗi trước khi lưu: bản ghi/revision/sự kiện giữ nguyên; retry cùng khóa khi hợp lệ chỉ ghi một lần thành công.

Phủ US-03-AC3/AC4/AC5, US-07-AC6, US-12-AC1/AC2/AC4, US-13-AC5, US-15-AC4. Đây là mô phỏng loại lỗi và kết quả mong đợi, chưa có cơ chế kỹ thuật được triển khai hoặc đo.

## TD-05 — Rỗng, hỏng và không tìm thấy

| Đầu vào giả | Kết quả mong đợi |
|---|---|
| Mảng rỗng hợp lệ trong nguồn chuẩn | Chưa có yêu cầu; không tự seed |
| JSON không phân tích được | Lỗi dữ liệu, ẩn thông tin/khóa thao tác, có đường phục hồi có chủ ý |
| Mảng có phần tử null, thiếu trường bắt buộc hoặc status ngoài enum | Lỗi schema; không lấy record khác hoặc ghi đè bằng mẫu |
| Record confirmed thiếu confirmedTime/date hợp lệ | Lỗi dữ liệu, không dựng thành công hoặc tự lấy giờ gốc làm giờ chốt |
| Query id hoặc activeId=TST-NOT-EXIST | Không tìm thấy, không lấy list[0], không lộ tên/ghi chú mẫu bên dưới lỗi |

Phủ US-11-AC2, US-13-AC1/AC2/AC4, BR-10/11. Các schema giả phải tách với mảng rỗng hợp lệ để người kiểm tra thấy sự khác nhau.

## TD-06 — Hai yêu cầu một chỗ, xử lý lần lượt

Dataset riêng có TST-X/TST-Y cùng doctorId/date/requestedTime=09:00, đều pending. Xác nhận TST-X: một chỗ bị chiếm, confirmedTime=09:00. Đọc dữ liệu mới rồi xác nhận TST-Y: báo hết khả dụng, TST-Y vẫn pending và không có confirmedTime. Lặp lại qua nút danh sách và nút chi tiết, phải cùng kết quả.

Mở màn TST-Y từ revision cũ rồi đổi dữ liệu fixture có kiểm soát: thao tác mới từ màn cũ bị chặn và yêu cầu kiểm tra lại. Revision và read hiện hành không được mô tả thành đảm bảo giao dịch đồng thời đa người dùng.

## TD-07 — Validation, văn bản và hiển thị

- Các trường bắt buộc nhập `   ` đều báo thiếu sau trim. Tuổi/quan hệ/ghi chú để trống không báo thiếu. Số liên hệ giả không rỗng được chấp nhận theo đúng validation demo, chưa chứng minh định dạng dùng thật.
- Dùng tên giả dài được tạo bằng cách nối 8 lần chuỗi `Người mẫu Đỗ An ` để kiểm tra xuống dòng, không suy ra giới hạn độ dài mới. Tên có dấu được giữ nguyên.
- Nội dung giả `<b>NGƯỜI MẪU</b>` trong tên/ghi chú/lý do hiện như văn bản, không sinh phần tử b hoặc thực thi HTML. Chưa có người thật phát biểu chuỗi đó.
- Kiểm tra 375px, 768px, 1440px với mọi màn/luồng được chọn: không tràn ngang toàn trang hoặc mất nút/trạng thái; cuộn dọc hợp lệ. 360px chỉ là ca mở rộng.
- Ở desktop 1440px, phóng to chữ 200% và dùng Tab tới hành động chính: nội dung vẫn truy cập được, không bị cắt hoặc che focus. Ghi cách phóng to đã dùng; không lấy screenshot 100% làm kết quả.
- Mở dialog, Tab/Shift+Tab không thoát nền; Escape/đóng trả focus. Trường lỗi có label/liên kết lỗi và có thể đến bằng bàn phím.

Phủ US-02-AC3, US-03-AC1, US-14-AC1/AC2/AC3/AC4, US-15-AC3. Chưa tuyên bố đạt toàn bộ chuẩn accessibility.

## TD-08 — Reset phạm vi demo

Trước reset có record, activeId và form của phiên cũ, cùng một khóa giả `other-app-key` nằm ngoài dữ liệu demo. Bấm reset rồi hủy: mọi thứ giữ nguyên. Xác nhận reset: dữ liệu demo chuyển fixture có nhãn, ngữ cảnh form/active cũ được xóa; khóa ngoài phạm vi demo không thay đổi. Không tự retry hành động phiên cũ vào dữ liệu mẫu mới.

Phủ US-13-AC3 và US-16-AC2/AC3/AC4. Không có dữ liệu cá nhân hay dữ liệu ứng dụng khác thật trong fixture này.

## Mẫu ghi kết quả chạy sau này

| Ca TD/bước và AC | Phiên bản phần mềm | Dữ liệu thực sự khởi tạo | Thao tác đã chạy | Mong đợi | Thực tế | Đạt/chưa đạt | Người/ngày chạy | Bằng chứng |
|---|---|---|---|---|---|---|---|---|

Bảng chưa có kết quả. Không tự điền pass từ việc mô tả fixture, từ review PRD hoặc từ 69 ca kiểm tra prototype cũ.