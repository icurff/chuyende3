# PRD — Healthcare Portal

**Phiên bản giai đoạn trước:** đọc [PRD-WEB-v0.3.md](PRD-WEB-v0.3.md) để xem phạm vi sản phẩm cuối kỳ, Supabase và các quy tắc bổ sung. Giữ nội dung v0.2 bên dưới làm đường cơ sở; chưa tự đánh dấu mọi AC đã nghiệm thu.

**v0.2 · 02/12/2026 · Đã review logic tài liệu, vẫn là draft cho demo học phần.** Người sở hữu sản phẩm: người phụ trách nhóm, tên cần nhóm điền. Người duyệt nghiệp vụ: chưa có phòng khám được xác nhận. Nhóm 9 người; chưa cam kết công nghệ, ngân sách hoặc Sprint.

## 1. Bối cảnh và vấn đề

Giả thuyết CP-01: người đặt và người tiếp nhận cần cùng hiểu yêu cầu đã được xác nhận chưa, lịch nào có hiệu lực và ai xử lý khi có thay đổi. Các tình huống SP-01–SP-04 trong [Problem Statement](../research-discovery/findings/problem-statement.md) là đầu vào nghiên cứu, chưa phải sự việc đã quan sát tại cơ sở mục tiêu.

Nhóm đã có prototype 6 desktop + 6 mobile và state sheet. Kiểm thử kỹ thuật đã hỗ trợ tính nhất quán của một số luồng demo; chưa chứng minh giảm chờ, giảm việc hay người dùng muốn chuyển sang portal. Người phụ trách xác nhận ngày 02/12 chưa tiếp cận người tham gia. VAL-01, USE-03 và tính phù hợp nghiệp vụ của FEA-01 tiếp tục mở.

## 2. Mục tiêu của bản demo

- G01: người đặt phân biệt gửi yêu cầu với lịch đã xác nhận và nhận biết đúng giờ áp dụng.
- G02: nhân viên xử lý cùng một yêu cầu với dữ liệu thống nhất, không tự ghi đè thông tin người khác.
- G03: trình diễn đủ nhánh xác nhận giờ gốc, đề nghị giờ khác, đồng ý/từ chối và xử lý lỗi.
- G04: nhóm truy được yêu cầu tới nguồn giả thuyết, quy tắc, story, màn hình và bằng chứng nghiệm thu.

**Tiêu chí nghiệm thu đề xuất:** từng story thuộc bản demo có AC được chạy và ghi kết quả trên bản phần mềm thực tế; không còn lỗi làm sai người, sai mã, sai giờ hoặc sai trạng thái trong các ca nghiệm thu; các luồng bắt buộc chạy trên desktop/mobile. Đây là mục tiêu kiểm tra, chưa phải kết quả triển khai PRD.

Không đặt KPI giảm thời gian chờ/no-show, doanh thu hoặc mức hài lòng khi chưa có baseline. Tỷ lệ người dùng hoàn thành tác vụ chỉ được báo khi có phiên thật, mẫu số và cách đo; không dùng số ca tự động làm số người dùng.

## 3. Vai trò và công việc

| Vai trò | Công việc trong demo | Không được mặc định |
|---|---|---|
| P01 — người đặt/người liên hệ | Chọn lịch, đặt cho mình/người thân, xem trạng thái, phản hồi đề nghị đổi giờ | Không nhất thiết là người được khám; không có quyền xác nhận thay cơ sở |
| P02 — nhân viên tiếp nhận | Xem danh sách/chi tiết, xác nhận hoặc đề nghị giờ khác | Không tự là bác sĩ, chủ cơ sở hay người duyệt mua phần mềm |
| Người được khám | Được ghi riêng trong yêu cầu | Không bắt buộc có tài khoản hoặc tự dùng giao diện |
| Bác sĩ/quản lý | Cung cấp dữ liệu/quy tắc giả định để demo | Chưa làm giao diện bác sĩ/admin riêng; chính sách thực tế chưa được duyệt |

Chuyển vai trò bằng tab trong prototype chỉ là điều khiển trình diễn, không phải đăng nhập hoặc phân quyền bảo mật.

## 4. Phạm vi phiên bản demo đề xuất

**Bao gồm:** một cơ sở mô phỏng; danh sách bác sĩ/ngày/giờ mẫu; thông tin người liên hệ/người khám; gửi và xem yêu cầu; danh sách, tìm kiếm và lọc phía nhân viên; xác nhận; đề nghị giờ khác cùng ngày và cùng bác sĩ; phản hồi đồng ý/từ chối; giờ đã chốt; lịch sử tối thiểu; lỗi, khôi phục dữ liệu mẫu và hiển thị mobile/bàn phím.

**Chưa bao gồm:** hủy lịch như một tính năng người dùng, đổi bác sĩ/ngày sau khi gửi, sửa thông tin sau gửi, hồ sơ bệnh án, kê đơn/kho thuốc, thanh toán, nhắc hẹn/SMS thật, đa chi nhánh, check-in/QR, giao diện bác sĩ, báo cáo doanh thu, hệ thống đăng nhập/quyền truy cập dùng thật, đồng bộ đa người dùng hoặc triển khai cơ sở thật. Phạm vi ghi dữ liệu là một người trình diễn, một tab ghi tại một thời điểm; nhiều tab/người ghi đồng thời chưa được đảm bảo.

`cancelled` chỉ là trạng thái nhận diện/khóa thao tác nếu fixture chứa bản ghi đó; chưa có story tạo/hủy yêu cầu. Giờ mẫu có thể là ngày trong quá khứ nếu ghi rõ fixture; không trình bày thành lịch đang nhận khám thật. Một ô giờ xác nhận tương ứng một chỗ trong mô hình demo là quyết định đề xuất, chưa đại diện sức chứa thực tế của cơ sở.

## 5. Luồng chính

1. Người đặt chọn bác sĩ/ngày/giờ hợp lệ và nhập người liên hệ/người khám.
2. Gửi thành công tạo mã yêu cầu mới, trạng thái `pending`; lỗi gửi không tạo thành công giả.
3. Nhân viên xem yêu cầu và kiểm tra lịch mẫu hiện hành.
4. Nếu nhận giờ gốc: xác nhận → `confirmed`, lưu giờ đã chốt.
5. Nếu cần giờ khác: gửi đề nghị → `reschedule`; giờ gốc vẫn là lịch mong muốn, chưa phải lịch được đảm bảo.
6. Người đặt đồng ý → `reschedule_accepted`, vẫn chờ nhân viên; từ chối → `reschedule_declined`, giữ giờ mong muốn gốc.
7. Nhân viên kiểm tra lại giờ trước khi xác nhận: đồng ý thì chốt giờ đề nghị, từ chối thì chốt giờ gốc nếu còn hợp lệ. Nếu giờ hết chỗ, giữ trạng thái và báo lỗi, không âm thầm đổi giờ. Riêng giờ mới đã được đồng ý nhưng nay hết khả dụng: nhân viên có thể gửi một vòng đề nghị mới với proposalId mới, cần người đặt phản hồi lại; không chuyển đồng ý cũ sang giờ mới.
8. Mọi màn đọc trạng thái/bản ghi thực; mã không có hoặc dữ liệu lỗi hiển thị nhánh riêng.

Chi tiết quyền, trạng thái và các điều không được thay đổi nằm trong [BUSINESS-RULES.md](BUSINESS-RULES.md).

## 6. Yêu cầu chức năng

| Mã | Nội dung | Story |
|---|---|---|
| FR-01 | Chọn bác sĩ, ngày, giờ; đổi bác sĩ/ngày phải chọn lại giờ | US-01 |
| FR-02 | Tách người liên hệ và người khám; trường tùy chọn không bị ép nhập | US-02 |
| FR-03 | Validation theo BR-03; submissionId nhận diện cùng lượt để retry an toàn, mã mới cho lượt độc lập | US-03 |
| FR-04 | Đọc đúng trạng thái và giờ hiệu lực của mã đang xem | US-04 |
| FR-05 | Danh sách, tìm kiếm, lọc và số đếm thống nhất với nhóm trạng thái | US-05 |
| FR-06 | Chi tiết đúng bản ghi và quyền thao tác theo trạng thái | US-06 |
| FR-07 | Kiểm tra giờ trước khi xác nhận; lưu giờ đã chốt đúng nhánh | US-07 |
| FR-08 | Đề nghị có proposalId; giữ giờ gốc, chỉ xin phản hồi vòng hiện hành; có đề nghị lại khi giờ đã đồng ý hết khả dụng | US-08 |
| FR-09 | Đồng ý đề nghị chỉ chuyển sang chờ nhân viên xác nhận | US-09 |
| FR-10 | Từ chối giữ giờ mong muốn gốc, khóa đảo quyết định của đề nghị đó | US-10 |
| FR-11 | Kết quả xác nhận chỉ báo thành công với trạng thái/giờ đã chốt hợp lệ | US-11 |
| FR-12 | Loading/lỗi/retry, phân biệt chưa lưu và chưa rõ kết quả, không nhân đôi khi đã lưu; kiểm tra giờ vừa hết chỗ | US-12 |
| FR-13 | Không tìm thấy/sai dữ liệu lưu có nhánh riêng, không lấy hồ sơ khác | US-13 |
| FR-14 | Lịch sử các vòng và operationId/revision được lưu nhất quán với trạng thái; yêu cầu cốt lõi | US-15 |
| FR-15 | Đặt lại dữ liệu demo sau xác nhận rõ ràng | US-16 |

FR-05, FR-07, FR-08 và FR-14 có điểm làm rõ mới so với prototype; không coi bản xuất cũ đã tự đáp ứng. Xem D01–D06 ở TRACEABILITY.

## 7. Yêu cầu chất lượng và cách nghiệm thu

| Mã | Yêu cầu đề xuất | Cách kiểm tra khi triển khai |
|---|---|---|
| NFR-01 | Nhất quán mã/người/giờ/trạng thái giữa các màn, kể cả tải lại | Chạy luồng có đổi dữ liệu và reload, đối chiếu bản ghi; US-03/04/06/07/11 |
| NFR-02 | Hai vai trò dùng được ở mobile/desktop, không mất nút/nội dung khi tên dài | Nghiệm thu 375px, 768px, 1440px; thêm tình huống phóng to chữ 200% ở desktop theo TEST-DATA. 360px là kiểm tra mở rộng chưa bắt buộc. Đây là mục tiêu mới, chưa có kết quả; US-14 |
| NFR-03 | Control có label, trạng thái chọn/lỗi và focus rõ; dialog giữ focus, Escape/đóng trả focus | Kiểm tra bàn phím, error association, Tab/Shift+Tab và nội dung trạng thái; US-14. Chưa tuyên bố đạt toàn bộ chuẩn accessibility |
| NFR-04 | Văn bản người dùng hiển thị như văn bản, không được thực thi như HTML | Nhập tên/ghi chú có dấu và ký tự đặc biệt; không có markup chạy ngoài ý định; US-02/15 |
| NFR-05 | Lỗi lưu/đọc không ghi đè dữ liệu thành mẫu, không báo thành công giả | Mô phỏng lỗi gửi, JSON/schema lỗi và mã không có; US-12/13/16 |
| NFR-06 | Mở được demo theo hướng dẫn với trạng thái dùng chung trong cùng trình duyệt | Chạy từ máy người trình bày theo README; không phụ thuộc hosted Stitch 502; US-16 |

Không tự đặt cam kết tải trang, uptime, số người đồng thời hay chi phí vận hành. Các thông số này cần môi trường và dữ liệu đo riêng.

## 8. Dữ liệu và quy ước

Tên trường là hợp đồng nghiệp vụ đề xuất, không ép công nghệ/schema cuối:

| Nhóm | Dữ liệu cần có |
|---|---|
| Nhận diện yêu cầu | `requestId` duy nhất; `submissionId` của lượt tạo, `revision` của bản ghi; không dùng tên/số điện thoại như khóa |
| Người liên hệ | `contactName`, `phone` bắt buộc trong demo; không tự xác minh số điện thoại thật |
| Người khám | `patientName` bắt buộc; `patientMeta`, `note` tùy chọn; dùng dữ liệu giả trong demo |
| Lịch mong muốn | `doctorId`, `doctorName`, `date` dạng YYYY-MM-DD, `requestedTime` dạng HH:mm; nhãn tiếng Việt chỉ để hiển thị |
| Đề nghị | `proposalId`, `proposedTime` dạng HH:mm, `proposedReason`; các vòng cũ ở lịch sử, không ghi đè mất phản hồi |
| Chốt lịch | `confirmedTime` dạng HH:mm chỉ có khi xác nhận thành công; ngày lấy từ `date`, không nhét nhãn ngày vào chuỗi giờ |
| Tiến trình | `status`, `revision` và kết quả operationId; không tạo timestamp cho sự kiện chưa xảy ra |
| Lịch sử tối thiểu | eventId/operationId, thứ tự, requestId, proposalId, loại hành động/vai trò, trước/sau, giờ/lý do/phản hồi của vòng tương ứng hoặc giờ đã chốt và thời gian demo; fixture có nhãn riêng |

Nhóm cần chọn giải pháp lưu sau refinement. Hợp đồng yêu cầu một nguồn dữ liệu chuẩn; lưu bản ghi, trạng thái, revision và sự kiện như một thay đổi nhất quán. Lỗi trước khi lưu không để lại confirmed hoặc sự kiện thành công nửa chừng. Khi chưa rõ kết quả, đọc lại operationId/submissionId trước retry; nếu chưa thể xác định thì giữ thông báo chưa xác định, không báo thành công hoặc tạo bản ghi mới mù quáng. Browser storage chỉ phù hợp demo cùng máy, không chứng minh quyền truy cập hoặc đồng bộ thật. Có `requestId` trong URL không tự cấp quyền xem dữ liệu ngoài phạm vi dữ liệu giả của demo.

## 9. Điều kiện hoàn thành và bàn giao

- PRD/rules/story được nhóm review; người quyết định, phiên bản và điểm còn mở được ghi thực.
- Mỗi story được chọn có AC được kiểm tra trên phần mềm mới, người kiểm tra và bằng chứng; không lấy kết quả kiểm thử prototype để gán Done.
- Kiểm tra ít nhất các nhánh: nhận giờ gốc; đề nghị–đồng ý–chốt; từ chối–chốt giờ gốc; giờ đã đồng ý hết chỗ–đề nghị lại; phản hồi cũ cho vòng mới bị chặn; đã lưu nhưng chưa nhận kết quả–retry; mảng rỗng hợp lệ; dữ liệu lưu lỗi; bộ lọc/số đếm có tìm kiếm; mobile/bàn phím.
- Dữ liệu fixture, cách khởi động và cách đặt lại được ghi trong hướng dẫn; không chứa dữ liệu bệnh nhân thật.
- Không còn lỗi chưa xử lý làm sai người, mã, giờ hoặc trạng thái trong phạm vi đã chọn. Lỗi còn lại được ghi, không tự xóa khỏi báo cáo.

## 10. Câu hỏi mở và quản lý thay đổi

Chưa có quy tắc cơ sở thật về giờ hẹn, công suất, quyền duyệt/đổi, thời hạn phản hồi hoặc nguồn lịch chuẩn. Chưa có danh sách tên phụ trách từng story, ước lượng, ngân sách, cơ chế xác thực hay lựa chọn kiến trúc. Những việc này được giữ trong backlog refinement, không tự giải bằng số liệu AI.

Nếu bằng chứng nghiên cứu trái giả thuyết, cập nhật CP/N, PRD/rules, stories và prototype liên quan; giữ dấu thay đổi và lý do. Không coi phần mềm đã làm là lý do buộc người dùng chấp nhận quy trình.
## 11. Kết quả review v0.2

Đã sửa các mâu thuẫn tĩnh nêu trong [báo cáo review](reviews/REVIEW-2026-12-02.md). [TEST-DATA.md](TEST-DATA.md) cung cấp tình huống giả để kiểm tra 64 AC; không phải kết quả chạy. Review này không chọn Sprint, công nghệ, owner hoặc nâng trạng thái nghiên cứu thành validated.
