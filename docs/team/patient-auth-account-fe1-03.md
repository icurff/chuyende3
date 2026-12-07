# FE1-03 — Hoàn thiện Auth và tài khoản

## Phạm vi rà soát

Đối chiếu `AuthPages.tsx`, `AccountPages.tsx`, `PortalProvider.tsx`, `lib/supabase.ts`, router/role guard, migration tạo profile và cập nhật profile, hướng dẫn Supabase, cùng E2E hiện có.

## Hành vi và ranh giới được xác nhận

| Luồng | Hành vi hiện tại | Điều kiện cần kiểm chứng |
|---|---|---|
| Đăng nhập | Supabase Auth `signInWithPassword`; điều hướng về route nội bộ `next` nếu hợp lệ, nếu không về trang theo vai trò | Tài khoản từng role trên project hosted và redirect sau đăng nhập |
| Đăng ký | Chỉ gửi display_name/phone vào user metadata; trigger database tạo `portal_profiles` với role mặc định patient | Email xác nhận thật, trigger sau migration và profile row |
| Quên mật khẩu | `resetPasswordForEmail` dùng redirect `/dat-lai-mat-khau`; thông báo trung tính để không tiết lộ email có tài khoản | Email nhận thực tế và URL redirect của môi trường |
| Đặt lại mật khẩu | `updateUser({password})`, sau đó đăng xuất | Token recovery hợp lệ, hết hạn và sai phiên |
| Cập nhật hồ sơ | RPC `portal_update_profile`; server chỉ cập nhật display_name, phone, metadata của auth.uid() | RLS/RPC trên hosted và reload sau cập nhật |
| Tùy chọn thông báo | Lưu metadata qua cùng RPC; chỉ là thông báo trong ứng dụng, chưa gửi email/push | Hai phiên/tài khoản và lỗi lưu |
| Đăng xuất/đổi user | Auth listener thay đổi session; provider xóa state cũ và tải lại theo user mới | Hai tài khoản cloud trên hai phiên trình duyệt |
| Phân quyền | Role lấy từ `portal_profiles`; trigger signup mặc định patient; role không được lấy từ form signup | Xác minh bằng RPC/RLS, không chỉ UI guard |

## Thay đổi trong nhánh này

- Thêm chặn submit lặp khi form Auth đang xử lý.
- Đăng ký từ chối tên hoặc số điện thoại chỉ gồm khoảng trắng trước khi gọi Auth; giới hạn tên 120 ký tự phù hợp với check constraint của `portal_profiles`.
- Bổ sung E2E cho cập nhật hồ sơ patient và lưu tùy chọn thông báo trong chế độ local.
- Bổ sung E2E cho tên/số điện thoại chỉ có khoảng trắng và xác nhận các form đăng ký/khôi phục/đặt lại mật khẩu không báo thành công giả khi thiếu cấu hình Supabase.

## Ma trận kiểm thử

| Ca | Cách kiểm tra | Kết quả mong đợi |
|---|---|---|
| AUTH-01 | Đăng nhập khi thiếu URL/key | Hiển thị lỗi cấu hình; không tạo session hoặc báo thành công |
| AUTH-02 | Đăng ký với tên trắng | Báo yêu cầu nhập tên; không gọi Auth |
| AUTH-03 | Đăng ký với điện thoại trắng | Báo yêu cầu nhập số điện thoại; không gọi Auth |
| AUTH-04 | Đăng ký hợp lệ khi chưa cấu hình | Báo thiếu Supabase, không báo đã gửi email |
| AUTH-05 | Quên mật khẩu khi chưa cấu hình | Báo thiếu Supabase, không báo đã gửi email |
| AUTH-06 | Đặt lại mật khẩu khi chưa cấu hình | Báo thiếu Supabase, không báo đổi mật khẩu thành công |
| ACC-01 | Cập nhật tên/điện thoại/ngày sinh/giới tính/địa chỉ local | Hiển thị thông báo lưu; dữ liệu còn sau reload |
| ACC-02 | Bật/tắt thông báo trong ứng dụng local | Trạng thái switch thay đổi và còn sau reload |
| ACC-03 | Cập nhật hồ sơ khi hosted | RPC chỉ sửa profile của auth.uid(); kiểm tra lỗi và dữ liệu mới |
| ACC-04 | Đổi user A sang user B | Không còn profile, danh sách hoặc dữ liệu A trong giao diện B |
| ACC-05 | Tài khoản patient thử gửi role khác khi signup | Server vẫn cấp patient; không nhận role từ user metadata |

## Phụ thuộc và giới hạn

- Hosted Supabase chưa được xác nhận trong tài liệu dự án; cần URL, publishable key, migration và redirect URL hợp lệ.
- Không có quyền kiểm tra hộp thư email của tài khoản thử nghiệm; không tuyên bố email đã nhận.
- Không thể xác minh quyền server chỉ bằng Playwright local hoặc route guard. Cần hai tài khoản thử nghiệm và kiểm tra trực tiếp trên hosted.
- Không dùng dữ liệu bệnh nhân thật; chỉ dùng tài khoản và dữ liệu QA giả.

## Trạng thái

- [x] Đối chiếu luồng frontend và migration liên quan.
- [x] Sửa validate trim cho trường đăng ký và chặn submit lặp.
- [x] Bổ sung kịch bản E2E local cho profile, preferences và trạng thái thiếu cấu hình.
- [ ] Chạy `npm run build`, `npm test`, `npm run test:e2e`, `npm run format:check`.
- [ ] Chạy Auth email confirm/reset trên Supabase hosted.
- [ ] Kiểm tra profile update và đổi tài khoản bằng hai user thật của nhóm.
- [ ] Chụp ảnh và lưu log kiểm thử trước khi đánh dấu hoàn tất.

**Không đánh dấu Done:** mã và test đã được cập nhật nhưng lệnh kiểm tra chưa chạy trong môi trường thực thi và hosted Auth chưa được nhóm cấp để kiểm chứng.
