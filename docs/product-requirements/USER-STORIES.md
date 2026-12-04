# Healthcare Portal — User Stories

Mã US-W dùng cho bộ yêu cầu web. Mỗi AC bên dưới là điều kiện kiểm tra, không phải xác nhận đã đạt. Trạng thái code/local/cloud được theo dõi trong [backlog](PRODUCT-BACKLOG.md) và [traceability](TRACEABILITY.md).

**Owner:** TV1 frontend người bệnh; TV2 frontend chuyên môn/UI chung; TV3 Supabase/tích hợp. Người phụ trách QA/sửa lỗi đối chiếu bằng chứng trước khi nghiệm thu.

## US-W01 — Đăng ký, đăng nhập và khôi phục

Là **Người bệnh**, tôi muốn truy cập tài khoản của mình.

Yêu cầu: FR-W01 · Quy tắc: BR-W01/15/18 · Phối hợp: TV1 + TV3.

- **US-W01-AC1:** Khi đăng ký hợp lệ, tài khoản được tạo qua Auth với role patient; không nhận quyền cao hơn từ metadata.
- **US-W01-AC2:** Khi đăng nhập thành công, mở đúng khu vực theo role; đăng xuất/đổi user không còn dữ liệu người trước.
- **US-W01-AC3:** Khi khôi phục mật khẩu hoặc thiếu cấu hình, hiển thị đúng kết quả; chưa gửi email thì không báo đã gửi.

## US-W02 — Tìm bác sĩ, cơ sở và dịch vụ

Là **Người bệnh**, tôi muốn lựa chọn nơi/chuyên khoa phù hợp.

Yêu cầu: FR-W02 · Quy tắc: BR-W03/15 · Phối hợp: TV1.

- **US-W02-AC1:** Khi tìm/lọc danh mục đang nhận, kết quả khớp và giữ điều kiện chọn.
- **US-W02-AC2:** Khi không có kết quả hoặc mã lạ, hiển thị trống/không tìm thấy, không thay bằng đối tượng khác.
- **US-W02-AC3:** Khi chọn bác sĩ/dịch vụ/cơ sở, chuyển đúng thông tin vào bước xem hoặc đặt lịch.

## US-W03 — Xem và lưu bác sĩ

Là **Người bệnh**, tôi muốn xem thông tin và tìm lại bác sĩ đã lưu.

Yêu cầu: FR-W02 · Quy tắc: BR-W01/15 · Phối hợp: TV1.

- **US-W03-AC1:** Chi tiết hiển thị đúng bác sĩ, cơ sở, chuyên khoa và phí tham khảo.
- **US-W03-AC2:** Lưu/bỏ lưu được giữ theo tài khoản sau reload; không ghi nhầm tùy chọn của người khác.
- **US-W03-AC3:** Bác sĩ tạm dừng không xuất hiện như lựa chọn nhận lịch mới.

## US-W04 — Chọn ngày và giờ

Là **Người bệnh**, tôi muốn gửi giờ mong muốn hợp lệ.

Yêu cầu: FR-W03 · Quy tắc: BR-W03/05 · Phối hợp: TV1 + TV3.

- **US-W04-AC1:** Chỉ chọn/gửi slot thuộc lịch đang nhận; ngày/giờ bị chặn không được gửi thành công.
- **US-W04-AC2:** Đổi bác sĩ/ngày xóa giờ đã chọn và giữ thông tin liên hệ/người khám.
- **US-W04-AC3:** Khi chỗ thay đổi trước lúc gửi/chốt, kiểm tra lại dữ liệu hiện hành và báo lỗi đúng.

## US-W05 — Gửi yêu cầu cho đúng người

Là **Người bệnh/người đặt hộ**, tôi muốn tách liên hệ và người khám.

Yêu cầu: FR-W03/08 · Quy tắc: BR-W02/04/07 · Phối hợp: TV1 + TV3.

- **US-W05-AC1:** Form kiểm tra trường bắt buộc sau trim; tự đặt và đặt hộ giữ đúng thông tin.
- **US-W05-AC2:** Khi chọn hồ sơ gia đình, gửi patientProfileId đúng chủ tài khoản; server chặn hồ sơ người khác.
- **US-W05-AC3:** Lưu thành công trả một mã pending; retry cùng lượt không nhân đôi và chưa giữ chỗ.

## US-W06 — Theo dõi trạng thái và lịch sử

Là **Người bệnh**, tôi muốn biết giờ nào đã chốt và bước tiếp theo.

Yêu cầu: FR-W03/04 · Quy tắc: BR-W05/06/18 · Phối hợp: TV1.

- **US-W06-AC1:** Mở mã của mình hiển thị trạng thái hiện hành sau reload hoặc nhận thay đổi được phép.
- **US-W06-AC2:** Accepted/declined không được hiển thị như confirmed; chỉ confirmed có giờ chốt.
- **US-W06-AC3:** Lịch sử giữ các vòng và sự kiện của đúng yêu cầu; mã lạ/không có quyền không mở dữ liệu khác.

## US-W07 — Xử lý danh sách yêu cầu

Là **Lễ tân**, tôi muốn tìm việc cần giải quyết.

Yêu cầu: FR-W04 · Quy tắc: BR-W01/19 · Phối hợp: TV2.

- **US-W07-AC1:** Tìm theo mã/người khám/liên hệ sau trim, không phân biệt hoa/thường trong phạm vi đã nêu.
- **US-W07-AC2:** Count tính sau keyword trước status; các nhóm và cancelled theo BR-W19.
- **US-W07-AC3:** Phân biệt danh sách trống với không khớp bộ lọc; mở đúng requestId từ desktop và mobile.

## US-W08 — Xác nhận đúng giờ

Là **Lễ tân**, tôi muốn chốt lịch còn chỗ.

Yêu cầu: FR-W04 · Quy tắc: BR-W05/07 · Phối hợp: TV2 + TV3.

- **US-W08-AC1:** Pending/declined lấy giờ gốc; accepted lấy giờ đề nghị đã đồng ý của vòng hiện hành.
- **US-W08-AC2:** Chỉ confirmed khi transaction thành công; hai lượt chốt cùng slot chỉ có một thành công.
- **US-W08-AC3:** Nếu hết chỗ/stale/lỗi, không tăng sự kiện thành công hoặc tự chốt giờ khác.

## US-W09 — Thỏa thuận đổi giờ

Là **Người bệnh và lễ tân**, tôi muốn xử lý thay đổi có phản hồi rõ.

Yêu cầu: FR-W04 · Quy tắc: BR-W06/07 · Phối hợp: TV1 + TV2 + TV3.

- **US-W09-AC1:** Đề nghị hợp lệ có lý do/proposalId mới và không ghi đè vòng đang chờ.
- **US-W09-AC2:** Chủ yêu cầu phản hồi đúng revision/proposalId; đồng ý vẫn chờ lễ tân, từ chối giữ requestedTime.
- **US-W09-AC3:** Accepted hết chỗ cho phép đề nghị vòng mới theo quy tắc; phản hồi cũ không áp dụng cho vòng mới.

## US-W10 — Hủy lịch có lý do

Là **Người bệnh hoặc lễ tân**, tôi muốn dừng yêu cầu còn hợp lệ.

Yêu cầu: FR-W04 · Quy tắc: BR-W08 · Phối hợp: TV1 + TV2 + TV3.

- **US-W10-AC1:** Hủy được phép cần lý do, ghi lịch sử và chuyển cancelled.
- **US-W10-AC2:** Hủy confirmed hợp lệ giải phóng slot nhưng giữ sự kiện giờ từng chốt.
- **US-W10-AC3:** Chặn hủy khi đã qua ngày/tiếp đón/khám; không hiển thị phiếu QR như còn hiệu lực.

## US-W11 — Sử dụng phiếu QR

Là **Người bệnh**, tôi muốn xuất trình đúng lượt tại quầy.

Yêu cầu: FR-W05 · Quy tắc: BR-W09 · Phối hợp: TV1.

- **US-W11-AC1:** Chỉ lịch confirmed tạo phiếu từ mã yêu cầu; QR không chứa nội dung sức khỏe.
- **US-W11-AC2:** Tải được ảnh QR của đúng yêu cầu và xem ngày/giờ đã xác nhận.
- **US-W11-AC3:** Khi sai mã, chưa confirmed hoặc đã hủy, không tạo phiếu hợp lệ thay thế.

## US-W12 — Tiếp đón và gọi khám

Là **Lễ tân**, tôi muốn đưa người bệnh vào đúng hàng chờ.

Yêu cầu: FR-W05 · Quy tắc: BR-W10 · Phối hợp: TV2 + TV3.

- **US-W12-AC1:** Chỉ tiếp đón confirmed đúng ngày; server kiểm tra mã và cấp số thay vì tin số client.
- **US-W12-AC2:** Một yêu cầu không được tiếp đón hai lần, kể cả thao tác lặp hoặc hai bên ghi.
- **US-W12-AC3:** Gọi khám chuyển đúng waiting → examining; hiển thị trạng thái hiện hành và lỗi khi không được phép.

## US-W13 — Xem lịch và người bệnh được phân công

Là **Bác sĩ**, tôi muốn mở đúng lượt khám.

Yêu cầu: FR-W06 · Quy tắc: BR-W01/02 · Phối hợp: TV2 + TV3.

- **US-W13-AC1:** Danh sách/ngày/bác sĩ chỉ chứa lịch tài khoản được phân công.
- **US-W13-AC2:** Chi tiết gắn requestId; người trùng tên không bị gộp nhầm.
- **US-W13-AC3:** Bác sĩ không phân công không đọc/ghi được lượt khác qua UI hoặc truy cập trực tiếp RPC/API.

## US-W14 — Lưu phiếu khám và đơn thuốc

Là **Bác sĩ**, tôi muốn bàn giao kết quả cho đúng người.

Yêu cầu: FR-W07 · Quy tắc: BR-W11 · Phối hợp: TV2 + TV3.

- **US-W14-AC1:** Lưu chỉ khi đúng phân công/quyền và đã bắt đầu khám; trường bắt buộc hợp lệ.
- **US-W14-AC2:** Dữ liệu chủ/người khám lấy từ yêu cầu, không cho đổi liên kết phiếu đã lưu sang lượt khác.
- **US-W14-AC3:** Lưu phiếu và hoàn tất hàng chờ nhất quán; người bệnh đọc của mình nhưng không sửa nội dung chuyên môn.

## US-W15 — Tải và đọc tệp kết quả

Là **Bác sĩ và người bệnh**, tôi muốn bàn giao tài liệu theo quyền.

Yêu cầu: FR-W07 · Quy tắc: BR-W12 · Phối hợp: TV1 + TV2 + TV3.

- **US-W15-AC1:** Upload đúng quyền, định dạng và giới hạn kích thước; lỗi lưu không để UI báo có kết quả thành công.
- **US-W15-AC2:** Tệp ở bucket private, mở bằng quyền/URL có hạn; người không liên quan và lễ tân không đọc tệp lâm sàng.
- **US-W15-AC3:** Kết quả gắn đúng requestId; không có tệp thì hiển thị đúng trạng thái, không tạo URL giả.

## US-W16 — Quản lý hồ sơ gia đình

Là **Người bệnh**, tôi muốn lưu người thân và đặt hộ đúng hồ sơ.

Yêu cầu: FR-W08 · Quy tắc: BR-W02/14 · Phối hợp: TV1 + TV3.

- **US-W16-AC1:** Thêm/sửa/xóa trong quyền chủ tài khoản; kiểm tra trường cần thiết và xác nhận trước xóa.
- **US-W16-AC2:** Đặt hộ điền đúng thành viên, giữ liên hệ riêng và liên kết bằng ID.
- **US-W16-AC3:** Chi tiết chỉ liên kết phiếu theo patientProfileId; người trùng tên không bị gộp.

## US-W17 — Quản lý tủ thuốc

Là **Người bệnh**, tôi muốn ghi thông tin từ đơn đã được kê.

Yêu cầu: FR-W09 · Quy tắc: BR-W14 · Phối hợp: TV1.

- **US-W17-AC1:** Thêm/sửa/xóa thông tin thuốc thuộc tài khoản; trường số lượng/giờ/hạn cần hợp lệ.
- **US-W17-AC2:** Reload giữ dữ liệu; quyền tài khoản khác không đọc hoặc sửa được.
- **US-W17-AC3:** Nội dung ghi rõ theo đơn; hệ thống không tự tạo đơn hoặc chỉ định điều trị.

## US-W18 — Ghi nhật ký dùng thuốc

Là **Người bệnh**, tôi muốn theo dõi thực tế sử dụng.

Yêu cầu: FR-W09 · Quy tắc: BR-W14/07 · Phối hợp: TV1 + TV3.

- **US-W18-AC1:** Ghi/bỏ ghi nhận gắn đúng thuốc và ngày; không nhân đôi một thuốc/ngày.
- **US-W18-AC2:** Reload/tài khoản khác giữ đúng phạm vi dữ liệu; xung đột không ghi đè âm thầm.
- **US-W18-AC3:** Số đếm từ các bản ghi thực có, không biểu diễn như thước đo tuân thủ/hiệu quả lâm sàng đã xác thực.

## US-W19 — Trao đổi riêng hai chiều

Là **Người bệnh và bác sĩ**, tôi muốn hỏi lại nội dung lịch/hướng dẫn.

Yêu cầu: FR-W10 · Quy tắc: BR-W13 · Phối hợp: TV1 + TV2 + TV3.

- **US-W19-AC1:** Chỉ hai bên đọc hội thoại; server xác định người gửi và người nhận hợp lệ.
- **US-W19-AC2:** Tin đầu tiên từ người được phép xuất hiện cho người nhận; không mất hội thoại chỉ vì chưa có lịch.
- **US-W19-AC3:** Gửi thành công lưu đúng một tin, không tự sinh phản hồi; cập nhật cloud được kiểm chứng riêng với hai tài khoản.

## US-W20 — Đọc thông báo trong ứng dụng

Là **Người dùng**, tôi muốn theo dõi thay đổi được phép xem.

Yêu cầu: FR-W10 · Quy tắc: BR-W17/18 · Phối hợp: TV1.

- **US-W20-AC1:** Thông báo dựa vào sự kiện yêu cầu trong quyền; mở đúng khu vực/tác vụ theo vai trò.
- **US-W20-AC2:** Đánh dấu đã đọc lưu đúng tùy chọn tài khoản.
- **US-W20-AC3:** Không coi trạng thái trong app là bằng chứng email/push đã gửi.

## US-W21 — Quản lý hồ sơ và tùy chọn cá nhân

Là **Người dùng**, tôi muốn giữ liên hệ và cấu hình đúng.

Yêu cầu: FR-W01/14 · Quy tắc: BR-W01/15/18 · Phối hợp: TV1.

- **US-W21-AC1:** Sửa thông tin cho tài khoản hiện hành và lưu lại được; không tự sửa role bằng form/metadata.
- **US-W21-AC2:** Tùy chọn và thông tin không lẫn sau đăng xuất/đổi tài khoản.
- **US-W21-AC3:** Thiếu cấu hình hoặc lưu lỗi hiển thị rõ; không tạo quyền thật bằng công cụ xem vai trò cục bộ.

## US-W22 — Quản lý danh mục

Là **Quản trị**, tôi muốn giữ thông tin chung nhất quán.

Yêu cầu: FR-W11 · Quy tắc: BR-W03/15 · Phối hợp: TV2 + TV3.

- **US-W22-AC1:** Thêm/sửa/tạm dừng bác sĩ/cơ sở/dịch vụ theo quyền và validation cần thiết.
- **US-W22-AC2:** Ngày làm việc/giờ chặn được áp dụng vào nhận lịch; liên kết doctor dùng tài khoản doctor hợp lệ.
- **US-W22-AC3:** Thay đổi có revision; người sửa từ bản cũ bị chặn; tạm dừng giữ liên kết lịch sử.

## US-W23 — Quản lý tài khoản và vai trò

Là **Quản trị**, tôi muốn cấp và thu quyền có kiểm soát.

Yêu cầu: FR-W11 · Quy tắc: BR-W01/15 · Phối hợp: TV2 + TV3.

- **US-W23-AC1:** Tài khoản mới mặc định patient; chỉ quản trị cấp quyền qua RPC tin cậy.
- **US-W23-AC2:** Không hạ quyền admin cuối cùng; quyền cũ/stale phải được xem lại.
- **US-W23-AC3:** Người thường không xem danh sách quản trị hoặc tự cấp quyền qua gọi trực tiếp.

## US-W24 — Gửi và duyệt đánh giá

Là **Người bệnh và quản trị**, tôi muốn công bố chia sẻ có kiểm soát.

Yêu cầu: FR-W11 · Quy tắc: BR-W16 · Phối hợp: TV1 + TV2 + TV3.

- **US-W24-AC1:** Người bệnh gửi khi có lượt khám phù hợp; không tự đặt approved.
- **US-W24-AC2:** Quản trị duyệt/ẩn; thay đổi hiển thị theo quyền và trạng thái công bố.
- **US-W24-AC3:** Không dùng đánh giá mẫu hoặc nội bộ như lời chứng thực của khách hàng thật.

## US-W25 — Xem báo cáo vận hành

Là **Quản trị**, tôi muốn theo dõi dữ liệu hệ thống thực có.

Yêu cầu: FR-W12 · Quy tắc: BR-W16 · Phối hợp: TV2.

- **US-W25-AC1:** Số đếm/biểu đồ lấy từ tập dữ liệu trong quyền và định nghĩa trạng thái đã ghi.
- **US-W25-AC2:** Dữ liệu trống hiển thị đúng, không thêm số liệu minh họa như hoạt động thật.
- **US-W25-AC3:** Phí tham khảo không được cộng thành doanh thu khi chưa có giao dịch được xác thực.

## US-W26 — Dùng chung, quyền và xung đột

Là **Các vai trò được phép**, tôi muốn làm việc trên một nguồn dữ liệu.

Yêu cầu: FR-W13 · Quy tắc: BR-W01/05/07/18 · Phối hợp: TV3 + TV1 + TV2.

- **US-W26-AC1:** Hai tài khoản nhận thay đổi được phép qua hosted Realtime và đọc lại theo RLS; không chỉ thử đổi vai trò local.
- **US-W26-AC2:** Transaction/unique index/revision/idempotency chặn nhân đôi hoặc ghi đè; dữ liệu chưa rõ kết quả cần đọc lại.
- **US-W26-AC3:** Đổi user/reconnect không lộ dữ liệu cũ; cloud lỗi không tự thay bằng fixture.

## US-W27 — Sử dụng các trạng thái và kích thước

Là **Người dùng**, tôi muốn hoàn thành tác vụ khi điều kiện thay đổi.

Yêu cầu: FR-W14 · Quy tắc: BR-W18 · Phối hợp: TV2 + TV1.

- **US-W27-AC1:** Màn chính không tràn ngang toàn trang ở 375/768/1440, action quan trọng vẫn dùng được.
- **US-W27-AC2:** Có loading/empty/no-result/error/permission/conflict và hướng xử lý; không báo thành công giả.
- **US-W27-AC3:** Form có label/focus, modal đóng/mở bằng bàn phím phù hợp; ghi rõ phần accessibility chưa kiểm tra đầy đủ.

## US-W28 — Xem chi phí và hướng dẫn hỗ trợ

Là **Người bệnh**, tôi muốn hiểu cách thanh toán và giới hạn hỗ trợ.

Yêu cầu: FR-W14 · Quy tắc: BR-W17 · Phối hợp: TV1.

- **US-W28-AC1:** Lưu thanh toán tại cơ sở ở unpaid cho đúng yêu cầu; không tự đặt PAID.
- **US-W28-AC2:** Hướng dẫn/FAQ dẫn đúng màn, ghi rõ chưa có AI y tế hoặc dịch vụ thanh toán online.
- **US-W28-AC3:** Khi dịch vụ ngoài chưa cấu hình, không giả gửi email, gọi AI, quét camera hoặc thu tiền thành công.

[Business Rules](BUSINESS-RULES.md) · [Test Data](TEST-DATA.md) · [Phân công](../team/VIBE-CODING-WEB-SUPABASE.md).
