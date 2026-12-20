# Thành viên 2 — Frontend chuyên môn, quản trị và UI chung

## Phạm vi phụ trách

Khu vực lễ tân, bác sĩ, quản trị; route guard, component và thiết kế chung. Phối hợp TV1 ở detail/chat và TV3 ở quyền/hợp đồng dữ liệu.

**Mã nền:** src/portal/StaffPages.tsx, AdminUsers.tsx, ui.tsx; src/components/Shell.tsx, RequestDetail.tsx, ui.tsx; src/pages/Reception.tsx; src/portal*.css và styles.css.

**Nhánh gợi ý:** `feat/clinical-web`. Có thể tách nhánh theo luồng; thống nhất owner trước khi cùng sửa file.

Các task dưới đây là công việc cần thành viên nhận, hiểu, hoàn thiện và bàn giao từ bản nền đang có. Chưa gán tên, estimate hoặc coi mã do agent tạo là đóng góp đã thực hiện của thành viên. Tự kiểm tra phần mình trước khi chuyển QA.

<a id="fe2-01"></a>
## FE2-01 — Rà quy trình lễ tân, bác sĩ và quản trị

- **Liên quan:** N03–N06; A04/A07/A08; J04–J10.
- **File/phần việc:** Research personas/Journey, Business Rules.
- **Cần làm:** Đối chiếu vai trò P02–P04 và một lượt bàn giao; ghi câu hỏi về quyền, trạng thái và dữ liệu thực cần. Chuẩn bị câu hỏi nghiên cứu, không tự điền kết quả thay người dùng.
- **Đầu ra:** Feedback journey/rules và điểm chưa có căn cứ.
- **Phụ thuộc/phối hợp:** FE1-01/BE-01.
- **Đạt khi:** Lễ tân khác bác sĩ; quy trình cần xác minh không được ghi như chính sách cơ sở đã chấp thuận.

<a id="fe2-02"></a>
## FE2-02 — Design System, component và điều hướng chung

- **Liên quan:** US-W27.
- **File/phần việc:** Shell.tsx, ui.tsx, portal*.css, App.tsx.
- **Cần làm:** Rà tokens, label/badge/button/form/modal; menu theo role và states chung. Thử mobile, focus/bàn phím và route không tồn tại/không có quyền; phối hợp TV1 trước khi đổi style ảnh hưởng patient.
- **Đầu ra:** PR UI chung và checklist design.
- **Phụ thuộc/phối hợp:** Có thể bắt đầu local; BE-04 cung cấp role thật.
- **Đạt khi:** Không có bộ trạng thái riêng mâu thuẫn; guard UI không được coi là quyền server; action chính dùng được trên màn nhỏ.

<a id="fe2-03"></a>
## FE2-03 — Danh sách và chi tiết yêu cầu lễ tân

- **Liên quan:** US-W07/09.
- **File/phần việc:** Reception.tsx, RequestDetail.tsx.
- **Cần làm:** Thực hiện tìm/lọc/count theo BR-W19, list/table mobile và đúng requestId. Hiển thị người liên hệ/người khám, trạng thái và lịch sử; đủ trống/không khớp/không tìm thấy.
- **Đầu ra:** PR desk tiếp nhận và ca số đếm.
- **Phụ thuộc/phối hợp:** BE-05/07; FE1-05/06 tạo/phản hồi yêu cầu.
- **Đạt khi:** Count sau keyword trước status; cancelled không ép cộng vào ba nhóm; không mở nhầm hồ sơ.

<a id="fe2-04"></a>
## FE2-04 — Chốt lịch và vòng đề nghị

- **Liên quan:** US-W08/09/10.
- **File/phần việc:** RequestDetail.tsx; domain cùng TV3.
- **Cần làm:** Nối confirm/propose với revision, khóa thao tác đang lưu và xử lý thất bại. Thử accepted hết chỗ, đề nghị vòng mới, từ chối và hủy hợp lệ; hiển thị giờ gốc/giờ chốt rõ.
- **Đầu ra:** PR xử lý trạng thái và ca conflict.
- **Phụ thuộc/phối hợp:** BE-05/11; FE1-06.
- **Đạt khi:** Không chốt giờ tùy ý hoặc ghi đè vòng chờ; stale cần xem lại; không hiện thành công khi lưu chưa được xác nhận.

<a id="fe2-05"></a>
## FE2-05 — Lịch làm việc và người bệnh theo phân công

- **Liên quan:** US-W13.
- **File/phần việc:** StaffPages.tsx — WorkCalendar/Patients/PatientDetail.
- **Cần làm:** Hoàn thiện chọn ngày/bác sĩ và danh sách theo quyền. Chi tiết giữ requestId, không gộp người trùng tên; rà cảnh báo khi doctor chưa liên kết tài khoản.
- **Đầu ra:** PR calendar/patient views.
- **Phụ thuộc/phối hợp:** BE-04/07; FE2-09 quản lý doctor.
- **Đạt khi:** Doctor không phân công không đọc qua URL; lễ tân chỉ dữ liệu cần cho lịch/tiếp đón, không ghi chú lâm sàng.

<a id="fe2-06"></a>
## FE2-06 — Quầy QR và hàng chờ

- **Liên quan:** US-W12.
- **File/phần việc:** StaffPages.tsx — ReceptionQueue.
- **Cần làm:** Nhận mã/máy quét bàn phím, kiểm tra đúng ngày/confirmed; gọi RPC cấp số và hiển thị queue. Thử trùng lượt, sai ngày, hủy và gọi khám.
- **Đầu ra:** PR quầy/hàng chờ; hướng dẫn thiết bị được hỗ trợ.
- **Phụ thuộc/phối hợp:** FE1-06 có phiếu; BE-06/11.
- **Đạt khi:** Số do server cấp; một check-in/yêu cầu; không quảng bá camera browser khi chưa tích hợp.

<a id="fe2-07"></a>
## FE2-07 — Phiếu khám và đơn thuốc

- **Liên quan:** US-W13/14.
- **File/phần việc:** StaffPages.tsx — ClinicalRecords.
- **Cần làm:** Hoàn thiện chọn đúng lượt được phân công, form lý do/nhận định/hướng dẫn/đơn thuốc. Chặn trước tiếp đón/gọi khám; giữ input khi lỗi; cập nhật có revision và liên kết bất biến.
- **Đầu ra:** PR EMR/đơn thuốc; ca trước/sau gọi khám.
- **Phụ thuộc/phối hợp:** FE2-06; BE-06/07/11; FE1-08 đọc kết quả.
- **Đạt khi:** Server xác định owner; không đổi requestId phiếu; lưu phiếu và hoàn tất queue nhất quán.

<a id="fe2-08"></a>
## FE2-08 — Tệp xét nghiệm và kết quả

- **Liên quan:** US-W15.
- **File/phần việc:** ClinicalRecords upload; phối hợp Labs của TV1.
- **Cần làm:** Rà file type/size, tiến trình/lỗi upload và lưu metadata; dọn tệp chưa gắn khi thất bại. Kiểm tra signed URL và các vai trò không được đọc.
- **Đầu ra:** PR upload/result và ca lỗi.
- **Phụ thuộc/phối hợp:** BE-08; FE1-08.
- **Đạt khi:** PDF/PNG/JPG theo giới hạn, private bucket; không đưa tệp cloud vào JSON hoặc URL public lâu dài.

<a id="fe2-09"></a>
## FE2-09 — Quản lý bác sĩ, cơ sở và dịch vụ

- **Liên quan:** US-W22.
- **File/phần việc:** StaffPages.tsx — ManageCatalog.
- **Cần làm:** Thêm/sửa/tạm dừng; validation phí/duration/mã cơ sở; doctor UID, ngày làm/giờ chặn. Thử hai người cùng sửa và kiểm tra ảnh hưởng phía patient.
- **Đầu ra:** PR admin catalog và ma trận dữ liệu.
- **Phụ thuộc/phối hợp:** BE-02/04/11; FE1-04/05.
- **Đạt khi:** Bản cũ conflict; doctor UUID đúng role; lịch bị chặn áp dụng khi gửi/chốt; tạm dừng giữ lịch sử.

<a id="fe2-10"></a>
## FE2-10 — Tài khoản, quyền và duyệt đánh giá

- **Liên quan:** US-W23/24.
- **File/phần việc:** AdminUsers.tsx, ReviewModeration.
- **Cần làm:** Nối danh sách/cấp vai trò với RPC; làm rõ trạng thái chưa có Supabase. Duyệt/ẩn đánh giá; thử user thường, metadata tự cấp quyền, admin cuối và stale.
- **Đầu ra:** PR role/review UI, ca từ chối.
- **Phụ thuộc/phối hợp:** BE-04/07; FE1-03/04 cho tài khoản và màn đánh giá.
- **Đạt khi:** Quyền server quyết định; không tự nâng role hoặc duyệt từ patient; không hạ admin cuối.

<a id="fe2-11"></a>
## FE2-11 — Dashboard và báo cáo

- **Liên quan:** US-W25.
- **File/phần việc:** WorkOverview/Analytics.
- **Cần làm:** Rà số đếm từ dữ liệu hiện hành theo role, trạng thái trống và thay đổi realtime. Trình bày định nghĩa và tránh số liệu minh họa giả thành dữ liệu vận hành.
- **Đầu ra:** PR dashboard/report, ca rỗng/biên.
- **Phụ thuộc/phối hợp:** BE-07/10; dữ liệu từ các luồng lõi.
- **Đạt khi:** Không cộng phí tham khảo thành doanh thu; không dùng số test làm số người dùng.

<a id="fe2-12"></a>
## FE2-12 — Tích hợp chuyên môn và bàn giao

- **Liên quan:** US-W19/26/27.
- **File/phần việc:** Các màn chuyên môn, chat context, docs/test.
- **Cần làm:** Chạy xuyên patient → lễ tân → doctor → patient; thử quyền, conflict, tệp và tin đầu tiên. Cập nhật gallery/hướng dẫn, self-test và PR có actual; phối hợp QA sửa lỗi.
- **Đầu ra:** Bộ PR, checklist chuyên môn/quản trị và kịch bản trình bày.
- **Phụ thuộc/phối hợp:** FE1-10/11; BE-10/11/12/14.
- **Đạt khi:** Mỗi vai trò đúng dữ liệu; kết quả cloud được kiểm tra riêng; không tự ghi mọi AC Done.

## Mẫu bàn giao một task

Task/Story/AC → file và thay đổi → cách chạy/tài khoản QA → expected/actual → lệnh kiểm tra → ảnh/log đã loại bí mật → giới hạn/chưa chạy → PR để review.

Báo chặn khi thiếu contract, quyền môi trường hoặc dữ liệu cần thiết. Không tự đổi enum/RPC/schema dùng chung; gửi thay đổi cùng phần ảnh hưởng cho các thành viên liên quan.

[Phân công chung](../VIBE-CODING-WEB-SUPABASE.md) · [Product Backlog](../../product-requirements/PRODUCT-BACKLOG.md).

## Sửa lỗi đã tái hiện trên app — TV2

Owner: **il2dottore**. RUN-06 đã được QA/agent sửa trong PR #19 và kiểm chứng phục hồi/retry/mất phản hồi trên hosted; phần việc hiện là review/retest, không tạo bản sửa trùng. Luồng QR/check-in → gọi khám → lưu phiếu → patient đọc đã pass trên hosted trong lượt audit. Không giao sửa lại luồng đó khi chưa có lỗi; việc cần sửa cụ thể là RUN-06.

### FE2-F01 — RUN-06: lỗi dọn tệp bị bỏ qua (P2)

- Bước tái hiện: đăng nhập doctor; mở lượt đã được phân công; Thêm kết quả xét nghiệm; chọn tệp QA; upload thành công. Sau đó chủ động ngắt request lưu lab và request DELETE dọn tệp trong browser test.
- Actual: UI chỉ báo mất kết nối/chưa lưu; không báo dọn tệp cũng thất bại. Tệp còn tồn tại trong Storage dù không có entry lab. Trong audit, đã kiểm tra đọc được tệp mồ côi rồi dọn bằng doctor API.
- Đây là ca lỗi mạng được giả lập có chủ đích, không phải kết luận Storage luôn lỗi.
- File: staffApi.ts removeLabFile đang không kiểm tra result.error; Clinical.tsx saveLab còn bỏ qua lỗi cleanup bằng catch. Giữ file path trong state cho tới khi biết kết quả, phân biệt lỗi lưu với lỗi dọn và cung cấp cách thử lại/đối soát phù hợp.
- Không tạo một cảnh báo chung che cả hai lỗi; không báo xóa thành công trước khi Storage xác nhận. Không log secret, token hay signed URL vào ảnh/issue.
- Regression: upload lỗi trước khi có path; upload thành công/lưu lab lỗi/dọn thành công; upload thành công/lưu lỗi/dọn lỗi; retry hoặc đóng/mở lại không tạo lab/attachment trùng. Phân biệt lỗi xác định với mất kết nối chưa rõ server đã commit trước khi quyết định xóa tệp.
- Đầu ra: PR nhỏ gồm adapter/UI và ca fault injection; bảng expected/actual, bằng chứng Storage và dọn đúng tệp QA sau test.
- Đạt khi: lỗi Storage SDK trả trong result.error được xử lý; cleanup failure không bị nuốt; người dùng có trạng thái/đường khôi phục; ca thành công không bị ảnh hưởng.

Sau khi sửa: phối hợp QA chạy lại đúng ca RUN-06 và luồng lưu/mở tệp thành công. Không đổi bucket thành public hoặc sửa policy quyền rộng để làm test qua. Chỉ sửa UI chung khác khi có bước tái hiện riêng, không thêm tính năng mới theo suy đoán.
