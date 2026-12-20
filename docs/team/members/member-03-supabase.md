# Thành viên 3 — Supabase, quyền và tích hợp

## Phạm vi phụ trách

Môi trường dùng chung, schema/migration, Auth/RLS/RPC/Storage/Realtime, tính nhất quán dữ liệu, cấu hình triển khai và hợp đồng với hai frontend.

**Mã nền:** supabase/, apps/web/src/lib/supabase.ts, src/data/PortalProvider.tsx; src/domain/model.ts và src/portal/types.ts phối hợp hai FE; scripts/test-database.mjs.

**Nhánh gợi ý:** `feat/supabase-integration`. Có thể tách nhánh theo luồng; thống nhất owner trước khi cùng sửa file.

Các task dưới đây là công việc cần thành viên nhận, hiểu, hoàn thiện và bàn giao từ bản nền đang có. Chưa gán tên, estimate hoặc coi mã do agent tạo là đóng góp đã thực hiện của thành viên. Tự kiểm tra phần mình trước khi chuyển QA.

<a id="be-01"></a>
## BE-01 — Chốt hợp đồng dữ liệu và rủi ro

- **Liên quan:** US-W26; A07/A08; Canvas nguồn lực.
- **File/phần việc:** Architecture, types, domain, RPC signatures.
- **Cần làm:** Đọc code và đối chiếu PRD/rules với hai FE; thống nhất ID, payload, revision, khóa lượt và lỗi. Ghi các điều chưa rõ; chia sẻ ràng buộc nguồn lực thực, không tự đặt chi phí.
- **Đầu ra:** Bảng contract và câu hỏi/refinement có người phụ trách.
- **Phụ thuộc/phối hợp:** FE1-01/FE2-01; làm trước khi đổi API.
- **Đạt khi:** Patient và staff dùng cùng store/enum; thay contract có PR và các bên biết tác động.

<a id="be-02"></a>
## BE-02 — Tạo project, migration và seed

- **Liên quan:** US-W02/22/26.
- **File/phần việc:** supabase/README.md, migrations/, seed.sql.
- **Cần làm:** Tạo project nhóm; áp dụng đúng thứ tự, lưu ledger/kết quả; seed danh mục mẫu để thay bằng dữ liệu được cho phép. Không chạy lại migration đã áp dụng một cách mù quáng.
- **Đầu ra:** Project và bằng chứng schema/ledger; cấu hình mẫu.
- **Phụ thuộc/phối hợp:** Có tài khoản quản lý project của nhóm; chưa có thì ghi chặn.
- **Đạt khi:** Schema/constraint/policy/function/publication đúng; seed không tạo bệnh án hay tài khoản người dùng thật.

<a id="be-03"></a>
## BE-03 — Auth và cấu hình môi trường

- **Liên quan:** US-W01/21/26.
- **File/phần việc:** lib/supabase.ts, Auth settings, .env.example.
- **Cần làm:** Thiết lập URL/public key qua kênh nhóm; cấu hình Site/Redirect URLs cho local/deploy. Thử signup/confirm/reset/login/logout, lỗi Auth và đổi user.
- **Đầu ra:** Hướng dẫn env/redirect và kết quả Auth thực.
- **Phụ thuộc/phối hợp:** BE-02; FE1-03.
- **Đạt khi:** Không có secret/service_role ở client/Git; email chưa nhận thật ghi chưa kiểm chứng; không giữ cache user trước.

<a id="be-04"></a>
## BE-04 — Vai trò và liên kết tài khoản bác sĩ

- **Liên quan:** US-W13/23.
- **File/phần việc:** portal_profiles, portal_set_role, portal_admin_users, portal_catalog.
- **Cần làm:** Bootstrap admin theo hướng dẫn; tạo/cấp tài khoản kiểm thử theo role. Liên kết UUID doctor vào đúng hồ sơ; thử thu quyền, người thường và admin cuối.
- **Đầu ra:** Ma trận tài khoản/role giả, cách cấp/thu quyền.
- **Phụ thuộc/phối hợp:** BE-02/03; FE2-05/09/10.
- **Đạt khi:** Role tin cậy ở DB; metadata/UI không cấp quyền; doctor chỉ lịch được phân công.

<a id="be-05"></a>
## BE-05 — RPC đặt lịch và trạng thái

- **Liên quan:** US-W04–10/26.
- **File/phần việc:** portal_command, portal_available, domain model.
- **Cần làm:** Đối chiếu từng nhánh tạo/confirm/propose/respond/cancel; kiểm tra lịch/owner ở server. Giữ requestedTime, proposalId, revision và lịch sử; trả kết quả lượt cũ không nhân đôi.
- **Đầu ra:** PR sửa nếu cần và ma trận lệnh/kết quả.
- **Phụ thuộc/phối hợp:** BE-01/02/04; FE1-05/06, FE2-03/04.
- **Đạt khi:** Một slot confirmed; sai vòng/quyền/revision bị chặn; accepted không tự confirmed; hủy đúng điều kiện.

<a id="be-06"></a>
## BE-06 — RPC dữ liệu gia đình, thuốc, tiếp đón và phiếu

- **Liên quan:** US-W12/14/16/17/18.
- **File/phần việc:** portal_save_entry, portal_delete_entry, entries/indexes.
- **Cần làm:** Rà validation và owner theo loại; patientProfileId thuộc tài khoản; số queue server cấp. Lưu phiếu đúng lượt và hoàn tất queue cùng transaction; chặn đổi liên kết; xóa có điều kiện.
- **Đầu ra:** Bảng rule theo kind và test trên cloud.
- **Phụ thuộc/phối hợp:** BE-04/05; hai FE tạo/đọc dữ liệu.
- **Đạt khi:** Không nhận owner/queueNumber do client tự quyết; không gộp người bằng tên; không trùng thuốc/ngày hoặc check-in.

<a id="be-07"></a>
## BE-07 — Kiểm chứng RLS và quyền trực tiếp

- **Liên quan:** US-W13–16/19/23/26.
- **File/phần việc:** RLS tables, function grants, role matrix.
- **Cần làm:** Dùng ít nhất hai tài khoản theo kịch bản, thử đọc/ghi qua UI và RPC/API trực tiếp. Patient không thấy người khác; doctor đúng phân công; reception không thấy ghi chú/tệp lâm sàng; kiểm tra role escalation.
- **Đầu ra:** Log allowed/denied đã loại bí mật.
- **Phụ thuộc/phối hợp:** BE-03/04/05/06; FE2 guards.
- **Đạt khi:** Kiểm tra trên hosted bằng role thật; local PGlite hoặc đổi vai trò UI không thay bằng chứng này.

<a id="be-08"></a>
## BE-08 — Storage private và tệp kết quả

- **Liên quan:** US-W15.
- **File/phần việc:** medical-documents bucket, Storage policies, signed URLs.
- **Cần làm:** Xác minh upload loại/size/quyền, đường dẫn owner, liên kết lab và dọn orphan. Thử owner, doctor được phép, người khác và reception; URL hết hạn/lỗi truy cập.
- **Đầu ra:** Cấu hình bucket/policy và ca tệp QA.
- **Phụ thuộc/phối hợp:** BE-06/07; FE2-08/FE1-08.
- **Đạt khi:** Không public hóa bucket để sửa lỗi; quyền đọc theo hồ sơ; không ghi dữ liệu tệp cloud vào JSON.

<a id="be-09"></a>
## BE-09 — Chat, liên hệ và dữ liệu cập nhật

- **Liên quan:** US-W19/20.
- **File/phần việc:** portal_contacts, message/preference rules.
- **Cần làm:** Kiểm tra hội thoại đầu tiên kể cả chưa có lịch, gửi/nhận và riêng tư. Thống nhất dữ liệu read marker/notification; không tạo phản hồi tự động.
- **Đầu ra:** PR/kịch bản chat hai tài khoản và người thứ ba.
- **Phụ thuộc/phối hợp:** BE-04/06/07; FE1-10/FE2-12.
- **Đạt khi:** Người nhận thấy đúng người gửi; chỉ hai bên đọc tin; thông báo app không đồng nghĩa gửi email/push.

<a id="be-10"></a>
## BE-10 — Realtime và vòng đời phiên

- **Liên quan:** US-W26.
- **File/phần việc:** publication, PortalProvider subscriptions/cache.
- **Cần làm:** Bật/đối chiếu publication; thử hai trình duyệt/máy thay danh mục, lịch, chat và hồ sơ trong quyền. Rà subscription cleanup, auth refresh, reconnect và tải dữ liệu hiện hành.
- **Đầu ra:** Video/ảnh/log đồng bộ có dữ liệu giả.
- **Phụ thuộc/phối hợp:** BE-02/03/07; hai FE tích hợp.
- **Đạt khi:** Chỉ báo live sau subscription; không lộ cache user trước; cloud lỗi không rơi về fixture.

<a id="be-11"></a>
## BE-11 — Xung đột, transaction và retry

- **Liên quan:** US-W08/09/12/22/26.
- **File/phần việc:** Indexes, transactions, operation keys, revision.
- **Cần làm:** Chạy hai lượt chốt cùng slot, hai người sửa cùng record, retry và kết quả chưa rõ. Đối chiếu sự kiện/row sau thành công hoặc rollback; cập nhật test cho lỗi phát hiện.
- **Đầu ra:** Bảng cạnh tranh/thử lại và PR sửa.
- **Phụ thuộc/phối hợp:** BE-05/06/07/10.
- **Đạt khi:** Một kết quả hợp lệ; không ghi đè hoặc thêm event giả; phải thử nhiều kết nối thật trước khi kết luận concurrency cloud.

<a id="be-12"></a>
## BE-12 — Môi trường deploy và truy cập chung

- **Liên quan:** US-W01/26/27.
- **File/phần việc:** Frontend build/env, SPA routes, Auth redirect.
- **Cần làm:** Phối hợp chọn môi trường nhóm dùng, cấu hình env lúc build và rewrite route. Kiểm tra HTTPS/refresh URL, reset password, Supabase endpoint và trạng thái kết nối.
- **Đầu ra:** URL nếu đã triển khai, hướng dẫn cấu hình và smoke check.
- **Phụ thuộc/phối hợp:** BE-03/10; hai FE bản tích hợp.
- **Đạt khi:** Thành viên khác mở và đăng nhập được; không báo đã deploy khi chỉ có local; không để bí mật trong bundle.

<a id="be-13"></a>
## BE-13 — Tài liệu vận hành và bàn giao cấu hình

- **Liên quan:** US-W26.
- **File/phần việc:** supabase/README.md, env example, migration notes.
- **Cần làm:** Ghi cách thiết lập, cấp/thu role, liên kết doctor, chạy migration, kiểm tra lỗi và tái hiện. Nêu dịch vụ ngoài chưa cấu hình; chuẩn bị dữ liệu giả và cách dọn đúng fixture.
- **Đầu ra:** Runbook và cấu hình mẫu không bí mật.
- **Phụ thuộc/phối hợp:** BE-02–12.
- **Đạt khi:** Người khác làm theo được; không chia sẻ mật khẩu dashboard hoặc dùng reset local xóa dữ liệu cloud.

<a id="be-14"></a>
## BE-14 — Ghép luồng và bàn giao cho QA

- **Liên quan:** US-W01–28 theo phạm vi dữ liệu.
- **File/phần việc:** Contract, cloud evidence, PR/test.
- **Cần làm:** Phối hợp hai FE chạy luồng đặt/đổi/chốt/QR/tiếp đón/phiếu/tệp/chat. Gắn actual/bằng chứng vào AC, sửa lỗi tích hợp, ghi giới hạn chưa kiểm chứng.
- **Đầu ra:** Bộ kết quả cloud, PR liên quan và danh sách còn thiếu.
- **Phụ thuộc/phối hợp:** FE1-11/12; FE2-12; các task backend.
- **Đạt khi:** Nhóm phân biệt local/cloud/UAT; chỉ nhận Done cho AC có bằng chứng, không nhận toàn bộ từ test count.

## Mẫu bàn giao một task

Task/Story/AC → file và thay đổi → cách chạy/tài khoản QA → expected/actual → lệnh kiểm tra → ảnh/log đã loại bí mật → giới hạn/chưa chạy → PR để review.

Báo chặn khi thiếu contract, quyền môi trường hoặc dữ liệu cần thiết. Không tự đổi enum/RPC/schema dùng chung; gửi thay đổi cùng phần ảnh hưởng cho các thành viên liên quan.

[Phân công chung](../VIBE-CODING-WEB-SUPABASE.md) · [Product Backlog](../../product-requirements/PRODUCT-BACKLOG.md).

## Sửa lỗi đã tái hiện trên app — TV3

Owner: **icurff**. Migration 006 trong PR #19 đã được QA/agent áp dụng và kiểm chứng hosted; các việc dưới chuyển sang review/retest/contract, không chạy lại migration đã có trong ledger hoặc làm trùng bản sửa. Căn cứ: runtime UI và gọi RPC trên Supabase thật bằng các tài khoản QA. Không chỉ dựa vào kết quả PGlite; các ca thiếu ràng buộc vẫn xảy ra dù test hiện có pass.

### BE-F01 — RUN-01/RUN-03: bảo vệ self profile và lịch sử thuốc (P1)

- RUN-01: patient có một family relation=Bản thân vẫn lưu được self thứ hai qua UI; backend chấp nhận và SELECT trả 2 bản ghi cùng owner.
- RUN-03: thuốc đã có dose bị xóa qua UI/RPC portal_delete_entry; medicine mất, dose còn, UI hiển thị 1/0. Thuốc QA đã được khôi phục cùng ID sau khi chụp bằng chứng để không để lại dữ liệu mồ côi do audit.
- Xử lý Issue #10 và phần chính sách xóa/lịch sử của Issue #13. Kiểm tra tạo/sửa/chuyển relation, cạnh tranh hai phiên, owner và xóa khi có dose.
- File: migration mới, portal_save_entry/portal_delete_entry, test-database.mjs và contract. Không sửa lại migration 001–005 hoặc xóa/gộp dữ liệu cũ tự động.
- Index portal_one_dose_per_day đã có: kiểm tra trước, không tạo index trùng. Các validation khác trong Issue #13 vẫn cần kiểm tra bằng ca riêng; chưa coi là đã tái hiện trong audit này.
- Đầu ra: PR có migration, allowed/denied SQL tests, ca RPC trực tiếp và hai kết nối hosted; hướng dẫn kiểm tra dữ liệu hiện có trước áp dụng.
- Đạt khi: RPC không tạo self thứ hai, user khác vẫn có self riêng; medicine có lịch sử không bị xóa theo chính sách đã thống nhất; thao tác chéo owner bị chặn. TV1 FE1-F01/F03 phối hợp UI, không dùng UI làm bảo vệ duy nhất.

### BE-F02 — RUN-05: server chấp nhận slot đã qua (P1)

- Đã gọi portal_command create với ngày 2026-12-09, slot 08:00 tại thời điểm chạy sau 09:00 theo Asia/Ho_Chi_Minh; server trả mã lịch pending. Lịch QA đó đã hủy sau khi lấy bằng chứng.
- Xử lý phần giờ trong Issue #7: ngày hôm nay phải từ chối slot đã qua/bằng thời điểm hiện tại ở timezone nghiệp vụ. Giữ đúng ràng buộc ngày làm, blocked time, confirmed conflict.
- Ràng buộc cơ sở inactive/missing trong cùng Issue #7 cần bổ sung ca kiểm chứng riêng; audit này chưa chủ động thay trạng thái cơ sở dùng chung để thử.
- File: migration mới thay portal_available, SQL test với thời gian kiểm soát và RPC hosted. Chạy sau BE-F01 nếu có thay cùng function/contract; không sửa migration cũ.
- Đạt khi: request quá giờ bị server từ chối ngay cả gọi trực tiếp; slot tương lai hợp lệ vẫn nhận; không nhân đôi khi retry; không làm hỏng lịch sử đã lưu.
- Đầu ra: PR riêng và actual/expected cho past/today/future; không đóng Issue #7 chỉ từ việc client đã disable slot.

Bắt đầu: BE-F01 trước, BE-F02 tiếp theo; báo migration/contract cho TV1 và QA. Probe bucket private vẫn là phát hiện ở đợt trước, không tính vào 6 lỗi runtime mới. Ca race/validation khác chỉ đánh dấu đã sửa sau khi có bằng chứng thực thi.
