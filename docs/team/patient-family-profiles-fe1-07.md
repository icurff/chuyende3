# FE1-07 — Hồ sơ gia đình CRUD

## Phạm vi đối chiếu

- `HealthPages.tsx`: Family, FamilyDetail, familyFields, RecordCard.
- `PortalProvider.tsx`: saveEntry/removeEntry local và cloud adapters.
- `portal_save_entry`, `portal_delete_entry`, entry RLS và booking patientProfileId.
- US-W16 / BR-W02/14.

## Phát hiện và thay đổi

| Mức | Phát hiện | Thay đổi |
|---|---|---|
| P1 | Form cho phép tạo nhiều hồ sơ có quan hệ `Bản thân`; Booking tự lấy hồ sơ self đầu tiên, có thể gắn nhầm ID | UI chỉ cho chọn `Bản thân` nếu tài khoản chưa có self profile; khi sửa self profile hiện tại vẫn giữ lựa chọn |
| P1 | Cần chứng minh hồ sơ trùng tên không bị gộp và phiếu khám được lọc theo patientProfileId | Thêm E2E tạo hai thành viên cùng tên nhưng ID khác, gắn mỗi phiếu vào một ID và kiểm tra trang chi tiết chỉ hiển thị phiếu tương ứng |
| P2 | Cần xác nhận thao tác sửa/thêm giữ dữ liệu sau reload và đường đặt lịch cho đúng member | E2E CRUD hiện có tiếp tục kiểm tra sửa/reload và link đặt lịch; test mới bổ sung kiểm tra identity bằng ID |

## Quy tắc dữ liệu

- ID hồ sơ là định danh; không dùng tên để gộp hoặc tìm hồ sơ tương đương.
- Booking cho người thân gửi patientProfileId của member được chọn; sửa tên người khám thủ công sẽ bỏ liên kết ID trong luồng booking.
- FamilyDetail chỉ lấy record có patientProfileId khớp chính xác với member ID.
- Xóa family entry không xóa snapshot người khám/phiếu đã lưu; dữ liệu lịch sử giữ ID và nội dung snapshot hiện có.
- Hồ sơ, thuốc và dữ liệu liên quan thuộc chủ tài khoản; UI guard không thay thế RPC/RLS.

## Kiểm thử được bổ sung

| Ca | Kịch bản |
|---|---|
| FAM-01 | Tạo hai family profile trùng tên, quan hệ khác nhau; xác nhận ID/link riêng |
| FAM-02 | Gắn hai record khác nhau vào hai patientProfileId; mỗi FamilyDetail chỉ hiển thị record đúng ID |
| FAM-03 | Khi đã có self profile, form tạo mới không cho chọn thêm `Bản thân` |
| FAM-04 | Sửa profile hiện tại có relation `Bản thân` vẫn giữ lựa chọn đó |
| FAM-05 | CRUD, reload và đặt lịch cho member tiếp tục được kiểm tra trong E2E hiện có |

## Phụ thuộc backend

Đã tạo [Issue #10](https://github.com/icurff/chuyende3/issues/10): TV3 cần enforce tối đa một self profile trên mỗi owner trong RPC, có khóa chống cạnh tranh đồng thời. UI filter không thay thế server enforcement. Cần test SQL/PGlite và hosted trước khi nghiệm thu.

## Trạng thái

- [x] Rà soát CRUD, family detail, delete RPC và liên kết booking.
- [x] Chặn tạo self profile trùng lặp trong UI.
- [x] Bổ sung E2E cho duplicate names và record scope theo patientProfileId.
- [x] Tạo Issue #10 cho uniqueness phía server.
- [ ] Chạy build, unit test, Playwright và format check.
- [ ] Xác minh owner isolation và delete behavior trên Supabase hosted.
- [ ] TV3 xử lý Issue #10; kiểm tra hai thao tác tạo self đồng thời.

**Không đánh dấu Done:** cần chạy test và xác minh uniqueness phía server.
