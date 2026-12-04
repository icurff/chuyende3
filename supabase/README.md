# Kết nối Supabase cho Healthcare Portal

**04/12/2026:** nhóm chưa có project Supabase. Repository đã có client, migration, seed và kiểm tra SQL cục bộ; chưa triển khai lên một project hosted.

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
6. Chạy `seed.sql` để tạo danh mục khởi tạo.

Đây là migration khởi tạo cho project mới. Với database đã có schema `portal_*`, đối chiếu trạng thái trước khi chạy; không chạy lại toàn bộ để sửa lỗi một phần. Nếu dùng Supabase CLI, quản lý migration ledger theo workflow của nhóm.

Seed có cơ sở/bác sĩ/dịch vụ mẫu để nhóm thay thế thông tin đã xác nhận; không tạo tài khoản, bệnh án hoặc hồ sơ bệnh nhân. Tài khoản bác sĩ chưa được liên kết trong seed.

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

Nguồn kỹ thuật: [Auth](https://supabase.com/docs/guides/auth), [RLS](https://supabase.com/docs/guides/database/postgres/row-level-security), [Postgres Changes](https://supabase.com/docs/guides/realtime/postgres-changes), [Database Functions](https://supabase.com/docs/guides/database/functions).
