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

[Phân công chung](VIBE-CODING-WEB-SUPABASE.md) · [Product Backlog](../product-requirements/PRODUCT-BACKLOG.md).

## Đợt sửa lỗi và bàn giao tiếp theo — TV3

Owner GitHub: **icurff**, phần backend đã bàn giao qua nhánh hai/PR #3. Phân công này không tự tính mã nền, seed QA và kiểm tra do người phụ trách QA thực hiện thành task cá nhân đã Done.

### BE-F01 — Ràng buộc booking và hồ sơ bản thân (P1)

- Xử lý Issue #7: portal_available phải xác minh cơ sở tồn tại/đang hoạt động và từ chối slot hôm nay đã qua theo Asia/Ho_Chi_Minh; bảo vệ cả gọi RPC trực tiếp.
- Xử lý Issue #10: tối đa một family relation=Bản thân cho mỗi owner, gồm tạo và sửa; chống hai request đồng thời. Giữ định danh bằng ID, không gộp theo tên.
- File: migration mới trong supabase/migrations; test-database.mjs và SUPABASE-CONTRACT.md. Không sửa lại migration 001–005 đã áp dụng.
- Trước constraint/index mới phải kiểm tra dữ liệu QA hiện có; nếu có trùng thì báo danh sách ID và phương án xử lý, không tự xóa hoặc gộp hồ sơ.
- Đầu ra: PR có migration, ca SQL/PGlite allowed/denied, hướng dẫn áp dụng có kiểm tra ledger và ca RPC hosted.
- Đạt khi: inactive/missing facility, slot đã qua và self thứ hai đều bị chặn; sửa self hiện tại vẫn được; user khác có self riêng; dữ liệu hiện có còn hợp lệ.
- Mở khóa nghiệm thu PR #8 và #11 của TV1 sau khi backend được áp dụng và kiểm chứng.

### BE-F02 — Tính nhất quán thuốc và nhật ký (P1)

- Xử lý Issue #13: validate tên/người sử dụng/liều/giờ, tồn kho nguyên không âm, hạn dùng; kiểm tra owner và ngày của dose.
- Chặn đổi medicineId/date của dose đã lưu; chính sách xóa medicine có lịch sử phải khớp UI.
- Unique index portal_one_dose_per_day đã có trong migration 001: kiểm tra coverage và cạnh tranh, không tạo index trùng lặp.
- File: migration mới, test-database.mjs, contract; PortalProvider/local adapter chỉ TV3 sửa sau khi thống nhất với TV1.
- Đầu ra: PR riêng, ca giá trị không hợp lệ, lặp/ngày/owner, immutable và xóa; kiểm tra trực tiếp RPC sau khi áp dụng.
- Đạt khi: hai request không tạo hai dose cùng khóa, không chuyển lịch sử sang thuốc khác; chính sách local/cloud nhất quán.
- Phụ thuộc: cùng file portal_save_entry với BE-F01; TV3 thực hiện tuần tự và đặt migration theo thứ tự, tránh ghi đè định nghĩa function.

### BE-F03 — Chẩn đoán Storage và trạng thái kết nối (P2)

- Đã tái hiện: probe:cloud nhận HTTP 400 ở endpoint bucket bằng khóa public và ghi missing/exit 1, trong khi UI QA vẫn tạo được signed URL của tệp riêng tư.
- Phân biệt endpoint không đủ quyền/không công bố bucket với bằng chứng bucket thực sự thiếu. Không đổi mọi 400 thành ready/unknown; cần ca missing xác định và ca quyền bị che.
- File: scripts/probe-cloud.mjs, cloud-check-utils.mjs, test-cloud-checks.mjs và runbook. Không public bucket hoặc cấp quyền rộng để làm probe xanh.
- Realtime: kiểm tra phiên đã xác thực, PostgreSQL subscription đã sẵn sàng, reconnect và đổi user; SUBSCRIBED đơn lẻ không chứng minh đã nhận thay đổi. Đã có một ca preference nhận sự kiện, chưa thay cho ca hai trình duyệt.
- Đầu ra: regression test probe, kết quả doctor upload/patient đọc/khác owner bị chặn, ca Realtime hai phiên và ghi chú phạm vi.
- Đạt khi: chẩn đoán không báo false missing/false ready và không làm lộ dữ liệu; lỗi cloud không fallback fixture.

### BE-F04 — Kiểm thử tích hợp và hướng dẫn chạy chung (P1, sau các ràng buộc liên quan)

- Ghép TV1/TV2 thử Auth, role, đặt/đổi/chốt/hủy, QR/check-in/phiếu/tệp/chat trên hosted; kiểm tra contention/idempotency/stale bằng hai kết nối.
- Vercel và Web checks của main đã success; tiếp tục smoke URL deploy, deep link, login/logout, account switch và email redirect; không coi deployment success là toàn bộ UAT.
- Làm rõ cách tạo thêm tài khoản QA riêng cho hai nhân viên cùng vai trò khi thử race; giữ khóa quản trị và mật khẩu trong kênh riêng, không ghi vào repo/ảnh/log.
- Đầu ra: cập nhật BE-14, contract/runbook và ma trận AC có actual; phân biệt log SQL cục bộ, fixture browser và hosted.
- Đạt khi: các issue #7/#10/#13 được đóng bằng bằng chứng sau khi thay đổi đã lên môi trường kiểm thử; không đóng chỉ vì merge mã.
- File Supabase do TV3 giữ. Bundle production đang có cảnh báo chunk lớn; chỉ tối ưu sau khi đo và xử lý lỗi tính đúng đắn, không tăng ngưỡng cảnh báo để che vấn đề.

Bắt đầu ngay: BE-F01; tiếp theo BE-F02. BE-F03 có thể làm trước khi áp dụng migration; BE-F04 ghép từng luồng đã sẵn sàng, không dồn toàn bộ QA tới cuối.
