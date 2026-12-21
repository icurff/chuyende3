# Kết nối Supabase cho Healthcare Portal

Repository đã có client, migration, seed và kiểm tra SQL cục bộ. Project nhóm đã có cấu hình hosted và các ca QA được kiểm chứng; chưa nghiệm thu toàn bộ AC/UAT.

Kiến trúc hiện hành: **React/Vite → Supabase Auth + Data API/RPC + PostgreSQL/RLS + Realtime + Storage riêng tư**. Supabase đã có PostgreSQL, không cần dựng một database rời cho luồng hiện tại. Node/Express hoặc Edge Functions có thể bổ sung cho dịch vụ ngoài cần giữ khóa server như thanh toán/AI; các dịch vụ đó chưa được cấu hình.

## 1. Tạo project của nhóm

Tạo project tại dashboard Supabase bằng tài khoản quản lý của nhóm. Giữ thông tin quản trị/mật khẩu database riêng. Lấy **Project URL** và **publishable key** trong phần cấu hình API.

Quyền dashboard Supabase và vai trò trong website là hai việc khác nhau. Thành viên dùng ứng dụng đăng nhập bằng tài khoản riêng; không chia sẻ tài khoản quản trị dashboard để cùng sửa dữ liệu.

## 2. Áp dụng migration đúng thứ tự

Project mới: chạy từng file bên dưới bằng SQL Editor; mỗi file có transaction:

1. `migrations/202612040001_portal_core.sql`
2. `migrations/202612040002_booking_commands.sql`
3. `migrations/202612040003_entities.sql`
4. `migrations/202612040004_storage_realtime.sql`
5. `migrations/202612040005_admin_users.sql`
6. migrations/202612090006_runtime_integrity.sql
7. migrations/202612090007_full_audit_fixes.sql
8. migrations/202612090008_required_patient_dates.sql
9. migrations/20261220092556_advisor_hardening.sql
9. Chạy seed.sql để tạo danh mục khởi tạo.

Đây là migration khởi tạo cho project mới. Với database đã có schema `portal_*`, đối chiếu trạng thái trước khi chạy; không chạy lại toàn bộ để sửa lỗi một phần. Nếu dùng Supabase CLI, quản lý migration ledger theo workflow của nhóm.

### Dùng Supabase CLI (khuyến nghị)

Repository đã có `supabase/config.jsonc` (CLI v3). Chỉ người quản lý project chạy các lệnh có quyền ghi:

```powershell
npx supabase login
npx supabase link --project-ref dqtmyvhmziiqctrqgtmg
npx supabase migration list --remote
npx supabase db push --remote --dry-run
npx supabase db push --remote
```

`db push` sẽ hỏi mật khẩu database của project; nhập trực tiếp, không lưu vào file hay chat. Nếu `migration list` cho thấy migration đã được áp dụng, dừng lại và đối chiếu thay vì chạy lại. Sau khi push, kiểm tra `seed.sql` đã có dữ liệu chưa; nếu chưa, chạy `seed.sql` một lần bằng SQL Editor. Không dùng `db reset` trên project đang có dữ liệu cần giữ.

Nếu CLI gặp lỗi transaction/ledger, áp dụng từng file 001–005 bằng SQL Editor (mỗi file đã có `begin/commit`), rồi ghi ledger bằng:

```powershell
npx supabase migration repair --status applied --remote 202612040001 202612040002 202612040003 202612040004 202612040005
```

Chỉ chạy `repair` sau khi đã xác minh schema thực sự tồn tại; không dùng để che lỗi migration.

Kiểm tra nhanh schema/bucket bằng publishable key (không cần tài khoản QA):

```powershell
npm run probe:cloud
```

Lệnh trả mã 0 khi `portal_catalog` đọc được; 404 nghĩa là migration chưa áp dụng hoặc schema chưa expose.

Seed có cơ sở/bác sĩ/dịch vụ mẫu để nhóm thay thế thông tin đã xác nhận; không tạo tài khoản, bệnh án hoặc hồ sơ bệnh nhân. Tài khoản bác sĩ chưa được liên kết trong seed.

## 2b. Tạo tài khoản QA và kiểm tra hosted

Sau khi migration + seed đã áp dụng, tạo tài khoản kiểm thử bằng script. Script dùng **service_role/secret key** để tạo Auth user đã xác nhận email, gán role và liên kết bác sĩ; khóa chỉ đặt trong biến môi trường trên máy quản trị.

```powershell
# Đặt trong apps/web/.env.cloud.local (đã bị Git bỏ qua) hoặc shell:
# SUPABASE_SERVICE_ROLE_KEY=...
# QA_SEED_PASSWORD=...   (tối thiểu 12 ký tự, không dùng mật khẩu thật)
$env:SUPABASE_SERVICE_ROLE_KEY = '<secret key>'
$env:QA_SEED_PASSWORD = '<mat khau QA>'
npm run seed:cloud -- --yes
```

Script tạo các tài khoản hư cấu `qa.patient.a@…`, `qa.patient.b@…`, `qa.reception@…`, `qa.doctor@…`, `qa.admin@…` (mặc định domain `example.com`), gán role trong `portal_profiles` và liên kết `bs-lan` với tài khoản doctor. Chạy lại an toàn: user đã tồn tại sẽ được cập nhật role. `--yes` là bắt buộc để tránh chạy nhầm project; chỉ dùng cho project QA, không dùng cho production.

Kiểm tra hosted:

```powershell
$env:QA_SEED_PASSWORD = '<mat khau QA>'
npm run verify:cloud              # chỉ đọc
npm run verify:cloud -- --write   # tạo thêm một yêu cầu QA để kiểm tra cách ly
```

Kết quả in ra dạng PASS/FAIL và JSON; không chứa token hay mật khẩu. `--write` để lại một yêu cầu `pending` trong project, cần dọn theo runbook trước khi bàn giao.

## 3. Cấu hình frontend

Sao chép `apps/web/.env.example` thành `apps/web/.env.local` rồi điền:

```dotenv
VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLIC_PUBLISHABLE_KEY
```

Publishable key hoặc legacy anon key là cấu hình public. Không điền secret/service_role key; frontend có kiểm tra từ chối các loại khóa này. `.env.local` được Git bỏ qua.

Khởi động lại `npm run dev` sau khi đổi cấu hình. Nếu đã cấu hình nhưng lỗi kết nối/schema, giao diện báo lỗi, không tự chuyển sang fixture rồi giả lập đồng bộ.

## 4. Cấu hình Auth

Trong Supabase Auth, cấu hình Site URL và Redirect URLs cho địa chỉ nhóm sử dụng, ví dụ:

- `http://127.0.0.1:5173`
- `http://127.0.0.1:5173/tong-quan`
- `http://127.0.0.1:5173/dat-lai-mat-khau`
- Thêm các URL HTTPS tương ứng khi deploy.

Đăng ký qua `/dang-ky`. Tài khoản mới luôn có vai trò patient, bất kể role gửi trong metadata. Nếu bật xác nhận email, hoàn tất xác nhận trước khi đăng nhập. Khôi phục mật khẩu dùng email/redirect của Supabase Auth; cần kiểm tra email đến hộp nhận thực tế.

Nếu tạo Auth user trước khi áp dụng migration, cần bổ sung hàng `portal_profiles` cho user đó trong SQL Editor; trigger chỉ tự tạo profile cho user mới sau migration.

## 5. Cấp quản trị viên đầu tiên

Đăng ký và xác nhận tài khoản trưởng nhóm, sau đó người quản lý project chạy SQL bên dưới, thay email ví dụ:

```sql
update public.portal_profiles
set role = 'admin'
where id = (
  select id from auth.users
  where email = 'email-truong-nhom@example.com'
);
```

Đăng nhập lại; mở **Quản lý → Tài khoản & quyền** để cấp reception/doctor/admin cho các tài khoản khác đã đăng ký. RPC ngăn hạ quyền quản trị viên cuối cùng và chặn thay đổi dựa trên vai trò cũ.

Để bác sĩ thấy đúng lịch: cấp doctor cho tài khoản → sao chép UUID từ trang tài khoản → mở **Quản lý bác sĩ**, nhập UUID vào trường **ID tài khoản bác sĩ Supabase** của hồ sơ tương ứng. Khi chưa liên kết, bác sĩ chưa có lịch được phân công.

## 6. Realtime và chỉnh sửa dùng chung

Migration 004 thêm `portal_profiles`, `portal_catalog`, `portal_requests`, `portal_entries` vào publication `supabase_realtime` nếu publication đã có. Kiểm tra Realtime được bật cho các bảng này trên project.

Ứng dụng subscribe Postgres Changes và đọc lại dữ liệu theo RLS. Danh mục/đặt lịch/chat/hồ sơ được làm mới khi có thay đổi được phép xem. Trạng thái footer phân biệt đang kết nối/đã kết nối/lỗi; chỉ báo đã kết nối khi subscription trả SUBSCRIBED.

Realtime là cơ chế nhận thay đổi; revision, khóa idempotency, transaction và unique index mới bảo vệ thao tác ghi. Ghi bằng revision cũ bị từ chối; người dùng cần xem bản mới rồi quyết định lại. Giới hạn kết nối/quota phụ thuộc project Supabase đang dùng.

## 7. Ma trận quyền

| Dữ liệu | Quyền |
|---|---|
| Danh mục công khai | Người dùng đọc danh mục đang mở; quản trị thay đổi qua RPC |
| Yêu cầu đặt lịch | Người bệnh xem yêu cầu của mình; lễ tân/quản trị xử lý; bác sĩ chỉ xem lịch được phân công |
| Gia đình/thuốc/tùy chọn | Theo chủ tài khoản |
| Phiếu khám/kết quả | Người bệnh đọc của mình; bác sĩ được phân công hoặc quản trị ghi; phiếu khám cần đã tiếp đón và bắt đầu khám |
| Chat | Chỉ người gửi và người nhận đọc; không ghi đè tin đã gửi |
| Tệp kết quả | Bucket private; quyền đọc gắn hồ sơ được phép xem; upload PDF/PNG/JPG tối đa 2MB bởi bác sĩ/quản trị |
| Đánh giá | Người đã có phiếu khám gửi; quản trị duyệt; người dùng đọc đánh giá đã công bố |
| Thanh toán tại cơ sở | Lưu lựa chọn unpaid; client không tự đặt PAID |
| Vai trò | Quản trị cấp qua RPC; người dùng không tự sửa role hoặc cấp quyền bằng metadata |

Các bảng nghiệp vụ không cấp INSERT/UPDATE/DELETE trực tiếp cho client; thao tác đi qua RPC có kiểm tra quyền. Không ghi một JSON toàn bộ phòng khám rồi cho tất cả tài khoản ghi đè.

## 8. Kiểm chứng trên project thật trước khi báo hoàn tất

Dùng tài khoản kiểm thử và dữ liệu giả:
1. Hai trình duyệt/tài khoản quản trị cùng mở một danh mục. Sửa ở máy A; kiểm tra máy B nhận thay đổi. Thử lưu modal đang giữ revision cũ: phải báo conflict.
2. Người bệnh A đặt lịch; lễ tân B nhận yêu cầu mà không tải lại thủ công. Đổi giờ → người bệnh phản hồi → lễ tân xác nhận.
3. Hai người bệnh cùng yêu cầu một slot, hai lượt lễ tân chốt cạnh tranh: database chỉ cho một lịch confirmed.
4. Tiếp đón đúng ngày, gọi vào khám, bác sĩ lưu phiếu/kết quả. Người bệnh xem được; tài khoản không liên quan không xem được.
5. Chat hai chiều giữa hai tài khoản; người thứ ba không đọc được tin.
6. Tải tệp xét nghiệm; URL riêng tư chỉ mở được theo quyền. Kiểm tra đăng xuất/đổi tài khoản xóa dữ liệu người trước khỏi giao diện.
7. Kiểm tra đăng ký/xác nhận email/khôi phục mật khẩu và cấu hình redirect trên địa chỉ deploy.

`npm run test:db` kiểm tra SQL/RLS bằng PostgreSQL PGlite với Auth/Storage giả lập ngữ cảnh. Kết quả này chưa kiểm chứng dịch vụ hosted, WebSocket Realtime, email hoặc tải đồng thời nhiều kết nối.

`npm run test:e2e` luôn chạy ở chế độ fixture: Playwright khởi động Vite với các biến `VITE_SUPABASE_*` và `NEXT_PUBLIC_SUPABASE_*` được ứng dụng sử dụng để trống, kể cả khi `apps/web/.env.local` đang trỏ project hosted. Dùng `npm run verify:cloud` cho kiểm tra hosted; không dùng test browser fixture làm bằng chứng cloud.

## 9. Dọn dữ liệu QA trước khi bàn giao

Không dùng `supabase db reset` trên project hosted đang có dữ liệu cần giữ. Để dọn dữ liệu kiểm thử do `seed:cloud` và `verify:cloud -- --write` tạo ra, người giữ dashboard chạy SQL sau trong SQL Editor (kiểm tra trước `select` để tránh xóa nhầm dữ liệu thật):

```sql
-- 1. Xóa dữ liệu phát sinh của các tài khoản QA (thay domain nếu khác example.com)
with qa_users as (
  select id from auth.users
  where email like 'qa.%@example.com'
)
delete from public.portal_entries
where owner_id in (select id from qa_users)
   or peer_id in (select id from qa_users);

with qa_users as (
  select id from auth.users
  where email like 'qa.%@example.com'
)
delete from public.portal_requests
where owner_id in (select id from qa_users);

with qa_users as (
  select id from auth.users
  where email like 'qa.%@example.com'
)
delete from public.portal_operations
where actor_id in (select id from qa_users);

-- 2. Gỡ liên kết userId khỏi catalog nếu cần thay bằng bác sĩ thật
update public.portal_catalog
set data = data - 'userId',
    revision = revision + 1
where id = 'bs-lan'
  and data->>'userId' in (select id::text from auth.users where email = 'qa.doctor@example.com');
```

Nếu có tệp QA trong bucket `medical-documents`, xóa trực tiếp trong **Storage → medical-documents** theo prefix UUID của tài khoản QA. Sau khi dọn xong, có thể xóa các user `qa.*@example.com` trong **Authentication → Users** nếu không còn dùng cho QA.

Nguồn kỹ thuật: [Auth](https://supabase.com/docs/guides/auth), [RLS](https://supabase.com/docs/guides/database/postgres/row-level-security), [Postgres Changes](https://supabase.com/docs/guides/realtime/postgres-changes), [Database Functions](https://supabase.com/docs/guides/database/functions).

## Kiểm thử script cloud trước khi chạy hosted

`npm run test:cloud-scripts` chạy 12 ca hồi quy với HTTP stub; không kết nối Supabase thật. Các ca bao phủ scope phiên, chế độ chỉ đọc, lỗi quyền/cleanup, trạng thái bucket, public key và xung đột revision khi seed.

- `verify:cloud` mặc định chỉ đọc dữ liệu nghiệp vụ; vẫn đăng nhập/đăng xuất tài khoản QA.
- Chỉ `--write` mới tạo yêu cầu, thử hủy chéo và upload. Yêu cầu QA vừa tạo được hủy khi kết thúc, giữ lịch sử; lỗi dọn tệp được báo FAIL.
- `probe:cloud` báo `bucketReady: null`, `storageState: unknown` khi không đủ quyền đọc metadata bucket. Kết quả này chưa xác nhận Storage sẵn sàng.

Kết quả stub/local không thay cho Auth, Realtime, Storage và RLS trên project hosted.

## Migration sửa lỗi runtime và phục hồi tệp

`migrations/202612090006_runtime_integrity.sql` bổ sung index một self profile/owner, trigger bảo vệ lịch sử thuốc/dose và kiểm tra slot theo giờ Asia/Ho_Chi_Minh/cơ sở hoạt động. Migration kiểm tra self trùng trước khi tạo index; nếu thất bại, phải đối chiếu ID và nghiệp vụ, không tự xóa/gộp hồ sơ.

Project nhóm đã áp dụng 006 qua SQL Editor và ghi ledger cùng transaction. Trước khi chạy ở môi trường khác, kiểm tra `supabase migration list --remote` và schema; không chạy lại DDL đã áp dụng. Nếu migration ledger chưa có nhưng schema đã thay đổi, xác minh từng đối tượng trước khi dùng repair.

Khi lưu lab mất phản hồi, UI đối soát entry theo filePath: đã có lab thì giữ tệp và tải lại dữ liệu; chưa có thì thử dọn. Lỗi đối soát/dọn giữ trạng thái cần phục hồi và nút Kiểm tra lại tệp, không báo đã dọn thành công. Storage vẫn private.

[Biên bản sửa và kiểm chứng hosted](../docs/team/VIBE-CODING-WEB-SUPABASE.md#kết-quả-sau-sửa). Tệp test, mật khẩu và khóa quản trị không đưa vào repository.


## Migration 007: kiểm tra toàn bộ giao diện và dữ liệu

202612090007_full_audit_fixes.sql đã được áp dụng lên project nhóm và ghi ledger trong cùng transaction. Migration bổ sung cập nhật profile từng phần, kiểm tra ngày sinh và dữ liệu thuốc ở server, unique index cho owner/favoriteDoctorId.

- Preference bác sĩ trùng được xử lý xác định theo revision giảm dần, created_at giảm dần rồi ID giảm dần. Một dòng giữ vai trò chính; các dòng còn lại giữ payload trong supersededFavorite.originalData, kèm canonicalId. Không xóa bản ghi hay mất nội dung trước đó.
- Profile chỉ sửa trường được truyền; metadata merge theo key, không tự thay role. Ngày sinh trống được phép; ngày sai hoặc tương lai bị từ chối.
- Medicine bắt buộc tên, người sử dụng, liều ghi theo đơn, hướng dẫn và giờ 24h hợp lệ; hạn dùng trống hoặc ngày ISO hợp lệ. Stock dùng số nguyên không âm theo input hiện có, không quy đổi hoặc đề xuất liều.
- Validation áp dụng cho lần ghi mới/sửa tiếp theo; không tự điền thông tin thuốc còn thiếu của dữ liệu cũ.
- Public probe trả unknown khi API che giấu bucket private bằng 400/404. Cần kiểm tra thật bằng verify:cloud --write; lỗi 500 vẫn khiến kiểm tra thất bại.

[Báo cáo sau sửa](../docs/implementation/evidence/2026-12-09/full-audit-fix-verification/index.html). Không chạy lại migration đã có trong ledger.


## Migration 008: ngày bắt buộc và liên kết đặt lịch

202612090008_required_patient_dates.sql đã được áp dụng lên hosted và ghi ledger trong cùng transaction. Kiểm tra trước khi áp dụng không có family/dose sai ngày. Migration không sửa ngày sinh hoặc ngày lịch sử của bất kỳ bản ghi cũ nào.

- Family.birthDate và dose.date bắt buộc là chuỗi YYYY-MM-DD biểu diễn ngày thật, từ 0001-01-01 đến ngày hiện tại tại Việt Nam.
- Kiểm tra áp dụng cho insert/update; ngày thiếu, null, trống, không đúng ISO, không tồn tại hoặc tương lai bị từ chối. Unique dose theo owner/medicine/date và bảo vệ lịch sử của migration 006 được giữ.
- Nếu dữ liệu cũ không đạt, transaction dừng và rollback cả schema/ledger; cần đối chiếu nguồn dữ liệu, không tự đoán ngày hoặc xóa lịch sử.
- Ngày sinh trong profile tài khoản vẫn có thể trống theo hợp đồng 007; ngày sinh trong hồ sơ thành viên family là bắt buộc theo form.
- URL đặt lịch có doctor/member sai, trống, không còn hoạt động hoặc ngoài quyền sở hữu hiển thị lỗi rõ và yêu cầu chọn lại. Không tự đổi bác sĩ hoặc chuyển hồ sơ sai thành đặt cho chính mình.

[Báo cáo kiểm chứng sau sửa lần 2](../docs/implementation/evidence/2026-12-09/round-02-fix-verification/index.html).

## Advisor hardening: migration thứ 9
20261220092556_advisor_hardening đã áp dụng hosted. 12 implementation RPC chuyển portal_private; facade public SECURITY INVOKER giữ hợp đồng FE. Không expose portal_private qua Data API. Profile policy dùng initplan, audit deny explicit và FK request_id có index.
[Bằng chứng và cảnh báo còn lại](../docs/implementation/evidence/advisor-hardening/README.md). 124 SQL/RLS local và 17 hosted read-only đạt; không suy ra hosted mutation/UAT. Gói Free chưa bật được leaked password protection; giữ 3 index có mục đích dù thống kê unused.
Migration sau này sửa implementation portal_private, không ghi đè facade bằng SECURITY DEFINER. Không sửa migration đã áp dụng hoặc repair ledger để giả đồng bộ.
