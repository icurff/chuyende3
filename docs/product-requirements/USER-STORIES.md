# User Stories — Healthcare Portal

**Phiên bản giai đoạn trước:** đọc [PRD-WEB-v0.3.md](PRD-WEB-v0.3.md) để xem phạm vi sản phẩm cuối kỳ, Supabase và các quy tắc bổ sung. Giữ nội dung v0.2 bên dưới làm đường cơ sở; chưa tự đánh dấu mọi AC đã nghiệm thu.

**v0.2 · Đã review logic · 16 stories, chưa được nhóm phê duyệt/ước lượng.** Tất cả AC là tiêu chí cần kiểm tra khi triển khai, không phải kết quả đã đạt. Dùng ma trận và mã BR ở [BUSINESS-RULES.md](BUSINESS-RULES.md); mức ưu tiên/phụ thuộc nằm trong [backlog](PRODUCT-BACKLOG.md).

Mỗi story có ID để liên kết task và bằng chứng. GIVEN = bối cảnh; WHEN = thao tác; THEN = kết quả quan sát được. Chỉ gán Done sau nghiệm thu phần mềm thực tế, không dựa vào việc đã có thiết kế.

## E01 — Người đặt gửi và theo dõi yêu cầu

### US-01 — Chọn bác sĩ, ngày và giờ hợp lệ

Là người đặt khám, tôi muốn chọn bác sĩ và giờ phù hợp để gửi đúng lịch mong muốn.

Nguồn: N01/N02 giả thuyết; FR-01; BR-02/09; S01 desktop/mobile.

| AC | GIVEN | WHEN | THEN |
|---|---|---|---|
| US-01-AC1 | Có lịch mẫu của bác sĩ/ngày được chọn | Chọn một giờ còn khả dụng | Chỉ một giờ được đánh dấu chọn; phần tóm tắt khớp bác sĩ/ngày/giờ |
| US-01-AC2 | Đã chọn giờ và nhập thông tin người | Đổi bác sĩ hoặc ngày | Giờ cũ được bỏ chọn; thông tin người giữ nguyên; chưa được gửi tới khi chọn giờ hợp lệ |
| US-01-AC3 | Bác sĩ/ngày không có giờ trống | Xem lịch | Có trạng thái hết giờ và hướng chọn bác sĩ/ngày khác; không tự chọn hoặc cho gửi giờ bị khóa |

### US-02 — Phân biệt người liên hệ và người được khám

Là người đặt, tôi muốn nhập rõ người liên hệ và người được khám để đặt cho mình hoặc người thân mà không lẫn thông tin.

Nguồn: N04 giả thuyết; FR-02; BR-01/03; S01.

| AC | GIVEN | WHEN | THEN |
|---|---|---|---|
| US-02-AC1 | Đặt cho người thân | Nhập hai tên khác nhau và số liên hệ | Tóm tắt ghi đúng ai nhận liên hệ, ai được khám; không tự ghi đè tên người khám |
| US-02-AC2 | Chọn rõ “đặt cho bản thân” | Dùng tên người liên hệ để điền tên người khám | Hai khái niệm vẫn được hiển thị rõ; hành động tự điền chỉ xảy ra theo lựa chọn của người dùng |
| US-02-AC3 | Bỏ trống tuổi/quan hệ và ghi chú, nhập tên có dấu/ký tự đặc biệt | Rà form | Các trường tùy chọn không bị báo thiếu; chữ có dấu được giữ và ký tự được hiển thị như văn bản |

### US-03 — Gửi yêu cầu chờ xác nhận

Là người đặt, tôi muốn gửi yêu cầu và nhận mã riêng để biết yêu cầu đã được ghi nhận, còn chờ phòng khám quyết định.

Nguồn: N01 giả thuyết; FR-03; BR-03/04/05; S01→S02.

| AC | GIVEN | WHEN | THEN |
|---|---|---|---|
| US-03-AC1 | Thiếu hoặc chỉ có khoảng trắng ở tên liên hệ/số liên hệ/tên người khám, hoặc chưa có giờ hợp lệ | Bấm gửi | Chỉ rõ trường/giờ còn thiếu; focus lỗi phù hợp; chưa tạo bản ghi |
| US-03-AC2 | Form hợp lệ, lưu thành công | Gửi | Tạo một mã duy nhất, status=pending, chưa có confirmedTime; kết quả hiện mã và “Chờ xác nhận” |
| US-03-AC3 | Một lượt đang xử lý | Bấm gửi liên tiếp | Chặn thao tác lặp; lượt đó không tạo nhiều yêu cầu hoặc nhiều thông báo thành công |
| US-03-AC4 | Đã có yêu cầu, kể cả cùng tên hoặc đã confirmed | Gửi một yêu cầu mới độc lập thành công | Có mã mới; yêu cầu cũ, trạng thái và giờ đã chốt của nó không bị thay đổi |
| US-03-AC5 | Cùng submissionId đã lưu nhưng màn gửi chưa nhận được kết quả | Đọc lại rồi retry theo BR-04 | Trả cùng requestId, không tăng số yêu cầu/sự kiện; nếu chưa đọc được kết quả thì báo chưa xác định, không tạo lượt mới |

### US-04 — Xem trạng thái đúng của yêu cầu

Là người đặt, tôi muốn xem lại đúng yêu cầu và lịch hiện hành để biết mình cần chờ hay phản hồi.

Nguồn: N01/N03 giả thuyết; FR-04; BR-05/10/11; S02.

| AC | GIVEN | WHEN | THEN |
|---|---|---|---|
| US-04-AC1 | Có mã hợp lệ và dữ liệu đã lưu | Mở kết quả hoặc tải lại | Tên người, bác sĩ, mã và trạng thái khớp bản ghi, không quay về mẫu cứng |
| US-04-AC2 | Yêu cầu confirmed có giờ đã chốt | Xem lại | Hiển thị Đã xác nhận cùng confirmedTime; không chỉ hiện pending hoặc giờ gốc nếu đã chốt giờ khác |
| US-04-AC3 | Chưa có đề nghị, hoặc đã có đề nghị/phản hồi | Xem bước tiếp theo | Chỉ hiển thị đề nghị thật; nhãn phản ánh trạng thái và không tự sinh giờ mới; trường hợp mã không có theo US-13 |

## E02 — Nhân viên tiếp nhận xử lý yêu cầu

### US-05 — Danh sách, tìm kiếm và bộ lọc

Là nhân viên tiếp nhận, tôi muốn tìm đúng yêu cầu cần xử lý để không bỏ sót hoặc chọn nhầm người.

Nguồn: N02/N03 giả thuyết; FR-05; BR-12; S05.

| AC | GIVEN | WHEN | THEN |
|---|---|---|---|
| US-05-AC1 | Có nhiều yêu cầu mẫu | Tìm theo mã, tên người khám hoặc người liên hệ | Chỉ trả bản ghi khớp; mỗi dòng/card giữ mã, hai vai trò người, giờ và trạng thái rõ |
| US-05-AC2 | Có đủ các trạng thái trong fixture | Chọn nhóm Chờ xử lý/Chờ phản hồi đổi giờ/Đã xác nhận | Bản ghi và số đếm dùng cùng định nghĩa BR-12; một yêu cầu không đồng thời thuộc các nhóm loại trừ nhau |
| US-05-AC3 | Không có dữ liệu hoặc không khớp tìm/lọc | Xem danh sách | Hai trạng thái trống được phân biệt; chỉ trường hợp không khớp có thao tác xóa bộ lọc; không dựng bản ghi giả để lấp bảng |
| US-05-AC4 | Fixture TD-01 có sáu trạng thái và tìm từ khóa theo TD-02 | Thay từ khóa rồi chọn tab | Count tính sau từ khóa/trước trạng thái; kết quả lần lượt khớp bảng TD-01/02, không ép Tất cả bằng ba nhóm khi có cancelled |

### US-06 — Mở chi tiết đúng yêu cầu

Là nhân viên, tôi muốn xem đủ thông tin và trạng thái của một mã để xử lý đúng lịch và đúng người.

Nguồn: N02/N04 giả thuyết; FR-06; BR-01/05/10; S05→S04.

| AC | GIVEN | WHEN | THEN |
|---|---|---|---|
| US-06-AC1 | Chọn một mã từ danh sách | Mở chi tiết | Mã, người liên hệ/người khám, bác sĩ, giờ gốc và thông tin đề nghị khớp đúng dòng đã chọn |
| US-06-AC2 | Yêu cầu reschedule | Xem thao tác | Có thông báo chờ người đặt phản hồi; không xác nhận hoặc thay đề nghị đang chờ qua luồng này |
| US-06-AC3 | Yêu cầu confirmed/cancelled | Xem chi tiết hoặc tải lại | Hiển thị trạng thái, giờ đã chốt nếu có; thao tác xử lý tiếp bị khóa; điều hướng không tự đổi trạng thái |

### US-07 — Xác nhận đúng giờ theo phản hồi

Là nhân viên, tôi muốn kiểm tra rồi chốt đúng giờ hợp lệ để hai phía thống nhất lịch đã được nhận.

Nguồn: N01/N02/N03 giả thuyết; FR-07; BR-05/08/09; S04→S06 hoặc xác nhận từ S05.

| AC | GIVEN | WHEN | THEN |
|---|---|---|---|
| US-07-AC1 | pending hoặc reschedule_declined; giờ gốc còn hợp lệ | Xác nhận thành công | status=confirmed; cặp (date,confirmedTime) là ngày/giờ gốc, dù còn lưu giờ đề nghị bị từ chối |
| US-07-AC2 | reschedule_accepted; giờ đề nghị còn hợp lệ | Xác nhận thành công | status=confirmed; cặp (date,confirmedTime) là ngày/giờ đề nghị; requestedTime vẫn giữ nguyên |
| US-07-AC3 | Giờ định chốt vừa hết chỗ/không còn hợp lệ | Xác nhận | Có lỗi nêu giờ không còn khả dụng; chưa chuyển confirmed/chưa đặt confirmedTime; không tự đổi giờ |
| US-07-AC4 | Hai yêu cầu mẫu cùng một bác sĩ/ngày/giờ chưa giữ chỗ | Xác nhận lần lượt cả hai với sức chứa demo một chỗ | Yêu cầu sau không được chốt trùng chỗ đã được yêu cầu trước xác nhận; cả thao tác ở danh sách/chi tiết dùng cùng quy tắc |
| US-07-AC5 | Giờ đề nghị đã được đồng ý nhưng bị chiếm trước khi chốt | Xác nhận rồi chọn đề nghị lại hợp lệ | Không chốt; có đường gửi vòng đề nghị mới cần phản hồi lại. Nếu không có giờ cùng ngày thì hiện chưa có lựa chọn, không tự hủy/đổi ngày |
| US-07-AC6 | Màn thao tác có revision cũ hoặc bản ghi đã confirmed | Thử xác nhận | Không sửa dữ liệu hiện hành; yêu cầu xem lại. Retry cùng operationId đã thành công chỉ trả kết quả trước, không thêm sự kiện/chỗ |

### US-08 — Đề nghị giờ khác cùng ngày

Là nhân viên, tôi muốn gửi giờ thay thế kèm lý do để người đặt chủ động phản hồi trước khi chốt.

Nguồn: N03 giả thuyết; FR-08; BR-06/09; S04/S05→S03.

| AC | GIVEN | WHEN | THEN |
|---|---|---|---|
| US-08-AC1 | pending hoặc reschedule_declined | Chọn giờ khác giờ gốc, cùng ngày/bác sĩ, còn hợp lệ và có lý do; gửi thành công | Tạo proposalId mới, lưu đúng giờ/lý do, status=reschedule, phản hồi mới chưa có; giữ giờ gốc và chưa tạo confirmedTime |
| US-08-AC2 | Giờ không hợp lệ, thiếu lý do, hoặc trùng giờ gốc ở nhánh pending/declined | Gửi đề nghị | Chỉ rõ lỗi, chưa đổi trạng thái hoặc lưu thành công; ngoại lệ đề nghị lại từ accepted theo BR-06 có thể dùng giờ gốc còn trống nhưng không được giữ đồng ý cũ |
| US-08-AC3 | Đã gửi đề nghị 13:30 | Mở trang phản hồi phía người đặt | Hiển thị đúng 13:30 và giờ gốc tách biệt, không cố định thành 10:30 |
| US-08-AC4 | reschedule đang chờ, confirmed/cancelled, hoặc accepted có giờ vẫn hợp lệ | Thử gửi đề nghị qua luồng hiện tại | Không thay đề nghị/phản hồi; chỉ accepted có giờ đã hết khả dụng mới được dùng ngoại lệ đề nghị lại của BR-06 |
| US-08-AC5 | accepted có giờ hết khả dụng; cùng ngày còn giờ khác hoặc giờ gốc | Nhân viên đề nghị lại với lý do | proposalId mới, status=reschedule, chưa có phản hồi vòng mới; vòng đồng ý cũ được giữ trong lịch sử và không tự áp dụng cho giờ mới |

## E03 — Người đặt phản hồi và xem kết quả

### US-09 — Đồng ý giờ đề nghị

Là người đặt, tôi muốn đồng ý giờ thay thế để nhân viên biết lựa chọn của tôi trước khi xác nhận chính thức.

Nguồn: N03 giả thuyết; FR-09; BR-07/08; S03.

| AC | GIVEN | WHEN | THEN |
|---|---|---|---|
| US-09-AC1 | reschedule có đề nghị hợp lệ | Đồng ý thành công | status=reschedule_accepted; giữ giờ gốc/đề nghị; chưa có confirmedTime; nhãn nói rõ chờ nhân viên xác nhận |
| US-09-AC2 | Đã đồng ý | Bấm lại, bấm từ chối hoặc tải lại trang | Phản hồi của đề nghị đó giữ nguyên, hai thao tác bị khóa; không tự confirmed |
| US-09-AC3 | Không có đề nghị đang chờ, mã sai hoặc yêu cầu đã kết thúc | Mở link hoặc thử phản hồi | Không tạo quyết định/giờ mẫu; hiển thị trạng thái hoặc nhánh lỗi đúng |
| US-09-AC4 | Màn đang hiển thị proposalId/revision cũ, yêu cầu đã có vòng đề nghị mới | Bấm đồng ý từ màn cũ | Không đồng ý vòng mới; thông báo dữ liệu đã thay đổi và yêu cầu xem lại |

### US-10 — Từ chối giờ đề nghị

Là người đặt, tôi muốn từ chối giờ thay thế để nhân viên biết tôi chưa chấp nhận đổi lịch.

Nguồn: N03 giả thuyết; FR-10; BR-07/08/09; S03→S04.

| AC | GIVEN | WHEN | THEN |
|---|---|---|---|
| US-10-AC1 | reschedule có đề nghị thật | Từ chối thành công | status=reschedule_declined; requestedTime giữ nguyên; giờ đề nghị/phản hồi còn để đối chiếu; chưa có giờ đã chốt |
| US-10-AC2 | Đã từ chối | Tải lại hoặc bấm đồng ý của đề nghị cũ | Quyết định không bị đảo; hiển thị chờ xử lý, không hứa giờ gốc đã được giữ chỗ |
| US-10-AC3 | Nhân viên xem yêu cầu bị từ chối | Kiểm tra bước tiếp | Có thể kiểm tra/chốt giờ gốc nếu còn hợp lệ hoặc khởi tạo đề nghị mới theo BR-06; không chốt giờ đã bị từ chối |
| US-10-AC4 | Màn cũ đang hiển thị đề nghị đã kết thúc, vòng mới đang chờ | Bấm từ chối từ màn cũ | Không từ chối vòng mới hoặc đảo phản hồi cũ; yêu cầu tải lại bản hiện hành |

### US-11 — Xem kết quả xác nhận và giờ áp dụng

Là người đặt hoặc nhân viên trong demo, tôi muốn đọc kết quả chốt lịch rõ ràng để không dùng nhầm giờ cũ/giờ bị từ chối.

Nguồn: N01/N03 giả thuyết; FR-11; BR-08/11; S06 và S02.

| AC | GIVEN | WHEN | THEN |
|---|---|---|---|
| US-11-AC1 | confirmed và confirmedTime hợp lệ | Mở kết quả | Hiển thị mã, đúng người và giờ đã chốt; giờ gốc/đề nghị nếu hiện phải có label riêng |
| US-11-AC2 | pending/đang đổi/chưa có confirmedTime | Mở nhầm URL kết quả xác nhận | Hiển thị chưa được xác nhận/trạng thái thật; không có thành công giả hoặc tự đổi trạng thái; có đường quay chi tiết |
| US-11-AC3 | Đã xác nhận | Đọc nội dung và tải lại | Không hứa SMS/khám đúng phút; dữ liệu giữ đúng; thao tác xác nhận/đổi của luồng kết thúc bị khóa |

## E04 — Độ tin cậy và khả năng trình diễn

### US-12 — Thử lại sau lỗi mà không mất thông tin

Là người đang gửi hoặc xử lý yêu cầu, tôi muốn biết thao tác thất bại và có thể thử lại để tránh mất dữ liệu hoặc tưởng đã thành công.

Nguồn: FR-12; BR-04/09/14; S01/S04/S05 và trạng thái hệ thống.

| AC | GIVEN | WHEN | THEN |
|---|---|---|---|
| US-12-AC1 | Form hợp lệ và bật mô phỏng lỗi gửi | Gửi | Hiển thị lỗi có thử lại, giữ thông tin; không tạo thành công giả; thoát loading và có thể xử lý tiếp |
| US-12-AC2 | Lượt thao tác chưa lưu, dữ liệu còn hợp lệ | Thử lại với cùng submissionId/operationId | Tạo tối đa một kết quả thành công; record, revision và sự kiện nhất quán, không sửa dữ liệu cũ ngoài ý định |
| US-12-AC3 | Giờ đang chọn vừa mất khả dụng | Gửi/xác nhận | Thông báo giờ cần kiểm tra lại; giữ thông tin người và trạng thái trước; không tự chọn/chốt giờ khác |
| US-12-AC4 | Thay đổi đã lưu nhưng phản hồi/kết quả hiển thị bị gián đoạn | Retry cùng operationId sau đọc lại | Trả đúng kết quả trước, không ghi thêm sự kiện hay đổi revision lần nữa; nếu chưa xác định được kết quả thì hiển thị chưa xác định |

### US-13 — Xử lý mã không có và dữ liệu lưu lỗi

Là người dùng demo, tôi muốn thấy lỗi rõ ràng thay vì dữ liệu của một người khác để không xử lý nhầm yêu cầu.

Nguồn: FR-13; BR-10/15; S02/S03/S04/S05/S06.

| AC | GIVEN | WHEN | THEN |
|---|---|---|---|
| US-13-AC1 | Query id hoặc activeId không có trong dữ liệu | Mở màn đọc bản ghi | Hiển thị không tìm thấy và đường quay lại; không lấy bản ghi đầu hoặc mẫu thay thế; khóa thao tác |
| US-13-AC2 | Dữ liệu lưu hỏng JSON/sai schema | Mở chi tiết/danh sách/kết quả | Hiển thị lỗi dữ liệu riêng, ẩn thông tin cũ, không crash hoặc tự reset/hiện dữ liệu mẫu thành dữ liệu thật |
| US-13-AC3 | Đang ở lỗi hoặc không tìm thấy | Quay lại hoặc hủy khôi phục | Điều hướng không làm phát sinh yêu cầu hay sửa trạng thái; chỉ reset sau xác nhận theo US-16 |
| US-13-AC4 | Dữ liệu chuẩn là mảng rỗng hợp lệ hoặc là fixture/schema hỏng | Mở danh sách | Mảng rỗng hiện chưa có yêu cầu và không tự seed; schema hỏng hiện lỗi riêng và không lộ dữ liệu cũ |
| US-13-AC5 | Mô phỏng lỗi trước lúc lưu thay đổi trạng thái | Thực hiện hành động | Bản ghi/revision/sự kiện trước giữ nguyên, không có thành công nửa chừng; không được báo đã confirmed |

### US-14 — Dùng trên mobile và bằng bàn phím

Là người dùng demo, tôi muốn đọc và thao tác rõ ràng trên màn hình nhỏ hoặc bằng bàn phím để hoàn thành cùng luồng.

Nguồn: DESIGN.md, NFR-02/03; mọi màn và component sheet.

| AC | GIVEN | WHEN | THEN |
|---|---|---|---|
| US-14-AC1 | Các viewport 375px, 768px, 1440px và tên mẫu dài trong TEST-DATA | Chạy các luồng đặt/xử lý/đổi giờ | Không tràn ngang toàn trang; tên/nút/trạng thái không mất nội dung; danh sách mobile có nhãn. 360px là mở rộng, không trộn vào kết quả bắt buộc |
| US-14-AC2 | Form hoặc nhóm chọn được focus bằng Tab | Chọn và gửi thiếu trường | Có tên/label, trạng thái chọn/lỗi; thao tác bàn phím hoạt động; lỗi gắn đúng trường và focus phù hợp |
| US-14-AC3 | Mở hộp thoại | Dùng Tab/Shift+Tab rồi Escape/đóng | Focus nằm trong dialog, nền không thao tác được; có tên/role phù hợp; đóng trả focus tới nơi mở còn tồn tại |
| US-14-AC4 | Desktop 1440px với dữ liệu TD-07 | Phóng to chữ 200% và dùng Tab đến hành động chính | Có thể đọc/đến được nội dung và nút, cuộn dọc được; không cắt mất dữ liệu hoặc che focus; không suy kết quả từ screenshot 100% |

### US-15 — Đối chiếu diễn biến của cùng yêu cầu

Là người xử lý, tôi muốn xem được diễn biến tối thiểu và lịch gốc/đề nghị/đã chốt để giải thích quyết định mà không nhầm các vòng đổi giờ.

Nguồn: N03 giả thuyết; FR-14; BR-13; S04/S06. Đây là yêu cầu cần triển khai/kiểm tra mới, không mặc định timeline hiện tại đã đáp ứng.

| AC | GIVEN | WHEN | THEN |
|---|---|---|---|
| US-15-AC1 | Có hành động gửi/đề nghị/phản hồi/xác nhận thành công | Xem lịch sử | Mỗi sự kiện có eventId/operationId, thứ tự, requestId, proposalId nếu có, vai trò, trước/sau và thời gian demo hoặc nguồn fixture; revision tăng đúng một lần cho mỗi thay đổi mới |
| US-15-AC2 | Có vòng đề nghị bị từ chối rồi một đề nghị mới | Xem lại | Vẫn phân biệt được hai vòng, phản hồi thuộc đúng đề nghị; không chỉ dựng lịch sử mất vòng cũ từ status hiện tại |
| US-15-AC3 | Tên/lý do chứa ký tự giống HTML | Hiển thị chi tiết/lịch sử | Hiển thị như văn bản, không chạy markup; lịch sử record khác không bị trộn vào |
| US-15-AC4 | Một thao tác đã thành công hoặc thất bại trước lưu | Retry cùng operationId hoặc mở lại | Thành công có đúng một sự kiện; thất bại chưa lưu không có sự kiện thành công; thứ tự và revision không bị nhân đôi |

### US-16 — Khởi động và đặt lại demo có chủ ý

Là người trình bày, tôi muốn mở và đặt lại dữ liệu mẫu rõ ràng để diễn tập mà không phụ thuộc preview hosted của Stitch.

Nguồn: FR-15, NFR-06; BR-15; trang mở demo và trạng thái khôi phục.

| AC | GIVEN | WHEN | THEN |
|---|---|---|---|
| US-16-AC1 | Máy đáp ứng hướng dẫn và có nguồn CSS/font cần thiết | Chạy trình mở demo | Mở trang bắt đầu và các luồng cùng nơi lưu trạng thái; không yêu cầu URL stitched.dev hoạt động |
| US-16-AC2 | Đang có dữ liệu mô phỏng | Chọn đặt lại rồi hủy xác nhận | Không thay dữ liệu hoặc lịch đang có |
| US-16-AC3 | Người trình bày xác nhận đặt lại | Reset thành công | Chỉ dữ liệu thuộc demo được đặt lại, giao diện nói rõ dữ liệu mẫu; không reset âm thầm khi gặp lỗi đọc |
| US-16-AC4 | Có form/activeId của dữ liệu demo trước reset | Reset được xác nhận rồi quay lại | Xóa ngữ cảnh cũ và mở dữ liệu mẫu phiên mới có nhãn; không gửi lại form hoặc hành động cũ vào bản ghi mẫu |

## Ghi kết quả và chia task

Mỗi story được chọn cho Sprint cần task triển khai, task kiểm tra và người nhận do nhóm tự xác nhận. Bằng chứng ghi theo `US-xx-ACn → phiên bản phần mềm → bước chạy → thực tế → đạt/chưa đạt → người/ngày thực`. Chưa có bảng kết quả triển khai mới trong tài liệu này. Không điền kết quả đạt chỉ vì đã có acceptance criteria.
Dữ liệu kiểm tra hoàn toàn giả và các kết quả mong đợi ở [TEST-DATA.md](TEST-DATA.md). Các hàng AC mới bổ sung sau review chưa được chạy trên phần mềm; xem [review](reviews/REVIEW-2026-12-02.md).
