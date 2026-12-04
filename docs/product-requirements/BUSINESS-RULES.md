# Quy tắc nghiệp vụ — Healthcare Portal

**Phiên bản giai đoạn trước:** đọc [PRD-WEB-v0.3.md](PRD-WEB-v0.3.md) để xem phạm vi sản phẩm cuối kỳ, Supabase và các quy tắc bổ sung. Giữ nội dung v0.2 bên dưới làm đường cơ sở; chưa tự đánh dấu mọi AC đã nghiệm thu.

**v0.2 · 02/12/2026 · Đã review logic tài liệu, vẫn là đề xuất cho demo.** Chưa phải chính sách phòng khám hoặc bản đã nhóm phê duyệt. Review không đồng nghĩa phần mềm/prototype đã thực hiện các quy tắc mới.

## Thuật ngữ và dữ liệu dùng để quyết định

Giờ mong muốn (`requestedTime`) không giữ chỗ. Giờ đề nghị (`proposedTime`) chưa phải lịch được nhận. Chỉ cặp `date` + `confirmedTime` của yêu cầu confirmed mới là lịch đã chốt. Giữ nguyên giờ gốc khi thay đề nghị hoặc ghi phản hồi.

Trong mô hình demo, `date` dùng `YYYY-MM-DD`, các trường giờ dùng `HH:mm`; nhãn thứ/ngày tiếng Việt chỉ để hiển thị. So sánh chỗ bằng `(doctorId, date, time)`, không so chuỗi trình bày như “13:30 · Thứ 7”. Demo được phép dùng ngày fixture cố định có nhãn, không lấy ngày đó làm lịch đang hoạt động thật.

Mỗi yêu cầu mới có `revision=1`; mỗi thay đổi thành công tiếp theo tăng đúng 1, chỉ đọc/mở lại không tăng. Mỗi vòng đề nghị có `proposalId` riêng; phản hồi tham chiếu đúng vòng đó. Mỗi lượt gửi mới có `submissionId`; retry cùng lượt giữ khóa này. Các trường này là hợp đồng nghiệp vụ đề xuất, chưa ép công nghệ sinh mã/lưu trữ.

## Trạng thái

| Giá trị | Nhãn | Ý nghĩa và thao tác chính |
|---|---|---|
| pending | Chờ xác nhận | Nhân viên kiểm tra để chốt giờ gốc hoặc đề nghị giờ khác |
| reschedule | Chờ phản hồi đề nghị giờ mới | Người đặt phản hồi đúng proposalId; không chốt hoặc ghi đè đề nghị đang chờ |
| reschedule_accepted | Đã đồng ý giờ mới — chờ xác nhận | Kiểm tra/chốt giờ đề nghị; nếu giờ đó hết khả dụng thì có đường đề nghị lại, không tự chốt giờ khác |
| reschedule_declined | Đã từ chối giờ mới — chờ xử lý | Kiểm tra/chốt giờ gốc hoặc gửi vòng đề nghị mới |
| confirmed | Đã xác nhận | Có giờ đã chốt; khóa thao tác của luồng hiện tại |
| cancelled | Đã hủy | Chỉ nhận diện/khóa fixture; chưa có tính năng hủy |

## Ma trận chuyển trạng thái

| Trước | Hành động/tác nhân | Điều kiện | Sau | Dữ liệu thay đổi |
|---|---|---|---|---|
| Chưa có bản ghi | Gửi / người đặt | Form và giờ hợp lệ, submissionId chưa xử lý, lưu thành công | pending | Mã mới, giờ gốc, thông tin người và sự kiện gửi |
| pending hoặc reschedule_declined | Xác nhận / nhân viên | Đọc revision hiện hành, giờ gốc còn hợp lệ | confirmed | confirmedTime = requestedTime; giữ date/giờ gốc |
| pending hoặc reschedule_declined | Đề nghị / nhân viên | Giờ hợp lệ khác giờ gốc, cùng bác sĩ/ngày, có lý do | reschedule | proposalId mới và đề nghị mới; lưu vòng cũ trong lịch sử |
| reschedule | Đồng ý / người đặt | Đúng revision/proposalId đang chờ | reschedule_accepted | Phản hồi của vòng đó; chưa có confirmedTime |
| reschedule | Từ chối / người đặt | Đúng revision/proposalId đang chờ | reschedule_declined | Phản hồi của vòng đó; giữ giờ gốc và lịch sử |
| reschedule_accepted | Xác nhận / nhân viên | Giờ đề nghị còn hợp lệ | confirmed | confirmedTime = proposedTime; giữ giờ gốc |
| reschedule_accepted | Đề nghị lại / nhân viên | Kiểm tra hiện hành cho thấy giờ đã đồng ý hết khả dụng; giờ thay thế còn hợp lệ, khác giờ đề nghị cũ, có lý do | reschedule | proposalId mới, phản hồi mới chưa có; giữ vòng đã đồng ý trong lịch sử |
| Trạng thái cho phép thao tác | Gửi/đề nghị/phản hồi/xác nhận thất bại trước khi lưu | Không có kết quả thành công đã lưu | Giữ trạng thái trước | Không đổi revision/sự kiện/giờ chốt; báo lỗi và giữ dữ liệu nhập |

Ngoại lệ đề nghị lại ở hàng cuối cùng có hành động rõ không phải sửa ngầm giờ đã được đồng ý. Giờ thay thế trong ngoại lệ này có thể là giờ gốc nếu giờ gốc hiện còn trống, nhưng phải xin phản hồi mới. Khi không có giờ phù hợp cùng ngày, giữ yêu cầu chờ xử lý và giải thích giới hạn; chưa tự thêm hủy/đổi ngày.

Ngoài ma trận không chuyển. Mở URL/tải lại không thay trạng thái. Kết quả lưu đã thành công nhưng màn hình chưa nhận được phản hồi được xử lý bằng BR-04/14, không giả định thao tác chưa xảy ra.

## Các quy tắc cần giữ

- **BR-01 — Vai trò:** tách người liên hệ/người khám; chỉ thao tác trình diễn phù hợp vai trò được hiển thị. Tab chuyển vai trò không phải xác thực/bảo mật dùng thật.
- **BR-02 — Chọn giờ:** đổi bác sĩ/ngày xóa giờ đang chọn và giữ thông tin người; chỉ gửi với giờ hợp lệ, không tự thay giờ.
- **BR-03 — Validation demo:** trim đầu/cuối trước kiểm tra; tên liên hệ, số liên hệ, tên người khám chỉ có khoảng trắng được coi là thiếu. Tuổi/quan hệ/ghi chú tùy chọn. Đợt demo chỉ kiểm tra số liên hệ không rỗng, chưa xác thực định dạng/số điện thoại thật. Không tự sửa mất dấu hoặc ký tự trong tên; dùng dữ liệu giả. Mẫu cụ thể ở TEST-DATA.
- **BR-04 — Gửi mới và retry:** lượt mới độc lập có submissionId mới; một submissionId đã lưu thành công phải trả lại cùng requestId khi thử lại, không thêm record/sự kiện hoặc ghi đè dữ liệu. Nếu chưa có kết quả lưu thì được retry cùng dữ liệu/khóa. Chỉ thông báo thành công khi có bản ghi thành công có thể đọc lại. Cùng khóa nhưng nội dung khác phải báo xung đột lượt, không sửa record đã xử lý. Chưa hỗ trợ retry sau khi người dùng đã thay nội dung của cùng lượt; phải xác định đó là lượt mới.
- **BR-05 — Trạng thái:** áp dụng ma trận và cùng nhãn ở mọi màn; bấm lặp hoặc điều hướng không được tạo chuyển trạng thái ngoài ý định.
- **BR-06 — Đề nghị:** chỉ một vòng đang chờ cho một yêu cầu. Từ pending/declined phải khác giờ gốc; ngoại lệ accepted có giờ hết khả dụng áp dụng quy tắc đề nghị lại ở ma trận. Mọi vòng cùng ngày/bác sĩ, có lý do và proposalId mới; không tự dựng đề nghị khi trống hoặc chuyển phản hồi cũ sang vòng mới.
- **BR-07 — Phản hồi:** chỉ áp dụng cho proposalId/revision đang hiển thị và còn chờ. Sau đồng ý/từ chối, khóa đảo quyết định của vòng đó. Nếu dữ liệu đã đổi, thông báo tải lại/kiểm tra phiên bản mới; không áp dụng một click ở màn cũ cho đề nghị mới. Retry hành động đã thành công không tạo thêm sự kiện.
- **BR-08 — Giờ chốt:** pending/declined lấy giờ gốc, accepted lấy giờ đề nghị đã đồng ý của vòng hiện hành. Chỉ đặt confirmedTime và confirmed khi kiểm tra/lưu thành công, giữ requestedTime. Nếu accepted hết giờ thì đề nghị lại, không tự dùng giờ gốc hoặc một giờ khác.
- **BR-09 — Khả dụng:** chỗ có trong lịch mẫu, không bị khóa và chưa được một yêu cầu confirmed khác chiếm. Sức chứa demo một chỗ cho `(doctorId,date,time)`; pending và đề nghị không giữ chỗ. Đọc dữ liệu hiện hành ngay trước quyết định gửi/đề nghị/xác nhận, không chỉ dựa vào danh sách lúc mở màn. Thử hai xác nhận lần lượt, không hứa xử lý đồng thời thật.
- **BR-10 — Đọc và lưu:** một nguồn dữ liệu chuẩn của phiên demo, không tùy ý trộn bản local/session hoặc fixture cũ. Lỗi JSON/schema ẩn thông tin cũ, khóa thao tác và có đường phục hồi; query/activeId không có không được lấy record khác. Schema kiểm tra kiểu bắt buộc, enum trạng thái, ngày/giờ và quan hệ proposal/confirmed, không chỉ JSON parse được. Khởi tạo mẫu và mảng dữ liệu rỗng hợp lệ là hai trường hợp riêng; mảng rỗng không tự được lấp bằng mẫu.
- **BR-11 — Kết quả:** confirmed phải có date/confirmedTime hợp lệ và nhất quán với sự kiện chốt. Thiếu dữ liệu bắt buộc là lỗi dữ liệu, không tự suy thành xác nhận. Mở nhầm màn của yêu cầu chưa confirmed chỉ hiện trạng thái thật. Không hứa SMS hoặc bắt đầu khám đúng phút.
- **BR-12 — Tìm và lọc:** tìm substring không phân biệt hoa/thường sau trim theo mã/tên người khám/tên liên hệ; không cam kết tìm bỏ dấu. Số đếm nhóm được tính sau từ khóa tìm kiếm, trước bộ lọc trạng thái đang chọn. Chờ xử lý = pending/accepted/declined; Chờ phản hồi đổi giờ = reschedule; Đã xác nhận = confirmed (accepted/declined ở đây là reschedule_accepted/reschedule_declined). Các nhóm loại trừ nhau. Tất cả còn gồm cancelled nếu fixture có; không ép tổng ba nhóm bằng Tất cả khi có cancelled. Không có bản ghi gốc khác với có dữ liệu nhưng không khớp tìm/lọc.
- **BR-13 — Lịch sử:** lưu sự kiện gửi/đề nghị/phản hồi/xác nhận cùng dữ liệu trước/sau và revision như một kết quả thay đổi nhất quán. Mỗi sự kiện có eventId/operationId, số thứ tự trong yêu cầu, vai trò và thời gian thực từ đồng hồ demo, gắn nhãn nguồn demo/fixture. Giữ proposalId và giờ/lý do/giá trị phản hồi của chính vòng đó để phân biệt các vòng; sự kiện xác nhận giữ giờ thực sự đã chốt. Không ghi sự kiện thành công khi thao tác thất bại, không bỏ vòng cũ hoặc trộn người khác. Đây không phải audit log được chứng nhận dùng thật; văn bản người dùng luôn render dạng text.
- **BR-14 — Lỗi và thử lại:** phân biệt chưa lưu với đã lưu nhưng chưa hiển thị kết quả. Đọc lại theo operationId/submissionId khi kết quả chưa rõ, không gửi lại mù quáng; nếu chưa đọc được thì báo chưa xác định kết quả, chưa báo thành công. Mọi thay đổi đã lưu chỉ có một sự kiện tương ứng cho cùng operationId. Nhận diện operationId đã xử lý trước khi báo stale revision; trả kết quả lượt cũ không làm UI quay về dữ liệu cũ, màn kết quả vẫn đọc trạng thái hiện hành. Một thao tác mới từ revision cũ bị từ chối và yêu cầu xem lại, không tự ghi đè dữ liệu hiện hành.
- **BR-15 — Reset:** chỉ đặt lại phần dữ liệu demo sau xác nhận; hủy xác nhận giữ nguyên. Reset tạo phiên dữ liệu mẫu mới có nhãn; không giữ form/activeId hoặc khóa lượt xử lý cũ rồi coi là yêu cầu hiện hành. Lỗi đọc không tự reset; không thu dữ liệu khám/nhận diện thật.

## Phạm vi đảm bảo

Bản đề xuất nhắm một người trình diễn, một tab ghi dữ liệu tại một thời điểm trên máy demo. Revision/operationId giúp xác định lượt và phát hiện màn cũ, không phải tuyên bố đã giải quyết nhiều người ghi đồng thời. Backend, đăng nhập, quyền truy cập dùng thật và giao dịch đa người dùng vẫn ngoài phạm vi.

Các quyết định v0.2 là kết quả review kỹ thuật/tài liệu của agent theo phạm vi đã được yêu cầu, chưa là phiếu phê duyệt của nhóm hoặc chính sách cơ sở. Chi tiết lỗi cũ và cách xử lý ở [REVIEW-2026-12-02.md](reviews/REVIEW-2026-12-02.md).