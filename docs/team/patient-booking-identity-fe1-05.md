# FE1-05 — Đặt lịch và định danh người khám

## Phạm vi đối chiếu

- `apps/web/src/pages/Booking.tsx`: chọn bác sĩ/ngày/slot, thông tin liên hệ, người khám, hồ sơ gia đình, idempotency và summary.
- `portal/availability.ts` và unit tests.
- `PortalProvider.run`, `domain/model.ts`, RPC `portal_command` và migration booking.
- US-W04/05, BR-W03/04/05/07 và screen map.

## Phát hiện và thay đổi

| Mức | Phát hiện | Thay đổi |
|---|---|---|
| P1 | Query `?doctor=` không hợp lệ khiến UI hiển thị bác sĩ fallback nhưng state vẫn giữ ID sai | Chuẩn hóa doctor ID ngay khi khởi tạo và đồng bộ khi query thay đổi |
| P1 | Bác sĩ có thể còn active dù cơ sở đã inactive; UI trước đây không kiểm tra trạng thái cơ sở | Booking chỉ liệt kê bác sĩ gắn với cơ sở tồn tại và đang active; availability client cũng từ chối facility inactive/missing |
| P1 | Slot đã qua trong ngày hiện tại vẫn có thể được đánh dấu còn chỗ theo client | Availability client so sánh giờ tại `Asia/Ho_Chi_Minh`, từ chối slot <= giờ hiện tại |
| P1 | Chọn hồ sơ người thân rồi sửa tên tự do có thể giữ patientProfileId cũ, làm tên hiển thị và hồ sơ liên kết không còn đồng nhất | Khi người dùng sửa tên người khám, bỏ liên kết family ID; server không nhận nhầm hồ sơ cũ |
| P1 | Trường bắt buộc chỉ kiểm tra HTML required, nên chuỗi khoảng trắng có thể tới bước gửi | Trim/validate contact name, phone và patient name trước khi tạo yêu cầu; giới hạn độ dài theo ràng buộc DB |
| P2 | Summary hiển thị cơ sở chung chung dù bác sĩ thuộc cơ sở khác | Summary lấy tên/địa chỉ cơ sở từ đúng catalog record |
| P2 | Route đổi query member/doctor trong cùng màn có thể giữ lựa chọn cũ | Đồng bộ state chọn người khám/bác sĩ khi search params thay đổi; không reset form khi entries/catalog refresh không liên quan |

## Quy tắc giữ nguyên

- Chọn bác sĩ/ngày mới xóa slot cũ.
- Chọn giờ chỉ là lựa chọn; chưa giữ chỗ và chưa phải lịch confirmed.
- Gửi yêu cầu dùng submissionId/operationId ổn định để retry cùng nội dung không tạo bản ghi lặp.
- Liên hệ và người khám được tách riêng; patientProfileId chỉ được gửi khi chọn đúng hồ sơ thuộc tài khoản.
- Local/domain và Supabase RPC vẫn kiểm tra quyền/slot trước khi lưu; lỗi giữ dữ liệu form để người dùng sửa.

## Kiểm thử được bổ sung

| Ca | Kịch bản |
|---|---|
| BOOK-01 | Query doctor ID không hợp lệ được thay bằng lựa chọn hợp lệ thay vì gửi ID sai |
| BOOK-02 | Bác sĩ ở cơ sở khác hiển thị đúng tên/địa chỉ cơ sở trong summary |
| BOOK-03 | Tên liên hệ chỉ khoảng trắng bị chặn trước khi gửi |
| BOOK-04 | Chọn family profile rồi sửa tên sẽ bỏ patientProfileId |
| AVAIL-01 | Slot trước/đúng giờ hiện tại trong ngày bị khóa theo timezone Việt Nam |
| AVAIL-02 | Slot tương lai cùng ngày và ngày tương lai vẫn được xét bình thường |
| AVAIL-03 | Bác sĩ gắn cơ sở inactive/missing không được chọn |

## Phụ thuộc backend cần xử lý

Đã tạo [Issue #7](https://github.com/icurff/chuyende3/issues/7) cho TV3: RPC `portal_available` hiện chưa kiểm tra facility active và giờ đã qua trong ngày hiện tại. Client đã chặn các trường hợp này, nhưng **client validation không phải ranh giới bảo mật**; người gọi RPC trực tiếp vẫn cần bị database từ chối. Issue yêu cầu migration mới, SQL/PGlite test và xác minh RPC trực tiếp.

## Trạng thái

- [x] Rà soát form, query, profile identity, availability và RPC.
- [x] Sửa client validation, đồng bộ lựa chọn và summary cơ sở.
- [x] Thêm unit tests cho same-day slot và facility.
- [x] Thêm Playwright tests cho doctor query, facility summary và family ID detach.
- [x] Tạo Issue #7 cho server-side availability còn thiếu.
- [ ] Chạy build, unit test, Playwright và format check.
- [ ] TV3 xử lý Issue #7 và xác minh RPC trên database.
- [ ] Kiểm tra đặt lịch/đặt hộ bằng hai tài khoản cloud, gồm family profile không thuộc owner.
- [ ] Kiểm thử cạnh tranh slot và retry trên hosted.

**Không đánh dấu Done:** cần chạy test và có server-side proof cho các điều kiện availability trước khi nghiệm thu.
