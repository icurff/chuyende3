# Phân công Healthcare Portal — 3 người phát triển + QA

## Phạm vi và điểm bắt đầu

Healthcare Portal là sản phẩm web cuối kỳ cho bốn vai trò. Frontend dùng React/TypeScript/Vite; backend dùng Supabase Auth/PostgreSQL/RLS/RPC/Storage/Realtime. Research, Design, PRD và mã nguồn phải cùng tham chiếu [lộ trình](../PROJECT-ROADMAP.md), [PRD](../product-requirements/PRD.md) và [Design System](../design-prototype/DESIGN.md).

Bản nền đã có các màn và test cục bộ. Project Supabase, danh mục và tài khoản QA đã được cấu hình; một số luồng đã được kiểm chứng trên hosted, nhưng chưa nghiệm thu toàn bộ AC. Công việc được giao là nhận trách nhiệm phần tương ứng, review/hoàn thiện/tích hợp và bàn giao bằng chứng, không chỉ chạy lại rồi coi mọi AC đã hoàn tất.

## Phân chia

| Người | Phụ trách | File đầu mối | Số task |
|---|---|---|---|
| [TV1](members/member-01-patient-web.md) | Frontend người bệnh: Auth, danh mục, đặt/lịch/QR, gia đình, hồ sơ đọc, thuốc, chat, tài khoản/hỗ trợ | portal/ các màn patient, pages/Booking/Lookup | 12 |
| [TV2](members/member-02-clinical-web.md) | Frontend lễ tân/bác sĩ/quản trị, component, layout/route và responsive chung | StaffPages, AdminUsers, Shell, RequestDetail, Reception, ui/styles | 12 |
| [TV3](members/member-03-supabase.md) | Supabase, schema/RPC/RLS, Auth, Storage, Realtime, môi trường và tích hợp | supabase/, lib/supabase, PortalProvider, domain/types dùng chung | 14 |
| Bạn | QA và sửa lỗi theo lựa chọn | Review AC/PR, ghi bug, sửa/retest và tổng hợp bằng chứng | Không gán module phát triển riêng |

Mỗi developer tự kiểm tra phần mình trước khi gửi QA. Các bạn phối hợp nghiên cứu/thiết kế theo vai trò phụ trách; nếu chưa có người tham gia thật thì giữ đúng trạng thái giả thuyết.

## Chặng bàn giao và việc có thể làm song song

| Chặng | TV1 | TV2 | TV3 | Qua chặng khi |
|---|---|---|---|---|
| A — Hiểu phạm vi/contract | FE1-01/02: P01, patient journey, review UI | FE2-01/02: P02–P04, luồng và UI chung | BE-01: hợp đồng dữ liệu/rủi ro | Thống nhất persona/journey/rules, owner và payload/error |
| B — Nền dùng chung | FE1-03: Auth/profile UI; tiếp tục patient local | FE2-09/10: UI danh mục/role; chuẩn bị khu vực chuyên môn | BE-02/03/04/07, nền BE-10 | Có project/Auth/role/doctor UID và quyền cơ bản; không chỉ giả lập local |
| C — Đặt và xử lý lịch | FE1-04/05/06/07 | FE2-03/04 | BE-05, phần BE-06/10/11 | Gửi → đổi/phản hồi → chốt/hủy đúng; hai tài khoản và conflict |
| D — Tiếp đón và khám | FE1-08 đọc kết quả | FE2-05/06/07/08 | BE-06/07/08/11 | QR → tiếp đón → khám → phiếu/tệp → người bệnh đọc đúng quyền |
| E — Hoàn thiện/bàn giao | FE1-09/10/11/12 | FE2-11/12, ghép các mảng | BE-09/10/12/13/14 | Chạy chung, đủ bằng chứng theo AC, URL/hướng dẫn, giới hạn và bug được ghi |

Chặng không quy định số ngày/tuần. Task backend quyền, lỗi và realtime cần làm xuyên các lát cắt; không dồn tới cuối.

## Hợp đồng phối hợp

1. **App.tsx, domain/model.ts, portal/types.ts, PortalProvider và RPC** là vùng dùng chung. Người sửa nêu field/enum/action thay đổi và ảnh hưởng tới các bên trong PR.
2. **RequestDetail** do TV2 điều phối, TV1 review trạng thái patient. **CommunicationPages** do TV1 điều phối, TV2 thử context doctor. Không cùng sửa một đoạn mà chưa thống nhất.
3. TV2 giữ tokens/UI chung. TV1 gửi nhu cầu đổi UI kèm ảnh và phạm vi; tránh thêm một bộ badge/form/state riêng.
4. TV3 giữ schema/role/transaction; frontend không tự sửa localStorage hoặc tin owner/role client để vượt quyền.
5. Mọi người dùng cùng project Supabase nhưng tài khoản riêng. Cấu hình public chia theo kênh nhóm; secret/service_role/mật khẩu dashboard không đưa vào repo/client.

## Một task được bàn giao như thế nào?

- Người nhận ghi tên ở [Task Tracker](TASK-TRACKER.md), đọc story/AC và phụ thuộc.
- Tạo nhánh/PR theo lát cắt; mô tả thay đổi hoặc kết luận review có căn cứ.
- Ghi cách tái hiện bằng dữ liệu giả, expected/actual, lệnh test và ảnh/log.
- Gửi review đúng đầu mối; sửa feedback và cập nhật trạng thái.
- QA đối chiếu AC/bug; chỉ hoàn tất các phần đã có bằng chứng. Còn thiếu cloud/UAT thì ghi rõ.

## Tiêu chí chung

Chạy build và test phù hợp với thay đổi. Với luồng chung, thử hai tài khoản/trình duyệt trên hosted; với quyền, thử cả gọi trực tiếp; với lỗi, kiểm tra dữ liệu và sự kiện sau thất bại. Không biến số test thành số người nghiên cứu hoặc báo toàn bộ PRD Done.

Estimate và lịch Sprint do nhóm thống nhất sau khi nhận việc. Nếu bị chặn, ghi nguyên nhân, ai cần hỗ trợ và việc độc lập có thể làm tiếp. Không tạo thay đổi code chỉ để tăng số commit.

## Kết quả kiểm tra app và phân công sửa lỗi

Đã chạy tương tác trên web local nối Supabase thật, nguồn ứng dụng fa72a63, bằng bốn tài khoản QA patient A/reception/doctor/admin. Kết quả đầy đủ và mã QA nằm trong [results.json](../implementation/evidence/2026-12-09/runtime-audit/results.json). Chỉ dùng dữ liệu hư cấu. Đây là một lượt audit có mục tiêu, không phải tuyên bố đã kiểm hết ứng dụng hoặc UAT.

### Sáu lỗi đã tái hiện

| Mã | Ưu tiên | Actual đã quan sát | Người sửa |
|---|---|---|---|
| RUN-01 | P1 | Tài khoản đã có self profile vẫn chọn Bản thân và lưu thêm: số self tăng 1 → 2 | TV1 UI + TV3 RPC |
| RUN-02 | P2 | Lịch đã tiếp đón còn nút Hủy; mở form/gửi mới bị server từ chối | TV1 |
| RUN-03 | P1 | Xóa thuốc đã có dose thành công; dose còn, nhật ký hiển thị 1/0 lượt hôm nay | TV1 UI + TV3 RPC |
| RUN-04 | P2 | Chọn ngày trước đó nhưng overview vẫn ghi lượt hôm nay | TV1 |
| RUN-05 | P1 | RPC create nhận lịch 08:00 ngày hiện tại dù thời điểm kiểm tra đã sau 09:00 | TV3 |
| RUN-06 | P2 | Khi chủ động ngắt lưu lab và dọn tệp, tệp mồ côi còn nhưng UI không báo lỗi cleanup riêng | TV2 |

#### RUN-01 — Hồ sơ Bản thân

1. Đăng nhập patient A đã có self profile, mở /gia-dinh → Thêm thành viên.
2. Chọn Quan hệ = Bản thân; điền tên QA và ngày sinh rồi Lưu.
3. Actual: lưu thành công; kiểm tra hosted trả hai self cùng owner. Expected: self thứ hai bị chặn ở UI và RPC; sửa self hiện có vẫn được.
4. [Ảnh](../implementation/evidence/2026-12-09/runtime-audit/RUN-01-duplicate-self.png). Self QA vừa thêm đã được xóa sau khi chụp bằng chứng; không sửa self gốc.

#### RUN-02 — Hủy sau tiếp đón

1. Tạo lịch QA đúng ngày; lễ tân xác nhận và tiếp đón thành công.
2. Patient vào /lich-hen: lịch đó vẫn có nút Hủy, mở được modal và gửi lý do.
3. Actual: server trả Cannot cancel a past, checked-in, or completed appointment. Backend bảo vệ đúng; lỗi là UI cho một hành động đã hết hợp lệ và thông điệp chưa Việt hóa.
4. Expected: ẩn/khóa thao tác và hướng dẫn rõ; không nới backend. [Ảnh](../implementation/evidence/2026-12-09/runtime-audit/RUN-02-cancel-after-checkin.png).

#### RUN-03 — Xóa thuốc có lịch sử

1. Tạo thuốc QA không phải thuốc thật và một dose đã ghi nhận hôm nay.
2. Mở /tu-thuoc, Xóa thuốc và xác nhận. Actual: medicine bị xóa, dose còn trong hosted.
3. Mở /nhat-ky-thuoc: danh sách trống nhưng overview ghi 1/0 lượt hôm nay. Expected: chính sách giữ lịch sử nhất quán ở UI/RPC, không để dose mất liên kết.
4. [Ảnh](../implementation/evidence/2026-12-09/runtime-audit/RUN-03-orphan-dose.png). Sau khi lấy bằng chứng đã khôi phục đúng thuốc QA cùng ID để dose không còn mồ côi do audit; log cleanup nằm trong JSON.

#### RUN-04 — Nhãn ngày theo dõi

1. Vào /nhat-ky-thuoc và chọn ngày 2026-12-08, khác ngày chạy audit.
2. Actual: vẫn ghi lượt hôm nay. Expected: nhãn theo ngày đang chọn, chỉ ghi hôm nay khi đúng ngày hiện tại.
3. [Ảnh](../implementation/evidence/2026-12-09/runtime-audit/RUN-04-log-date-label.png).

#### RUN-05 — Slot đã qua ở server

1. Đăng nhập QA patient, gọi trực tiếp portal_command create với ngày 2026-12-09, requestedTime=08:00 sau 09:00 theo Asia/Ho_Chi_Minh.
2. Actual: server trả mã pending, không từ chối. Expected: server từ chối thời điểm không còn hợp lệ; không dựa vào client.
3. Mã và thời gian chạy trong JSON. Lịch QA đã hủy sau khi kiểm tra, giữ audit history.
4. Ca facility inactive/missing trong Issue #7 chưa được chủ động thử ở lượt này, không gộp thành phát hiện runtime mới.

#### RUN-06 — Không báo lỗi dọn tệp

1. Doctor mở lượt được phân công, Thêm kết quả xét nghiệm, chọn PDF QA.
2. Để upload thật thành công rồi chủ động ngắt request lưu entry lab và DELETE Storage bằng browser routing; không giả lập kết quả thành công.
3. Actual: UI chỉ báo mất kết nối/chưa lưu; không thể hiện cleanup cũng thất bại. Doctor API vẫn đọc được tệp mồ côi. Lỗi nằm ở việc bỏ qua result.error/catch cleanup, không phải Storage luôn hỏng.
4. Expected: phân biệt lỗi lưu và lỗi dọn, giữ path/trạng thái phục hồi, có cách kiểm tra/thử lại, không báo đã dọn khi chưa xác nhận.
5. [Ảnh](../implementation/evidence/2026-12-09/runtime-audit/RUN-06-silent-orphan-cleanup-failure.png). Đã bỏ chặn mạng và xóa đúng tệp QA bằng doctor API sau bằng chứng.

### Những luồng đã qua trong chính lượt audit

- Bốn vai trò mở khu vực tương ứng; patient bị chặn màn tài khoản admin.
- Lịch QA confirmed tiếp đón qua UI; số queue do server cấp.
- Doctor chưa được tạo phiếu khi chưa gọi khám; sau lễ tân gọi vào khám, doctor lưu phiếu và patient đọc được.
- 375px: lịch patient, hàng chờ reception và tài khoản admin không tràn ngang.
- Các ca pass này không thay cho toàn bộ regression, tranh chấp hai kết nối, email thật hoặc UAT.

### Phân công dựa trên kết quả

| Người | Bắt đầu sửa | Phụ thuộc/đầu ra |
|---|---|---|
| TV1 — thuan09523 | FE1-F01 RUN-01 (PR #11); FE1-F02 RUN-02 (PR #9); FE1-F03 RUN-03/04 (PR #14) | Cập nhật PR có sẵn, không tạo bản sao. UI làm ngay; RUN-01/03 chỉ nghiệm thu cuối sau BE-F01 |
| TV2 — il2dottore | FE2-F01 RUN-06: staffApi/Clinical xử lý lỗi dọn tệp và khôi phục | PR nhỏ + fault-injection regression; giữ phân biệt lỗi lưu/cleanup và không public bucket |
| TV3 — icurff | BE-F01 RUN-01/03: self và lịch sử thuốc; BE-F02 RUN-05: giờ hợp lệ | Migration mới, test SQL và RPC hosted; thông báo contract cho TV1; không sửa 001–005 |
| Bạn — QA/sửa lỗi | Retest sáu ca trên bản sửa và ca thành công liên quan | Có actual sau sửa, kiểm tra dữ liệu/tệp; chỉ xác nhận những ca đã chạy |

TV1/TV2/TV3 có thể bắt đầu song song. TV3 làm tuần tự các thay đổi cùng function/migration; TV1 không tự sửa RPC/provider, TV2 giữ staffApi/Clinical. Các task patient khác vẫn có PR Draft nhưng không phải lỗi mới được suy đoán từ lượt audit này.

Chi tiết nhận việc: cuối [TV1](members/member-01-patient-web.md), [TV2](members/member-02-clinical-web.md), [TV3](members/member-03-supabase.md). Các mục F là công việc con của 38 task gốc, không tự cộng tiến độ Done.

### Kết quả sau sửa

Các bản sửa trong PR #19 đã được người phụ trách QA/agent thực hiện theo yêu cầu, không ghi thành đóng góp đã hoàn thành của ba developer. Các nhiệm vụ bên trên giữ làm bản tái hiện và tiêu chí review.

- RUN-01: UI không cho tạo thêm Bản thân; index duy nhất bảo vệ cả RPC và các request đồng thời.
- RUN-02: danh sách lịch và modal hủy khóa theo check-in/record/ngày; backend vẫn giữ chặn hủy.
- RUN-03: UI/local adapter/server không xóa thuốc có dose; trigger khóa parent medicine để tránh race; dose không đổi medicineId/ngày. Overview chỉ đếm dose của thuốc hiện có.
- RUN-04: nhãn theo ngày đã chọn, không ghi hôm nay khi xem ngày khác.
- RUN-05: client/server dùng giờ Việt Nam, chặn slot đã qua/bằng giờ hiện tại và cơ sở không hoạt động/không tồn tại.
- RUN-06: kiểm tra lỗi SDK khi dọn tệp; đối soát lab trước cleanup; giữ trạng thái chưa rõ, khóa lưu/đóng và có nút kiểm tra lại. Nếu lab đã commit thì giữ tệp, không tạo bản sao.

Migration `202612090006_runtime_integrity.sql` đã áp dụng trên project nhóm sau preflight không có owner trùng self; index, trigger và ledger được xác nhận qua SQL Editor. Không sửa migration 001–005, không xóa/gộp dữ liệu cũ.

Bằng chứng sau sửa: [results.json](../implementation/evidence/2026-12-09/runtime-fix-verification/results.json), gồm sáu ca RUN và hai ca bổ sung lost-save-response/dose-delete-race, **8/8 pass trên hosted**. Kiểm tra xóa tệp đối chiếu metadata Storage; không dùng riêng phản hồi tải tệp có thể còn cache để kết luận object còn tồn tại.

Kiểm tra cục bộ: build pass, 36 unit test, 63 SQL/RLS test PGlite, 12 test script cloud pass. E2E: 33 ca hiện có pass ở lượt đầy đủ; ba ca mới đã pass khi chạy lại sau khi sửa kỳ vọng định dạng ngày 03/12 thành 3/12. Tổng 36 ca có kết quả pass, chưa thay thế toàn bộ UAT. Đồng hồ cố định chỉ được dùng trong harness SQL cục bộ, không đưa vào migration production.

Các dữ liệu/phiếu/tệp có nhãn QA của ca thành công được giữ để review. Đợt này không kết luận mọi PR patient Draft hoặc toàn bộ học phần đã nghiệm thu.
