# MOCK_ENDPOINTS — Frontend chuyên môn, quản trị (TV2)

Nhánh: `member-02-clinical-web`. Phạm vi: [member-02-clinical-web.md](../team/members/member-02-clinical-web.md).

Mọi chỗ màn lễ tân / bác sĩ / quản trị cần backend đều đi qua **một file adapter duy nhất**:
[apps/web/src/portal/staffApi.ts](../../apps/web/src/portal/staffApi.ts). Màn hình không gọi thẳng `supabase.rpc`, `supabase.storage` hay `localStorage`.

Mỗi hàm có hai nhánh:

- **Cloud** (`supabase` khác `null`, tức có `VITE_SUPABASE_URL` + `VITE_SUPABASE_PUBLISHABLE_KEY`): gọi RPC/Storage thật trong `supabase/migrations`.
- **Mock** (chưa cấu hình Supabase): mô phỏng trên trình duyệt, đánh dấu `// MOCK:` trong code. Cờ `isMockBackend` để màn hình ghi rõ "dữ liệu mẫu / mô phỏng".

Khi TV3 hoàn thành và kiểm chứng backend thì **chỉ sửa trong `staffApi.ts`**: xoá nhánh mock hoặc đổi tên RPC. Không phải sửa màn hình.

> Không sửa `PortalProvider.tsx`, `domain/model.ts`, `portal/types.ts`, `lib/supabase.ts` hay `supabase/` vì đó là phần của TV3. Chế độ cục bộ trong `PortalProvider` (run/saveEntry/saveCatalog khi không có Supabase) là fallback của TV3, **không** phải mock do TV2 thêm.

## Bảng mock

| # | Hàm trong `staffApi.ts` | Màn dùng (task) | Nhánh cloud (đích thay thế) | Mock đang làm gì | Trạng thái backend |
|---|---|---|---|---|---|
| M1 | `listAccounts(actorRole)` | Tài khoản & quyền (FE2-10), kiểm tra UID bác sĩ (FE2-09) | `rpc('portal_admin_users')` | Đọc danh sách 10 tài khoản mẫu ở `localStorage['antam.mock.accounts.v1']`. Nếu không phải admin thì ném `Administrator authorization required`. | RPC đã có trong `202612040005_admin_users.sql`; **chưa kiểm chứng trên hosted** (BE-04/07). |
| M2 | `setAccountRole(actorRole, targetId, newRole, expectedRole)` | Tài khoản & quyền (FE2-10) | `rpc('portal_set_role', { target_id, new_role, expected_role })` | Mô phỏng ba luật của server: chỉ admin; `expected_role` lệch thì `Role changed; reload before updating` (stale); không hạ admin cuối. Chỉ đổi dữ liệu mẫu, **không** đổi vai trò của phiên xem thử (`switchRole` của TV3). | RPC đã có; chưa kiểm chứng hosted. |
| M3 | `listDoctorAccounts(actorRole)` | Quản lý bác sĩ (FE2-09): kiểm tra UID có vai trò bác sĩ và chưa gắn hồ sơ khác | Hiện lọc kết quả `portal_admin_users` theo `role = 'doctor'` | Lọc danh sách mẫu M1. | **Đề xuất TV3:** cân nhắc RPC riêng `portal_doctor_accounts()` nếu không muốn trả toàn bộ profile. Server vẫn chặn ở `portal_save_catalog` (`Doctor account is not authorized`). |
| M4 | `checkInRequest(saveEntry, request, entries)` | Quầy tiếp đón (FE2-06) | `portal_save_entry` với `kind = 'checkin'`. Client **không gửi** `queueNumber`; server khoá theo ngày và tự cấp số. | Tự tính `max(queueNumber của ngày) + 1` rồi lưu qua fallback cục bộ của `PortalProvider`. | Logic cấp số đã có trong `202612040003_entities.sql`; cần BE-06/11 thử hai quầy cùng lúc trên hosted. |
| M5 | `uploadLabFile(ownerId, file, onProgress)` | Phiếu khám: thêm kết quả (FE2-08) | `storage.from('medical-documents').upload(ownerId/uuid.ext, { upsert: false })`. supabase-js không báo % nên UI hiện theo giai đoạn (tải lên → lưu → dọn). | Đọc tệp thành data URL (có % từ `FileReader`) và trả `filePath = 'mock://…'`. | Bucket/policy thuộc BE-08, **chưa kiểm chứng**. Server từ chối `fileData` khác rỗng ở cloud nên mock không thể lọt lên cloud. |
| M6 | `removeLabFile(filePath)` | FE2-08: dọn tệp khi lưu metadata thất bại | `storage.from('medical-documents').remove([path])` | Không làm gì (dữ liệu nằm trong JSON cục bộ). | Cần BE-08 xác nhận policy cho phép người upload xoá tệp chưa gắn. |
| M7 | `openLabFile(entry)` | Phiếu khám, chi tiết người bệnh (FE2-05/08) | `storage.createSignedUrl(path, 60)`: liên kết tạm 60 giây | Trả data URL đã lưu cục bộ. | Cần BE-08 thử: owner, bác sĩ được phân công đọc được; lễ tân và người khác bị từ chối; URL hết hạn. |

## Không phải mock nhưng cần TV3 xác nhận

| Điểm | Hiện tại | Cần gì |
|---|---|---|
| Dashboard / Báo cáo (FE2-11) | Tính phía client từ `db.requests` và `entries` đang tải (`reportSummary` trong `staffFilters.ts`), lọc theo ngày khám, có tuỳ chọn loại yêu cầu mẫu (`source = 'fixture'`). | Nếu dữ liệu lớn hoặc RLS không trả đủ cho admin, đề xuất RPC `portal_report_summary(from date, to date)` trả về đúng các trường `total`, `byStatus`, `byDoctor`, `checkedIn`, `records`. |
| Chốt / đề nghị / huỷ (FE2-04) | Gọi `run()` → `portal_command`. UI khoá nút khi đang lưu, chỉ báo thành công sau khi có kết quả, phát hiện revision đổi (stale) để buộc xem lại. | BE-05/11 thử hai lễ tân chốt cùng slot trên hosted. |
| Lưu phiếu khám (FE2-07) | `saveEntry('record', …, old)` kèm revision; `requestId` lấy từ phiếu đã lưu (không đổi được). | BE-06 xác nhận lưu phiếu và hoàn tất hàng chờ trong cùng transaction (đã có trong migration, chưa kiểm chứng hosted). |
| Fallback cục bộ của `PortalProvider` | `saveCatalog` cục bộ không kiểm tra UID bác sĩ; `saveEntry('review')` cục bộ không kiểm tra vai trò. UI đã kiểm tra trước, server có kiểm tra. | TV3 quyết định có cần bổ sung vào fallback cục bộ không (BE-01). |

## Cách thử các mock

1. `npm run dev` (không đặt biến Supabase), mở `/cai-dat` rồi đổi vai trò ở "công cụ phát triển".
2. **M1/M2:** vai trò Quản trị → `/quan-ly/tai-khoan`. Đổi "Tài khoản mới đăng ký (mẫu)" sang Lễ tân; thử hạ "Quản trị viên (mẫu)" (bị khoá vì là admin cuối).
3. **M3:** `/quan-ly/bac-si` → sửa bác sĩ, nhập UID `mock-new-user` → bị chặn; nhập `doctor-minh` cho bác sĩ khác → báo đã liên kết.
4. **M4:** vai trò Lễ tân → chốt một yêu cầu của hôm nay → `/quan-ly/tiep-don` → nhập mã → nhận số.
5. **M5–M7:** vai trò Bác sĩ (BS. Lan) → `/chuyen-mon/ho-so?request=<mã>` → "Thêm kết quả xét nghiệm" → chọn PNG/PDF ≤ 2MB → "Mở tệp".
6. Xoá dữ liệu mẫu tài khoản: `localStorage.removeItem('antam.mock.accounts.v1')`.

## Thay mock bằng backend thật (checklist cho lúc ghép)

- [ ] Cấu hình `.env` theo `apps/web/.env.example` (không dùng secret/service_role).
- [ ] Đăng nhập bằng tài khoản admin thật → `/quan-ly/tai-khoan` hiển thị danh sách từ `portal_admin_users` (banner "tài khoản mẫu" tự ẩn).
- [ ] Xoá các nhánh `// MOCK:` trong `staffApi.ts` khi nhóm không còn cần chế độ cục bộ.
- [ ] Chạy lại `npm test` và `npm run test:e2e`. Test e2e hiện chạy ở chế độ cục bộ, nên cần thêm kịch bản cloud riêng (BE-14).
