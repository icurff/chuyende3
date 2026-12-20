# Healthcare Portal — Bảng nhận việc

> Trạng thái hiện hành xem [GitHub Project](https://github.com/users/nguyenthaison2408/projects/2/views/2) và [các việc đã hoàn thành](../agile/COMPLETED-WORK.md). Các bảng/đợt audit dưới đây lưu nguồn phân công và bàn giao; không tự coi toàn bộ task gốc của developer đã nghiệm thu. Bản sửa ROUND02-01..04 đã có [report sau sửa](../implementation/evidence/2026-12-09/round-02-fix-verification/index.html), PR #19 đã merge; trạng thái FE1-02..11 bên dưới đã đối chiếu lại với lượt tích hợp Draft.

Mỗi task được mô tả trong file của thành viên. Điền tên thật, PR và bằng chứng khi nhận/làm việc; không tự coi mã nền là task đã hoàn tất.

**Trạng thái:** Chưa nhận → Đã nhận → Đang làm → Chờ review → Chờ QA → Hoàn tất. Nếu bị chặn, ghi lý do và phụ thuộc.

| Task | Mảng | Chặng | Công việc | Người nhận | Trạng thái | PR / bằng chứng / chặn |
|---|---|---|---|---|---|---|
| [FE1-01](members/member-01-patient-web.md#fe1-01) | TV1 | A | Rà nghiên cứu phía người bệnh | [thuan09523](https://github.com/thuan09523) | Chờ QA | [PR #1](https://github.com/icurff/chuyende3/pull/1); [bản rà soát](../research-discovery/findings/patient-research-review-fe1-01.md). Chưa phỏng vấn người thật. |
| [FE1-02](members/member-01-patient-web.md#fe1-02) | TV1 | A | Review thiết kế các màn người bệnh | [thuan09523](https://github.com/thuan09523) | Chờ QA | PR #4 đã merge báo cáo review tĩnh; visual/zoom/contrast chưa xong, theo [#62](https://github.com/icurff/chuyende3/issues/62), thuan09523 phụ trách. |
| [FE1-03](members/member-01-patient-web.md#fe1-03) | TV1 | B | Hoàn thiện Auth và tài khoản | [thuan09523](https://github.com/thuan09523) | Chờ QA | PR #5 đã merge validation/tài khoản và bản tổng hợp; local/mock đạt. Email hosted đầy đủ còn #25; nghiệm thu #26, không tuyên bố Auth thật hoàn tất. |
| [FE1-04](members/member-01-patient-web.md#fe1-04) | TV1 | C | Danh mục, chi tiết và bác sĩ đã lưu | [thuan09523](https://github.com/thuan09523) | Chờ QA | PR #6 tích hợp qua #5: aria-pressed/favorites/search; inactive/empty state đã có ở main. QA local đạt; UAT/AC theo #24/#26. |
| [FE1-05](members/member-01-patient-web.md#fe1-05) | TV1 | C | Đặt lịch và định danh người khám | [thuan09523](https://github.com/thuan09523) | Chờ QA | PR #8 đóng superseded: identity/facility/slot đã có qua #19/#57. Không lấy fallback URL sai; regression mới/hiện có đạt. UAT/AC theo #24/#26. |
| [FE1-06](members/member-01-patient-web.md#fe1-06) | TV1 | C | Theo dõi, phản hồi, hủy, QR và chi phí | [thuan09523](https://github.com/thuan09523) | Chờ QA | PR #9 tích hợp qua #5: nhãn hủy/QR/unpaid và regression. Guard sau tiếp đón giữ nguyên; UAT/AC theo #24/#26. |
| [FE1-07](members/member-01-patient-web.md#fe1-07) | TV1 | C | Hồ sơ gia đình CRUD | [thuan09523](https://github.com/thuan09523) | Chờ QA | PR #11 đóng superseded: self/ID/date đã có trong main. Test hai hồ sơ trùng tên giữ ở #16 qua #5 và đạt; còn UAT/AC #24/#26. |
| [FE1-08](members/member-01-patient-web.md#fe1-08) | TV1 | D | Đọc phiếu khám, đơn thuốc và kết quả | [thuan09523](https://github.com/thuan09523) | Chờ QA | PR #12 đóng superseded: viewer lỗi/retry đã có qua #57 và sửa Storage. Test read-only/missing file giữ ở #16 qua #5; Storage mock 2 đạt; không thay nghiệm thu tệp hosted. |
| [FE1-09](members/member-01-patient-web.md#fe1-09) | TV1 | E | Tủ thuốc và nhật ký | [thuan09523](https://github.com/thuan09523) | Chờ QA | PR #14 tích hợp qua #5: expiry, step và khóa dose đang lưu; giữ ISO/ownership/revision/provider mới. Regression khóa xóa có lịch sử đạt; UAT/AC #24/#26. |
| [FE1-10](members/member-01-patient-web.md#fe1-10) | TV1 | E | Chat và thông báo phía người bệnh | [thuan09523](https://github.com/thuan09523) | Chờ QA | PR #15 tích hợp qua #5: feedback/khóa đọc, giữ server-time marker và guard chat; test đạt. Realtime hosted event mới/UAT chưa được suy từ local. |
| [FE1-11](members/member-01-patient-web.md#fe1-11) | TV1 | E | Tích hợp và chất lượng frontend patient | [thuan09523](https://github.com/thuan09523) | Chờ QA | PR #16 tích hợp qua #5: unread aria-label, keyboard/form/cross-tab và test hữu ích #11/#12. Bản tổng hợp đạt 99 E2E; không thay screen reader đầy đủ hoặc sign-off 84 AC. |
| [FE1-12](members/member-01-patient-web.md#fe1-12) | TV1 | E | Hướng dẫn và bàn giao người bệnh | [thuan09523](https://github.com/thuan09523) | Chờ QA | [PR #17](https://github.com/icurff/chuyende3/pull/17) đã merge; FAQ/bàn giao đã có test cục bộ. Còn QA các PR tính năng và bàn giao hosted theo FE1-F03. |
| [FE2-01](members/member-02-clinical-web.md#fe2-01) | TV2 | A | Rà quy trình lễ tân, bác sĩ và quản trị | [il2dottore](https://github.com/il2dottore) | Chưa nhận | Đã có câu hỏi nghiên cứu trong member-02-handoff.md; chưa có trả lời người dùng thật. Không tự tạo kết quả. |
| [FE2-02](members/member-02-clinical-web.md#fe2-02) | TV2 | A | Design System, component và điều hướng chung | [il2dottore](https://github.com/il2dottore) | Chờ QA | [PR #2](https://github.com/icurff/chuyende3/pull/2) đã merge, có kiểm thử cục bộ. Phạm vi còn mở xem [bàn giao TV2](handoffs/member-02-handoff.md) và runtime audit; RUN-06 theo FE2-F01; chưa nghiệm thu toàn bộ hosted. |
| [FE2-03](members/member-02-clinical-web.md#fe2-03) | TV2 | C | Danh sách và chi tiết yêu cầu lễ tân | [il2dottore](https://github.com/il2dottore) | Chờ QA | [PR #2](https://github.com/icurff/chuyende3/pull/2) đã merge, có kiểm thử cục bộ. Phạm vi còn mở xem [bàn giao TV2](handoffs/member-02-handoff.md) và runtime audit; RUN-06 theo FE2-F01; chưa nghiệm thu toàn bộ hosted. |
| [FE2-04](members/member-02-clinical-web.md#fe2-04) | TV2 | C | Chốt lịch và vòng đề nghị | [il2dottore](https://github.com/il2dottore) | Chờ QA | [PR #2](https://github.com/icurff/chuyende3/pull/2) đã merge, có kiểm thử cục bộ. Phạm vi còn mở xem [bàn giao TV2](handoffs/member-02-handoff.md) và runtime audit; RUN-06 theo FE2-F01; chưa nghiệm thu toàn bộ hosted. |
| [FE2-05](members/member-02-clinical-web.md#fe2-05) | TV2 | D | Lịch làm việc và người bệnh theo phân công | [il2dottore](https://github.com/il2dottore) | Chờ QA | [PR #2](https://github.com/icurff/chuyende3/pull/2) đã merge, có kiểm thử cục bộ. Phạm vi còn mở xem [bàn giao TV2](handoffs/member-02-handoff.md) và runtime audit; RUN-06 theo FE2-F01; chưa nghiệm thu toàn bộ hosted. |
| [FE2-06](members/member-02-clinical-web.md#fe2-06) | TV2 | D | Quầy QR và hàng chờ | [il2dottore](https://github.com/il2dottore) | Chờ QA | [PR #2](https://github.com/icurff/chuyende3/pull/2) đã merge, có kiểm thử cục bộ. Phạm vi còn mở xem [bàn giao TV2](handoffs/member-02-handoff.md) và runtime audit; RUN-06 theo FE2-F01; chưa nghiệm thu toàn bộ hosted. |
| [FE2-07](members/member-02-clinical-web.md#fe2-07) | TV2 | D | Phiếu khám và đơn thuốc | [il2dottore](https://github.com/il2dottore) | Chờ QA | [PR #2](https://github.com/icurff/chuyende3/pull/2) đã merge, có kiểm thử cục bộ. Phạm vi còn mở xem [bàn giao TV2](handoffs/member-02-handoff.md) và runtime audit; RUN-06 theo FE2-F01; chưa nghiệm thu toàn bộ hosted. |
| [FE2-08](members/member-02-clinical-web.md#fe2-08) | TV2 | D | Tệp xét nghiệm và kết quả | [il2dottore](https://github.com/il2dottore) | Chờ QA | [PR #2](https://github.com/icurff/chuyende3/pull/2) đã merge, có kiểm thử cục bộ. Phạm vi còn mở xem [bàn giao TV2](handoffs/member-02-handoff.md) và runtime audit; RUN-06 theo FE2-F01; chưa nghiệm thu toàn bộ hosted. |
| [FE2-09](members/member-02-clinical-web.md#fe2-09) | TV2 | B | Quản lý bác sĩ, cơ sở và dịch vụ | [il2dottore](https://github.com/il2dottore) | Chờ QA | [PR #2](https://github.com/icurff/chuyende3/pull/2) đã merge, có kiểm thử cục bộ. Phạm vi còn mở xem [bàn giao TV2](handoffs/member-02-handoff.md) và runtime audit; RUN-06 theo FE2-F01; chưa nghiệm thu toàn bộ hosted. |
| [FE2-10](members/member-02-clinical-web.md#fe2-10) | TV2 | B | Tài khoản, quyền và duyệt đánh giá | [il2dottore](https://github.com/il2dottore) | Chờ QA | [PR #2](https://github.com/icurff/chuyende3/pull/2) đã merge, có kiểm thử cục bộ. Phạm vi còn mở xem [bàn giao TV2](handoffs/member-02-handoff.md) và runtime audit; RUN-06 theo FE2-F01; chưa nghiệm thu toàn bộ hosted. |
| [FE2-11](members/member-02-clinical-web.md#fe2-11) | TV2 | E | Dashboard và báo cáo | [il2dottore](https://github.com/il2dottore) | Chờ QA | [PR #2](https://github.com/icurff/chuyende3/pull/2) đã merge, có kiểm thử cục bộ. Phạm vi còn mở xem [bàn giao TV2](handoffs/member-02-handoff.md) và runtime audit; RUN-06 theo FE2-F01; chưa nghiệm thu toàn bộ hosted. |
| [FE2-12](members/member-02-clinical-web.md#fe2-12) | TV2 | E | Tích hợp chuyên môn và bàn giao | [il2dottore](https://github.com/il2dottore) | Chờ QA | [PR #2](https://github.com/icurff/chuyende3/pull/2) đã merge, có kiểm thử cục bộ. Phạm vi còn mở xem [bàn giao TV2](handoffs/member-02-handoff.md) và runtime audit; RUN-06 theo FE2-F01; chưa nghiệm thu toàn bộ hosted. |
| [BE-01](members/member-03-supabase.md#be-01) | TV3 | A | Chốt hợp đồng dữ liệu và rủi ro | [icurff](https://github.com/icurff) | Chờ review | PR #3; SUPABASE-CONTRACT.md còn 6 câu hỏi cần hai FE xác nhận. |
| [BE-02](members/member-03-supabase.md#be-02) | TV3 | B | Tạo project, migration và seed | [icurff](https://github.com/icurff) | Chờ QA | Project/schema và 12 bản ghi catalog đã có. Seed QA do QA thực hiện được ghi riêng; cần TV3 bàn giao kiểm tra ledger/constraint của môi trường. |
| [BE-03](members/member-03-supabase.md#be-03) | TV3 | B | Auth và cấu hình môi trường | [icurff](https://github.com/icurff) | Đang làm | Đăng nhập QA/role đã qua kiểm tra hosted; cấu hình local và hỗ trợ env Vercel đã có. Còn signup/confirm/reset/email redirect thật; ca kiểm chứng hosted còn thiếu. |
| [BE-04](members/member-03-supabase.md#be-04) | TV3 | B | Vai trò và liên kết tài khoản bác sĩ | [icurff](https://github.com/icurff) | Chờ QA | 5 tài khoản QA và liên kết bs-lan đã có do QA thiết lập. TV3 bổ sung ca cấp/thu quyền, doctor scope và admin cuối trên hosted; ca kiểm chứng hosted còn thiếu. |
| [BE-05](members/member-03-supabase.md#be-05) | TV3 | C | RPC đặt lịch và trạng thái | [icurff](https://github.com/icurff) | Chờ QA | RPC đang hoạt động, SQL test cục bộ pass. Issue #7 còn mở; BE-F02 sửa giờ hợp lệ, bổ sung ca cơ sở riêng rồi thử RPC trực tiếp. |
| [BE-06](members/member-03-supabase.md#be-06) | TV3 | D | RPC dữ liệu gia đình, thuốc, tiếp đón và phiếu | [icurff](https://github.com/icurff) | Chờ QA | Đã có dữ liệu gia đình/check-in/phiếu qua RPC QA. Issue #10/#13 còn mở; BE-F01 xử lý self và xóa thuốc có dose; validation khác cần ca riêng. |
| [BE-07](members/member-03-supabase.md#be-07) | TV3 | B/xuyên suốt | Kiểm chứng RLS và quyền trực tiếp | [icurff](https://github.com/icurff) | Đang làm | 17 kiểm tra hosted read-only gần nhất pass; còn ma trận ghi trái quyền/role escalation và đa kết nối; ca kiểm chứng hosted còn thiếu. |
| [BE-08](members/member-03-supabase.md#be-08) | TV3 | D | Storage private và tệp kết quả | [icurff](https://github.com/icurff) | Chờ QA | Doctor upload, patient owner mở PDF, patient khác bị chặn đã có bằng chứng. Runtime RUN-06 xác nhận cleanup failure bị bỏ qua, giao TV2 FE2-F01; còn kiểm tra expiry/permission khác. |
| [BE-09](members/member-03-supabase.md#be-09) | TV3 | E | Chat, liên hệ và dữ liệu cập nhật | [icurff](https://github.com/icurff) | Chờ QA | Hội thoại QA hai chiều đã được tạo và đọc; cần kiểm tra gửi mới/nhận realtime và read marker giữa hai phiên; đợt kiểm chứng riêng. |
| [BE-10](members/member-03-supabase.md#be-10) | TV3 | B–E | Realtime và vòng đời phiên | [icurff](https://github.com/icurff) | Đang làm | Publication và một ca preference nhận sự kiện đã kiểm chứng; còn hai trình duyệt, reconnect/đổi user và thời điểm sẵn sàng PostgreSQL subscription; đợt kiểm chứng riêng. |
| [BE-11](members/member-03-supabase.md#be-11) | TV3 | C/D | Xung đột, transaction và retry | [icurff](https://github.com/icurff) | Đang làm | 49 SQL/RLS test cục bộ pass; còn contention/idempotency/stale bằng các kết nối hosted; ca kiểm chứng hosted còn thiếu phối hợp TV2. |
| [BE-12](members/member-03-supabase.md#be-12) | TV3 | E | Môi trường deploy và truy cập chung | [icurff](https://github.com/icurff) | Chờ QA | Main có Vercel deployment và Web checks success; còn deep link, login/logout, account switch và email redirect trên URL deploy; ca kiểm chứng hosted còn thiếu. |
| [BE-13](members/member-03-supabase.md#be-13) | TV3 | E | Tài liệu vận hành và bàn giao cấu hình | [icurff](https://github.com/icurff) | Chờ review | Runbook/contract đã có; cần cập nhật hiện trạng QA và chẩn đoán bucket private theo đợt kiểm chứng riêng, không đưa bí mật vào tài liệu. |
| [BE-14](members/member-03-supabase.md#be-14) | TV3 | E | Ghép luồng và bàn giao cho QA | [icurff](https://github.com/icurff) | Chưa nhận | Ưu tiên sáu lỗi runtime đã tái hiện trước; ghép lại các luồng sau bản sửa, chưa có bàn giao nghiệm thu cuối của TV3. |

QA/sửa lỗi ghi theo bug và AC liên quan, không giao thêm module phát triển riêng cho người phụ trách. [Phân công và bàn giao](VIBE-CODING-WEB-SUPABASE.md).


## Các việc sửa lỗi/bàn giao tiếp theo

Phân công này dựa trên sáu lỗi đã chạy và tái hiện, thay cho danh sách rà soát chung trước đó. [Biên bản, bước tái hiện và ảnh](VIBE-CODING-WEB-SUPABASE.md#kết-quả-kiểm-tra-app-và-phân-công-sửa-lỗi). F là việc con của 38 task gốc; owner được giao nhưng chưa tự ghi đã nhận/đã sửa.

| Mã việc | Owner | Ưu tiên | Lỗi có bằng chứng | File/PR | Trạng thái |
|---|---|---|---|---|---|
| FE1-F01 | thuan09523 | P1 | RUN-01: tạo trùng self | HealthPages, PR #11; phối hợp BE-F01 | Chờ review |
| FE1-F02 | thuan09523 | P2 | RUN-02: còn nút hủy sau tiếp đón | AppointmentPages, PR #9; RequestDetail phối hợp TV2 | Chờ review |
| FE1-F03 | thuan09523 | P1/P2 | RUN-03/04: xóa thuốc mất liên kết và nhãn ngày | HealthPages, PR #14; server theo BE-F01 | Chờ review |
| FE2-F01 | il2dottore | P2 | RUN-06: bỏ qua lỗi cleanup upload | staffApi.ts, staff/Clinical.tsx và regression fault injection | Chờ review |
| BE-F01 | icurff | P1 | RUN-01/03: ràng buộc self và xóa thuốc có dose | Migration mới + test/contract; Issue #10/#13 | Chờ review |
| BE-F02 | icurff | P1 | RUN-05: nhận slot đã qua qua RPC | portal_available bằng migration mới; Issue #7 | Chờ review |

Mỗi việc có bước tái hiện, expected/actual, đầu ra và điều kiện nhận ở file của thành viên. Không ghi Done từ việc có PR, chưa thay đổi mã tính năng trong đợt audit. Các dữ liệu thử đều là QA; self thêm đã dọn, thuốc bị xóa đã khôi phục cùng ID, tệp mồ côi đã dọn và lịch thử giờ quá khứ đã hủy.

PR #19 hiện chứa bản sửa của QA/agent cho sáu lỗi, không chỉ phân công. Các mục F chuyển Chờ review theo bằng chứng hosted 8/8; chưa tính task gốc của developer là Done. Xem mục Kết quả sau sửa trong biên bản.


## Kiểm tra toàn bộ sau đợt sửa tiếp theo

QA/agent đã sửa 11 lỗi trong đợt kiểm tra toàn bộ; trạng thái **Chờ review**, không tự tính task gốc của TV1/TV2/TV3 là Done. Bản sửa có migration 007 và kiểm tra hồi quy. [Báo cáo sau sửa](../implementation/evidence/2026-12-09/full-audit-fix-verification/index.html) ghi 42/42 E2E, 84/84 SQL/RLS, 285/285 lượt trang/quyền và 44 kịch bản hosted đạt; luồng email còn chờ xác nhận thư đến. Nhóm review các mục theo ID QA-FULL-01..11 và đối chiếu 84 AC trước nghiệm thu.


## Kiểm tra độc lập mở rộng

[Báo cáo lần 2](../implementation/evidence/2026-12-09/audit-round-02/index.html) ghi nhận 4 nhóm lỗi mới ROUND02-01..04: tham số bác sĩ sai bị thay bằng bác sĩ khác; tham số người thân sai chuyển sang tự đặt; RPC family nhận thiếu ngày sinh; SQL dose nhận ngày thiếu/không đúng ISO. Ba ca đầu được tái hiện trên browser/hosted, hai probe dose chạy PostgreSQL cô lập. Các lỗi này **chưa sửa/chưa nhận**, không được tính Done từ kết quả CI xanh.

11 lỗi trước vẫn qua hồi quy; 42 E2E và 285 lượt trang/quyền đều đạt. Lượt mở rộng có 55 kịch bản hosted: 51 đạt, 3 lỗi, 1 luồng email chưa trọn vẹn. Nhóm cần xử lý các điều kiện biên trên và bổ sung kiểm tra tương ứng trước nghiệm thu đầy đủ.


## Kết quả xử lý ROUND02-01..04

QA/agent đã sửa bốn nhóm lỗi URL/ngày bắt buộc, thêm migration 008 và hồi quy. Trạng thái **Chờ review**, không tự tính task gốc của developer là Done. [Bằng chứng sau sửa](../implementation/evidence/2026-12-09/round-02-fix-verification/index.html): 51/51 E2E, 115/115 SQL/RLS, 40/40 unit, 22/22 cloud thật, 285/285 lượt trang/quyền; 57 kịch bản hosted đạt, email còn chưa trọn luồng. Migration đã áp dụng lên hosted; preflight không thấy ngày sai và không sửa ngày lịch sử.

## Chặng hoàn tất hồ sơ học phần

Các task cũ giữ trạng thái/nguồn ban đầu, không tự đổi Done theo commit của agent. Nhận việc tiếp theo tại [Sprint Backlog](../agile/SPRINT-BACKLOG.csv), ghi người nhận thật; ưu tiên [Open Actions](../course/OPEN-ACTIONS.md). Nhóm 9 người, ba dev + QA; năm bạn còn lại có thể nhận research/UAT/hồ sơ/demo theo đề xuất trong Team Charter, không mặc định đã nhận.

## Assignee và việc còn lại

Đã gán assignee cho toàn bộ bảng GitHub, trong đó [15 Backlog chia ba người](../agile/ASSIGNMENTS.md). Trạng thái Backlog chưa tự đổi In progress; người được giao xác nhận khi bắt đầu. Các assignee của đầu ra Done là người bảo trì hiện tại.

## Phạm vi hiện hành sau xử lý Draft
Tác giả/task FE1 liên quan PR #4/#5/#6/#8/#9/#11/#12/#14/#15/#16 giữ thuan09523; agent hỗ trợ tích hợp/review/test theo yêu cầu người phụ trách. Các task này đã có phần code/tài liệu được tích hợp hoặc nguồn thay thế, nhưng cột Chờ QA bao gồm nghiệm thu còn mở, không phủ nhận 99 kiểm tra kỹ thuật đã đạt.
#20–#31 nay thuộc nguyenthaison2408; #62 là phần visual QA còn thật của FE1-02 do thuan09523 tiếp tục. Các đoạn audit, số đếm và phân công cũ bên trên giữ như nguồn lịch sử, không dùng để gán lại task hiện hành.
[Báo cáo đối chiếu từng PR](../implementation/reviews/PATIENT-DRAFT-INTEGRATION.md) · [Phân công hiện hành](../agile/ASSIGNMENTS.md).
