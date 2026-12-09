# Thành viên 1 — Frontend người bệnh

## Phạm vi phụ trách

Giao diện và trải nghiệm phía người bệnh: Auth, danh mục, đặt/theo dõi lịch, người thân, hồ sơ đọc, thuốc, trao đổi và hồ sơ cá nhân.

**Mã nền:** src/portal/Home.tsx, CatalogPages.tsx, AppointmentPages.tsx, HealthPages.tsx, CommunicationPages.tsx, AuthPages.tsx, AccountPages.tsx; src/pages/Booking.tsx, Lookup.tsx.

**Nhánh gợi ý:** `feat/patient-web`. Có thể tách nhánh theo luồng; thống nhất owner trước khi cùng sửa file.

Các task dưới đây là công việc cần thành viên nhận, hiểu, hoàn thiện và bàn giao từ bản nền đang có. Chưa gán tên, estimate hoặc coi mã do agent tạo là đóng góp đã thực hiện của thành viên. Tự kiểm tra phần mình trước khi chuyển QA.

<a id="fe1-01"></a>
## FE1-01 — Rà nghiên cứu phía người bệnh

- **Liên quan:** N01/N02/N07; A01/A02/A03; J01–J03/J09.
- **File/phần việc:** docs/research-discovery/findings/ và interview-guide.md.
- **Cần làm:** Đọc nguồn và nêu điều có căn cứ/giả thuyết; đối chiếu việc tự đặt/đặt hộ/tìm kết quả. Nếu tiếp cận được người thật thì phỏng vấn theo guide, không tự tạo câu trả lời.
- **Đầu ra:** Ghi nhận giả thuyết/feedback; đề xuất sửa Vision, P01 và Journey có lý do.
- **Phụ thuộc/phối hợp:** Đầu vào: bộ Research; phối hợp FE2-01/BE-01.
- **Đạt khi:** Mỗi nhận định có loại nguồn và giới hạn; phần chưa nghiên cứu vẫn ghi chưa kiểm chứng.

<a id="fe1-02"></a>
## FE1-02 — Review thiết kế các màn người bệnh

- **Liên quan:** US-W02–06/16–21/27/28.
- **File/phần việc:** DESIGN.md, screen map, các component patient.
- **Cần làm:** Đi thử từng route và trạng thái; lập danh sách chênh lệch với Design System. Chia thay đổi thành PR theo luồng, phối hợp TV2 khi sửa tokens/styles chung.
- **Đầu ra:** Checklist màn/state và PR giao diện có ảnh.
- **Phụ thuộc/phối hợp:** Phụ thuộc FE2-02 ở UI chung; có thể dùng local.
- **Đạt khi:** Đủ desktop/mobile, empty/error/loading và đường quay lại; không chỉ review ảnh happy path.

<a id="fe1-03"></a>
## FE1-03 — Hoàn thiện Auth và tài khoản

- **Liên quan:** US-W01/21.
- **File/phần việc:** AuthPages.tsx, AccountPages.tsx.
- **Cần làm:** Nối form đăng ký/login/reset với Auth đã có; xử lý email/redirect theo môi trường. Lưu profile/preferences, kiểm tra đổi người đăng nhập và điều hướng đúng vai trò.
- **Đầu ra:** PR Auth/account; kịch bản email và lỗi.
- **Phụ thuộc/phối hợp:** BE-03/04 cấp môi trường và tài khoản; provider do TV3 phụ trách.
- **Đạt khi:** Thiếu cấu hình/lỗi không báo thành công giả; không tự cấp role; chưa nhận email thật thì ghi chưa kiểm chứng.

<a id="fe1-04"></a>
## FE1-04 — Danh mục, chi tiết và bác sĩ đã lưu

- **Liên quan:** US-W02/03/22.
- **File/phần việc:** CatalogPages.tsx, Home.tsx.
- **Cần làm:** Rà tìm/lọc và query khi điều hướng; đúng bác sĩ/cơ sở/dịch vụ và phí tham khảo. Lưu/bỏ lưu theo tài khoản; kiểm tra danh mục TV2 thay đổi có hiển thị lại theo quyền.
- **Đầu ra:** PR danh mục patient và ca không có kết quả.
- **Phụ thuộc/phối hợp:** BE-02/06/10; phối hợp FE2-09.
- **Đạt khi:** Không mở mã lạ bằng mục khác; bác sĩ tạm dừng không nhận lịch mới; favorite không lẫn tài khoản.

<a id="fe1-05"></a>
## FE1-05 — Đặt lịch và định danh người khám

- **Liên quan:** US-W04/05/16.
- **File/phần việc:** Booking.tsx, types/domain cùng TV3.
- **Cần làm:** Hoàn thiện ngày/slot theo lịch; giữ form, xóa slot cũ đúng lúc. Chọn hồ sơ/người thân bằng ID, tách liên hệ; gửi async với khóa lượt và xử lý retry.
- **Đầu ra:** PR booking; dữ liệu tự đặt/đặt hộ/trùng tên.
- **Phụ thuộc/phối hợp:** BE-05/06; FE2-09 cấu hình lịch; thống nhất contract trước khi đổi field.
- **Đạt khi:** Một lượt có một mã; gửi chưa giữ chỗ; server chặn hồ sơ người khác và slot không hợp lệ.

<a id="fe1-06"></a>
## FE1-06 — Theo dõi, phản hồi, hủy, QR và chi phí

- **Liên quan:** US-W06/09/10/11/28.
- **File/phần việc:** AppointmentPages.tsx, Lookup.tsx; RequestDetail phối hợp TV2.
- **Cần làm:** Hoàn thiện list/detail trạng thái và lịch sử; đồng ý/từ chối đúng vòng. Thử hủy hợp lệ/bị khóa, QR confirmed và tải PNG; lưu phương thức tại cơ sở unpaid.
- **Đầu ra:** PR luồng lịch patient và ca lỗi.
- **Phụ thuộc/phối hợp:** FE2-03/04/06; BE-05/11.
- **Đạt khi:** Accepted không tự confirmed; hủy giữ lịch sử; mã lạ/QR bị hủy không thành phiếu hợp lệ; không báo đã thu tiền.

<a id="fe1-07"></a>
## FE1-07 — Hồ sơ gia đình CRUD

- **Liên quan:** US-W16.
- **File/phần việc:** HealthPages.tsx — Family/FamilyDetail.
- **Cần làm:** Hoàn thiện thêm/sửa/xóa, validation, xác nhận xóa và đặt hộ. Kiểm tra hai thành viên trùng tên nhưng ID khác; hồ sơ đọc chỉ theo đúng liên kết.
- **Đầu ra:** PR gia đình; ca trùng tên/quyền/xóa.
- **Phụ thuộc/phối hợp:** BE-06/07; phối hợp FE1-05/08.
- **Đạt khi:** Reload giữ đúng dữ liệu; không gộp bằng tên; không dùng profile của tài khoản khác.

<a id="fe1-08"></a>
## FE1-08 — Đọc phiếu khám, đơn thuốc và kết quả

- **Liên quan:** US-W14/15.
- **File/phần việc:** HealthPages.tsx — Records/RecordDetail/Prescription/Labs.
- **Cần làm:** Hiển thị phiếu TV2 lưu, đơn thuốc và tệp theo quyền. Xử lý chưa có tệp/không có quyền/URL hết hạn/lỗi mở; xuất thông tin đúng định dạng đang hỗ trợ.
- **Đầu ra:** PR các màn đọc và ca quyền.
- **Phụ thuộc/phối hợp:** FE2-07/08; BE-07/08.
- **Đạt khi:** Đúng người/lượt, không sửa nội dung chuyên môn từ patient; file riêng tư và lỗi có hướng xử lý.

<a id="fe1-09"></a>
## FE1-09 — Tủ thuốc và nhật ký

- **Liên quan:** US-W17/18.
- **File/phần việc:** HealthPages.tsx — Medicines/MedicationLog.
- **Cần làm:** Rà CRUD, giờ/stock/hạn dùng và thông tin theo đơn. Ghi/bỏ ghi nhận theo thuốc/ngày; thử reload, thao tác lặp và tài khoản khác.
- **Đầu ra:** PR thuốc/nhật ký; dữ liệu giả có ghi rõ.
- **Phụ thuộc/phối hợp:** BE-06/07.
- **Đạt khi:** Không nhân đôi thuốc/ngày hoặc lẫn dữ liệu; không tự kê đơn hay suy ra hiệu quả điều trị.

<a id="fe1-10"></a>
## FE1-10 — Chat và thông báo phía người bệnh

- **Liên quan:** US-W19/20.
- **File/phần việc:** CommunicationPages.tsx; phối hợp doctor context TV2.
- **Cần làm:** Thử chọn hội thoại/gửi/đọc và lỗi, tin đầu tiên/chưa có lịch. Gắn thông báo đúng route/role, đánh dấu đã đọc; không sinh trả lời tự động.
- **Đầu ra:** PR chat/notification; transcript QA giả.
- **Phụ thuộc/phối hợp:** BE-09/10; FE2-12 thử đầu bác sĩ.
- **Đạt khi:** Hai tài khoản thực nhận đúng tin; người thứ ba không đọc; local chưa được mô tả như cloud.

<a id="fe1-11"></a>
## FE1-11 — Tích hợp và chất lượng frontend patient

- **Liên quan:** US-W26/27.
- **File/phần việc:** Các màn phụ trách; PortalProvider phối hợp TV3.
- **Cần làm:** Thay kiểm tra local bằng lượt cloud; giữ input khi lỗi và xử lý stale/reconnect. Rà 375/768/1440, label/focus và phản hồi lỗi với UI chung của TV2.
- **Đầu ra:** PR tích hợp, ca ảnh hưởng và tự kiểm tra.
- **Phụ thuộc/phối hợp:** BE-10/11; FE2-02.
- **Đạt khi:** Không gọi localStorage riêng từ màn khi đang dùng cloud; không che lỗi hoặc fallback sang dữ liệu mẫu.

<a id="fe1-12"></a>
## FE1-12 — Hướng dẫn và bàn giao người bệnh

- **Liên quan:** US-W27/28; AC của các task trên.
- **File/phần việc:** Help/Payment, docs, test liên quan.
- **Cần làm:** Rà FAQ/giới hạn AI-thanh toán; cập nhật ảnh/cách chạy và các AC đã thử. Tạo PR gắn task/story, ghi lệnh và actual, sửa feedback trước khi bàn giao QA.
- **Đầu ra:** Bộ PR, checklist patient, ảnh và hướng dẫn trình bày.
- **Phụ thuộc/phối hợp:** Tất cả task patient; phối hợp TV2/TV3.
- **Đạt khi:** Bằng chứng không chứa dữ liệu thật/bí mật; ghi rõ chưa chạy cloud/UAT nếu còn thiếu; đóng góp có PR cụ thể.

## Mẫu bàn giao một task

Task/Story/AC → file và thay đổi → cách chạy/tài khoản QA → expected/actual → lệnh kiểm tra → ảnh/log đã loại bí mật → giới hạn/chưa chạy → PR để review.

Báo chặn khi thiếu contract, quyền môi trường hoặc dữ liệu cần thiết. Không tự đổi enum/RPC/schema dùng chung; gửi thay đổi cùng phần ảnh hưởng cho các thành viên liên quan.

[Phân công chung](VIBE-CODING-WEB-SUPABASE.md) · [Product Backlog](../product-requirements/PRODUCT-BACKLOG.md).

## Đợt sửa lỗi và bàn giao tiếp theo — TV1

Owner: **thuan09523**. Các mục dưới đây hoàn thiện task FE1 đang có; không tính là tính năng mới hoặc tự cộng vào số task đã hoàn tất. Mã trên main đã qua smoke test hosted, nhưng mã trong 10 PR Draft chưa được kiểm chứng bởi kết quả đó.

### FE1-F01 — Đưa các PR patient về trạng thái có thể review (P1)

- Bắt đầu: cập nhật từng nhánh từ main mới nhất; giữ phần cập nhật tracker của các thành viên khác khi xử lý conflict. Không gộp cả 10 PR vào một PR lớn.
- Làm trước: PR #5 Auth và #6 danh mục. PR #12 tệp kết quả và #15 chat có thể làm tiếp độc lập với migration mới.
- PR #8 booking chờ BE-F01; PR #11 gia đình chờ BE-F01; PR #14 thuốc chờ BE-F02 để nghiệm thu server. Trong lúc chờ vẫn sửa UI và chạy fixture.
- PR #9 lịch/QR cần thử khóa hủy sau tiếp đón bằng tài khoản thật. PR #16 tích hợp/điều hướng làm sau các luồng liên quan. PR #4 kết luận visual QA sau khi có ảnh.
- File: các màn patient hiện có; không tự sửa RPC, PortalProvider hoặc file chung của TV2.
- Đầu ra: danh sách từng PR, main đã tích hợp, lỗi đã sửa, log build/test phù hợp và ảnh theo luồng. Chỉ chuyển Ready sau khi có kết quả thực thi.
- Đạt khi: các PR không còn conflict, không mất sửa lỗi từ main/PR #17, các ca mới của từng PR thực sự chạy; các phụ thuộc backend còn mở được ghi rõ.

### FE1-F02 — Ca lỗi bất đồng bộ của tệp và hội thoại (P2)

- Tiếp tục trong PR #12 và #15, không mở lại bản sao của cùng tính năng.
- Tệp: bấm A rồi B nhanh; response A đến muộn không ghi đè B; lỗi/hết hạn signed URL có trạng thái tải, lỗi và thử lại.
- Chat: đổi hội thoại khi đang gửi không làm mất hoặc chuyển sai nội dung; gửi lặp, lỗi mạng, tải lại và đổi tài khoản không lẫn dữ liệu.
- Dùng patient A + doctor để thử gửi/nhận; patient B phải không đọc được hội thoại không liên quan. Chỉ dùng thông điệp có nhãn QA.
- File: HealthPages.tsx, CommunicationPages.tsx và E2E của đúng luồng. Nếu cần đổi adapter/provider, gửi yêu cầu cụ thể cho TV3.
- Đầu ra: bước tái hiện, sửa lỗi nếu có, ca kiểm thử và bằng chứng hai tài khoản.
- Đạt khi: kết quả đúng người, đúng tệp và đúng hội thoại ngay cả khi response đến khác thứ tự; không giả lập câu trả lời bác sĩ.

### FE1-F03 — Hoàn tất visual/accessibility và Auth (P2)

- Kiểm tra 375/768/1440px: lịch hẹn, booking, gia đình, hồ sơ, kết quả và tin nhắn; lưu ảnh/log và các trạng thái trống/lỗi/loading.
- Thử bàn phím, focus, zoom 200%, nhãn input; ghi riêng việc screen reader chưa thực hiện nếu chưa có bằng chứng.
- Phối hợp TV3 thử đăng ký/xác nhận email/reset trên môi trường đã cấu hình. Đăng nhập QA đã pass không thay cho email thực nhận.
- TV2 giữ Shell, RequestDetail và style/token chung. Phần sửa Shell trong PR #16 phải bàn giao hoặc thống nhất với TV2 trước khi cùng sửa.
- Đầu ra: cập nhật PR #4/#5/#16 và bàn giao FE1-12; không đánh dấu toàn bộ patient Done khi còn PR Draft hoặc AC thiếu bằng chứng.

Bắt đầu ngay: FE1-F01 với PR #5/#6 và FE1-F02. Bàn giao từng PR nhỏ; bạn phụ trách QA sẽ review, sửa lỗi và quyết định merge.
