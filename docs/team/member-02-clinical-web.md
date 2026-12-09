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

[Phân công chung](VIBE-CODING-WEB-SUPABASE.md) · [Product Backlog](../product-requirements/PRODUCT-BACKLOG.md).

## Đợt sửa lỗi và bàn giao tiếp theo — TV2

Owner: **il2dottore**. FE2-02 đến FE2-12 đã có mã trong PR #2; trọng tâm hiện tại là kiểm chứng hosted và sửa lỗi được tái hiện. FE2-01 nghiên cứu người thật vẫn chưa có bằng chứng.

### FE2-F01 — Ghép luồng chuyên môn trên Supabase thật (P1)

- Dùng patient A, reception và doctor ở các phiên trình duyệt tách biệt: tạo yêu cầu → đề nghị đổi → phản hồi → lễ tân xác nhận → QR → tiếp đón → gọi khám → lưu phiếu/tệp → patient đọc.
- Tạo lịch QA đúng ngày thử nếu cần tiếp đón. Lịch mẫu được seed trước đó không tự đổi ngày; không sửa trực tiếp ngày của lịch cũ để vượt quy tắc.
- Kiểm tra doctor chưa liên kết/không được phân công, mã QR lạ/hủy/sai ngày, trùng check-in; lễ tân không thấy nội dung phiếu hoặc tệp lâm sàng.
- File: portal/staff/*, StaffPages, staffApi và các ca E2E liên quan. RPC/role/policy do TV3 xử lý; không đổi contract một phía.
- Đầu ra: bảng bước/expected/actual theo mã QA, ảnh/log đã loại bí mật, PR sửa lỗi nếu có.
- Đạt khi: toàn bộ luồng chạy bằng role thật; lỗi lưu không báo thành công, không dùng mock/local thay kết quả cloud.

### FE2-F02 — Hai phiên làm việc và thao tác lỗi (P1)

- Hai lễ tân mở cùng một yêu cầu: modal giữ revision lúc mở; nếu phiên khác thay đổi thì phải tải lại, không chốt dữ liệu cũ.
- Phối hợp BE-F04 cho hai yêu cầu cùng slot, hai admin cùng sửa catalog và sửa role đã thay đổi. Không tự coi PGlite là kiểm thử đa kết nối.
- Thử bấm lặp, mất mạng, popup bị chặn, upload/lưu lab thất bại; không để tệp mồ côi hoặc hiển thị thành công giả.
- File do TV2 giữ: RequestDetail, staffApi, portal/staff/*, AdminUsers. Provider/migration do TV3 giữ.
- Đầu ra: ca hai phiên, PR sửa nếu phát hiện lỗi và log trạng thái trước/sau.
- Đạt khi: stale/conflict/denied có thông báo phù hợp; dữ liệu lịch sử và lượt của người khác không bị ghi đè. Ca đã đúng thì bổ sung bằng chứng, không tạo sửa mã cho đủ task.

### FE2-F03 — Rà UI chung và ghép thay đổi patient (P2)

- Rà chữ/badge nhỏ, độ tương phản, focus/dialog, menu mobile và lỗi tràn ở 375/768/1440px. Thống nhất typography/token với TV1 trước khi đổi hàng loạt.
- Giữ owner Shell.tsx, RequestDetail.tsx, ui/style/token chung; chốt người sửa Shell của PR #16 với TV1 để không có hai nhánh cùng thay cùng đoạn.
- Kiểm tra vai trò thực: menu/route đúng patient/reception/doctor/admin; guard UI không thay RLS.
- Đầu ra: ảnh trước/sau, danh sách component ảnh hưởng, PR nhỏ và cập nhật member-02-handoff.md.
- Đạt khi: desktop/mobile dùng được, bàn phím/focus rõ, không làm hỏng màn patient; phần chưa kiểm tra screen reader/zoom phải ghi rõ.

Bắt đầu ngay: FE2-F01 và rà FE2-F03. FE2-F02 phối hợp TV3 khi có migration/ca cạnh tranh; không cần chờ TV1 merge toàn bộ PR mới thử luồng đang có trên main.
