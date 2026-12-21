# Hợp đồng dữ liệu Supabase — Healthcare Portal

Tài liệu này là đầu ra của **BE-01**. Mọi thay đổi enum, field, RPC, quyền hoặc lỗi phải cập nhật file này và có PR được TV1/TV2 xem trước khi merge.

Trạng thái: hợp đồng đối chiếu mã hiện có; migrations 001–008 có bằng chứng hosted trong [CURRENT-STATE](../course/CURRENT-STATE.md). Không đồng nghĩa mọi AC đã nghiệm thu. Bằng chứng cloud nằm ở `docs/implementation/evidence/`.

## 1. Bảng và khóa

| Bảng | Khóa | Chủ sở hữu | Ghi chú |
|---|---|---|---|
| `portal_profiles` | `id uuid` = `auth.users.id` | Auth | Trigger tạo profile khi có user mới; role mặc định `patient` |
| `portal_catalog` | `id text` ổn định | TV3/admin | `doctor`, `facility`, `service`; `revision` bắt đầu 1 |
| `portal_requests` | `id text` dạng `YC-…` | patient tạo | `owner_id`, `submission_id`; status/revision sinh từ `data` |
| `portal_entries` | `id uuid` | theo kind | `family`, `medicine`, `dose`, `record`, `lab`, `checkin`, `message`, `preference`, `payment`, `review` |
| `portal_operations` | `(actor_id, operation_id)` | hệ thống | Khóa idempotency của `portal_command` |

`portal_requests` có các cột sinh để index/constraint: `status`, `doctor_id`, `appointment_date`, `confirmed_time`, `revision`, `submission_id`.

## 2. Enum

```text
role:            patient | reception | doctor | admin
request status:  pending | reschedule | reschedule_accepted | reschedule_declined | confirmed | cancelled
catalog kind:    doctor | facility | service
entry kind:      family | record | lab | medicine | dose | message | review | checkin | preference | payment
event role:      patient | staff
```

`revision` là số nguyên dương; `jsonb_array_length(events) = revision` với request. Entry cũng tăng `revision` mỗi lần sửa.

## 3. RPC

| RPC | Tham số | Trả về | Quyền |
|---|---|---|---|
| `portal_command` | `command jsonb` | `jsonb` request data | authenticated; rule theo `type` |
| `portal_save_catalog` | `item jsonb` | `void` | admin |
| `portal_save_entry` | `entity jsonb` | `jsonb` entry | authenticated; rule theo kind |
| `portal_delete_entry` | `entry_id uuid, expected_revision integer` | `void` | owner; chỉ `family`/`medicine` |
| `portal_contacts` | — | `jsonb` array `{id,display_name,role}` | authenticated |
| `portal_update_profile` | `profile_data jsonb` | `void` | authenticated; chỉ profile của mình |
| `portal_admin_users` | — | `jsonb` array | admin |
| `portal_set_role` | `target_id uuid, new_role text, expected_role text` | `void` | admin |
| `portal_slots` | — | `text[]` | Migration chưa REVOKE EXECUTE từ PUBLIC; kiểm tra ACL trên hosted |
| `portal_available` | `doctor text, day text, slot text` | `boolean` | **chưa grant** cho client |

Frontend hiện không gọi trực tiếp `portal_slots`/`portal_available`; hai function được dùng trong RPC. Nếu FE cần gọi trực tiếp, phải thêm grant bằng migration mới và thông báo TV1/TV2.

### 3.1. `portal_command`

```ts
type Command =
  | { type: 'create'; operationId: string; submissionId: string; input: BookingInput }
  | { type: 'confirm'; operationId: string; id: string; revision: number }
  | { type: 'cancel'; operationId: string; id: string; revision: number; reason: string }
  | { type: 'propose'; operationId: string; id: string; revision: number; time: string; reason: string }
  | { type: 'respond'; operationId: string; id: string; revision: number; proposalId: string; accept: boolean };
```

`BookingInput` tối thiểu: `doctorId`, `date` (`YYYY-MM-DD`), `requestedTime`, `contactName`, `patientName`, `phone`, `note?`, `patientProfileId?`.

- `create`: chỉ patient; kiểm tra `patientProfileId` là entry `family` của chính mình; kiểm tra slot; tạo `pending`, revision 1.
- `confirm`: reception/admin; trạng thái trước `pending|reschedule_accepted|reschedule_declined`; slot phải còn trống.
- `propose`: reception/admin; không chồng vòng đang chờ; lưu `proposalId`.
- `respond`: đúng owner + patient; `proposalId` phải khớp; `accept` boolean.
- `cancel`: owner hoặc reception/admin; cấm quá khứ/đã check-in/đã có record.

**Idempotency:** cùng `operationId` + cùng payload trả request hiện hành; khác payload bị chặn. `submissionId` chống tạo trùng khi form retry.

#### Ma trận lệnh và kết quả (`portal_command`)

| `type` | Role được phép | Trạng thái trước | Kiểm tra server chính | Trạng thái sau & tác dụng phụ |
|---|---|---|---|---|
| `create` | `patient` | — | `patientProfileId` là `family` của `actor`; `portal_available(...)`; kiểm tra `submissionId` | `pending`, `revision = 1`, sinh `YC-...`, ghi `portal_operations` |
| `confirm` | `reception`, `admin` | `pending`, `reschedule_accepted`, `reschedule_declined` | Khớp `revision`; `slot` (`proposal.time` nếu `reschedule_accepted`, ngược lại `requestedTime`) còn trống; unique index `portal_one_confirmed_slot` | `confirmed`, gán `confirmedTime`, `revision + 1` |
| `propose` | `reception`, `admin` | `pending`, `reschedule_declined` (hoặc `reschedule_accepted` nếu slot cũ vừa bị chiếm) | Khớp `revision`; `time` mới khác giờ hiện tại, `reason` không rỗng, `portal_available(...)` đúng | `reschedule`, sinh `proposal.id`, `revision + 1` |
| `respond` | `patient` (đúng `owner_id`) | `reschedule` | Khớp `revision`; `proposalId` khớp `proposal.id`; `accept` là boolean | `reschedule_accepted` hoặc `reschedule_declined` (không tự `confirmed`), `revision + 1` |
| `cancel` | `patient` (đúng `owner_id`), `reception`, `admin` | khác `cancelled` | Khớp `revision`; `reason` không rỗng; ngày khám ≥ hôm nay (`Asia/Ho_Chi_Minh`); chưa có `checkin`/`record` | `cancelled`, xóa `confirmedTime`, `revision + 1` |

### 3.2. `portal_save_entry`

```ts
type EntryInput = {
  id: string;           // UUID do client tạo; giữ nguyên khi sửa
  kind: EntryKind;
  peerId?: string;      // UUID người nhận; bắt buộc khi kind = message
  revision: number;     // 0 khi tạo
  data: Record<string, unknown>;
};
```

Server tự gán `owner_id` cho `record`, `lab`, `checkin`, `payment`; không nhận owner từ client.

#### Bảng rule theo `kind` (`portal_save_entry` / `portal_delete_entry`)

| `kind` | Ai được ghi | Kiểm tra & ràng buộc server | Xóa qua `portal_delete_entry` |
|---|---|---|---|
| `family` | `patient` (`owner = actor`) | `name` 1–120 ký tự; `birthDate <= hôm nay` (`Asia/Ho_Chi_Minh`) | Có (chủ sở hữu + khớp `revision`) |
| `medicine` | `patient` (`owner = actor`) | `name`, `instruction` không rỗng; `stock >= 0` | Có (chủ sở hữu + khớp `revision`) |
| `dose` | `patient` (`owner = actor`) | `medicineId` thuộc `actor`; `date <= hôm nay`; `taken` boolean; unique `portal_one_dose_per_day` | Không |
| `preference` | Mọi role (`owner = actor`) | Chỉ sửa preference của chính `actor` | Không |
| `message` | Mọi role (`owner = actor`) | Không sửa sau khi gửi; `peerId != actor` và nằm trong `portal_contacts()`; `body` 1–4000; server gán `senderName`/`peerName` | Không |
| `review` | `patient` (tạo), `admin` (duyệt) | `patient` phải đã có `record` với `doctorId`; `rating` 1–5; `body` 1–4000; `patient` luôn bị ép `approved = false` | Không |
| `checkin` | `reception`, `admin`, `doctor` (được phân công) | Lịch `confirmed` đúng ngày hôm nay; advisory lock + `queueNumber` server cấp; unique `portal_one_checkin_per_request` & `portal_one_queue_number`; chuyển `waiting -> examining` | Không |
| `record` | `admin`, `doctor` (được phân công) | Lịch `confirmed`; đã có `checkin` (`examining`/`completed`); bắt buộc `title`, `complaint`, `assessment`, `plan`; cùng transaction cập nhật `checkin` thành `completed`; không đổi `requestId` | Không |
| `lab` | `admin`, `doctor` (được phân công) | Lịch `confirmed`; `title` không rỗng; cấm `fileData`; `filePath` phải bắt đầu bằng `<actor>/`; không đổi `requestId` | Không |
| `payment` | `patient` (đúng `owner_id` của lịch) | Lịch chưa `cancelled`; server ép `method = 'at_clinic'`, `status = 'unpaid'`; unique `portal_one_payment_per_request` | Không |

## 4. Lỗi và cách map

| Thông điệp server | Ngữ cảnh | UI |
|---|---|---|
| `Authentication required` | thiếu phiên | yêu cầu đăng nhập |
| `Staff authorization required` | patient gọi lệnh staff | ẩn/khóa thao tác |
| `Only the booking owner can respond` | respond sai owner | không cho phản hồi |
| `Invalid confirmation state` | confirm sai vòng | reload |
| `The selected slot is unavailable` | create slot đã kín | chọn giờ khác |
| `Slot is no longer available; propose another time` | confirm thua race | reload, đề nghị giờ |
| `Stale revision; reload before retrying` | revision cũ | reload trước khi lưu |
| `Idempotency key reused with different content` | retry đổi payload | không retry mù |
| `Submission key reused with different content` | form đổi nội dung | tạo submission mới |
| `Entity revision conflict` / `Catalog revision conflict` | sửa entry/catalog cũ | reload |
| `Cannot demote the last administrator` | hạ admin cuối | chặn |
| `Do not store file contents in database JSON` | lab có `fileData` | chỉ lưu `filePath` |
| `File ownership mismatch` | path không bắt đầu bằng UID | upload lại |
| `A matching entry already exists; reload the latest data.` | unique index | reload |

Không đổi chuỗi lỗi tùy tiện: `apps/web/src/portal/staffApi.ts` đang map theo nội dung.

## 5. Quyền sở hữu và liên kết

- `owner_id` luôn là `auth.uid()` hoặc owner của lịch; client không được gửi owner.
- `patientProfileId` trong booking phải là entry `family` của chính người đặt.
- Doctor được liên kết bằng `portal_catalog.data->>'userId'` (UUID tài khoản). Chỉ admin sửa catalog.
- `record`, `lab`, `checkin`, `payment` gắn với `requestId`; không đổi `requestId` sau khi tạo.
- Reception **không** đọc `record`/`lab`; chỉ patient sở hữu, admin, và doctor được phân công.
- Message chỉ owner/peer đọc; không sửa sau khi gửi.

## 6. Ràng buộc và index

| Index | Bảo vệ |
|---|---|
| `portal_one_confirmed_slot` | một `confirmed` cho `doctor_id + date + confirmed_time` |
| `portal_one_checkin_per_request` | một check-in/lịch |
| `portal_one_queue_number` | không trùng số queue trong ngày |
| `portal_one_record_per_request` | một phiếu khám/lịch |
| `portal_one_payment_per_request` | một lựa chọn thanh toán/lịch |
| `portal_one_dose_per_day` | không trùng thuốc/ngày |
| `unique(owner_id, submission_id)` | chống tạo trùng request |

Pending **không** khóa slot; chỉ `confirmed` khóa. Đây là điểm cần TV1/TV2 xác nhận (xem mục 9).

## 7. Realtime

Publication `supabase_realtime` gồm: `portal_profiles`, `portal_catalog`, `portal_requests`, `portal_entries`.

- Client merge theo `id` + `revision`; bỏ qua bản cũ.
- Chỉ báo “live” sau khi subscription `SUBSCRIBED`.
- Lỗi cloud không fallback sang fixture.

## 8. Storage

- Bucket `medical-documents`: private, tối đa 2 MB, chỉ `application/pdf`, `image/png`, `image/jpeg`.
- Path: `<auth.uid()>/<file>`.
- Upload: doctor/admin.
- Read: chủ folder hoặc người có quyền đọc entry `lab` (gồm patient sở hữu hồ sơ, doctor được phân công, admin).
- Không lưu nội dung tệp vào `data`; chỉ `filePath`.
- Signed URL ngắn hạn; không public bucket để “sửa lỗi”.

## 9. Câu hỏi cần chốt

| # | Câu hỏi | Owner | Ảnh hưởng |
|---|---|---|---|
| 1 | Pending không khóa slot có đúng nghiệp vụ? | TV3 + TV1/TV2 | nhiều yêu cầu có thể chờ cùng giờ |
| 2 | `reschedule_accepted` không tự `confirmed` | TV3 + TV2 | reception phải chốt lại |
| 3 | Reception có được đọc `record`/`lab`? | TV3 + TV2 | hiện deny |
| 4 | Patient được mở chat với doctor khi chưa có lịch? | TV3 + TV1 | `portal_contacts` hiện cho phép |
| 5 | Có grant `portal_slots`/`portal_available` cho client? | TV3 + TV1 | hiện FE tính local |
| 6 | Ai được đổi `userId` bác sĩ? | TV3 | hiện chỉ admin qua RPC |

## 10. Quy trình thay đổi

1. Tạo migration mới, không sửa migration đã áp dụng.
2. Cập nhật file này + test `apps/web/scripts/test-database.mjs` (hoặc test mới).
3. PR gắn nhãn `contract`; tag TV1/TV2; ghi rõ field/enum/RPC bị ảnh hưởng.
4. Chỉ merge khi hai FE xác nhận hoặc có người đại diện.


## Ràng buộc sau migration 006

- Một family Bản thân/owner bằng unique index, gồm thao tác tạo/sửa cạnh tranh.
- Không xóa medicine có dose; dose không đổi medicineId/date/owner; khóa parent chống race tạo dose/xóa thuốc.
- portal_available chặn giờ hôm nay đã qua theo Asia/Ho_Chi_Minh và cơ sở inactive/missing. Lịch sử lịch cũ được giữ.
- Storage SDK cleanup error phải được xử lý; mất phản hồi lưu cần đối soát lab trước khi dọn tệp, không public bucket.


## Ràng buộc sau migration 007

- portal_update_profile(profile_data) nhận cập nhật từng phần: key vắng mặt giữ giá trị cũ; metadata merge theo key, không nhận null/array thay object. displayName được truyền phải không rỗng sau trim. Ngày sinh phải là ngày ISO hợp lệ không ở tương lai, hoặc chuỗi trống.
- Preference có favoriteDoctorId phải trỏ bác sĩ tồn tại, saved là boolean; duy nhất theo owner + doctor. Revision conflict hoặc unique conflict yêu cầu tải lại, không tạo preference thứ hai để lách xung đột.
- Favorite trùng trước migration được lưu vết payload trong supersededFavorite.originalData; dòng chính chọn theo revision/created_at/ID giảm dần. Client bỏ qua favorite lưu vết vì không còn key favoriteDoctorId ở cấp ngoài.
- Trigger medicine kiểm tra tên, patientName, quantity, instruction không rỗng; giờ 24h, ngày ISO hoặc trống và stock nguyên không âm ở cả insert/update. Không tự tạo dữ liệu y khoa để sửa các dòng cũ.
- Danh sách, chi tiết, tổng quan và form đặt lịch dùng cùng điều kiện doctor active + facility active. Guard slot trong database vẫn là nơi quyết định khi xác nhận/gửi.


## Ràng buộc sau migration 008

Family.birthDate và dose.date là ngày bắt buộc, chuỗi ISO YYYY-MM-DD, tồn tại và không ở tương lai theo Asia/Ho_Chi_Minh. Guard chạy ở insert/update, gồm payload thiếu key hoặc sai kiểu; dose vẫn duy nhất theo owner/medicine/date, không đổi liên kết lịch sử.

Migration có preflight: dữ liệu lịch sử sai làm dừng transaction, không tự điền/sửa/xóa ngày. Helper kiểm tra ngày là hàm nội bộ; không mở thêm quyền API cho client. Profile.metadata.birthDate khác với family.birthDate và vẫn cho phép chuỗi trống theo hợp đồng trước.

Booking kiểm tra doctor/member từ URL theo dữ liệu đã tải và quyền sở hữu. Tham số có mặt nhưng không hợp lệ không được hiểu thành bỏ chọn hoặc tự đặt; người dùng phải chọn lại qua liên kết phục hồi.

## Hardening quyền RPC sau migration thứ 9
Public RPC giữ tên/tham số/return nhưng là SECURITY INVOKER, forward vào implementation SECURITY DEFINER ở portal_private. 12 implementation/OID được chuyển nguyên; role/owner guard vẫn bắt buộc. portal_private không được Data API expose; client không có CREATE. Anon chỉ được role lookup cần cho catalog, không gọi request authorization helper/command.
Audit vẫn không cấp direct access; policy deny explicit không mở grants. Profile owner rule giữ nguyên nhưng auth.uid dùng initplan; FK operations.request_id có index. [Report/ledger/test](evidence/advisor-hardening/README.md).
