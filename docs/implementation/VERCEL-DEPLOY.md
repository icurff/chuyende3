# Triển khai Vercel cho Healthcare Portal

Tài liệu này là phần chuẩn bị cho BE-12. Preview check đã có success trong snapshot; URL/SHA production và smoke release vẫn cần xác nhận, xem sổ deployment ở cuối file.

## 1. Cấu hình project

- Import repository vào Vercel.
- Giữ **Root Directory** là thư mục gốc repository; `vercel.json` đã đặt:
  - `installCommand`: `npm --prefix apps/web ci`
  - `buildCommand`: `npm --prefix apps/web run build`
  - `outputDirectory`: `apps/web/dist`
  - rewrite mọi route về `/index.html` để refresh deep link không 404.
- Framework preset: Vite (hoặc để `vercel.json` quyết định).

Nếu chọn Root Directory = `apps/web`, bỏ các tiền tố `apps/web/` trong `vercel.json` và đặt file đó trong `apps/web/`.

## 2. Biến môi trường

Đặt cho **Production** và **Preview** (không đặt service_role/secret key):

```text
VITE_SUPABASE_URL=https://dqtmyvhmziiqctrqgtmg.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=<publishable key>
```

Frontend Vite chỉ đọc biến `VITE_*`. Nếu dán tên `NEXT_PUBLIC_*`, ứng dụng sẽ không thấy cấu hình.

## 3. Auth redirect

Trong Supabase Auth → URL Configuration:

- **Site URL**: URL Vercel production, ví dụ `https://<project>.vercel.app`.
- **Redirect URLs**:
  - `https://<project>.vercel.app/**`
  - `https://<project>-git-<branch>-<team>.vercel.app/**` nếu dùng preview
  - `http://127.0.0.1:5173/**` cho local

Đổi domain preview sẽ đổi redirect; kiểm tra lại sau mỗi lần tạo preview mới.

## 4. Smoke test sau deploy

1. Mở deep link `/lich-hen/<id>` rồi refresh: không 404.
2. Đăng nhập patient/reception/doctor/admin; đăng xuất; đổi tài khoản không còn dữ liệu người trước.
3. Đọc catalog và tạo một yêu cầu; kiểm tra reception nhận được.
4. Kiểm tra console không có lỗi CORS/WebSocket; trạng thái kết nối chuyển đúng.
5. Kiểm tra reset password nếu email thật đã cấu hình; nếu chưa, ghi **chưa kiểm chứng**.
6. Kiểm tra bundle không chứa `service_role`, `sb_secret_` hoặc mật khẩu.

## 5. Giới hạn

- Chưa có UAT người dùng thật.
- Preview deployment dùng chung project Supabase; dữ liệu QA có thể lẫn với production. Cân nhắc project riêng hoặc dọn dữ liệu trước khi trình bày.
- Vercel chỉ host frontend; migration/Auth/Storage/Realtime vẫn nằm ở Supabase.

## Hiện trạng bằng chứng triển khai

[Snapshot](../course/verified-evidence.json) ghi Vercel preview check success cho PR #19. Điều này chưa xác nhận production chứa bản sửa hoặc đã smoke đúng URL. Ghi URL/SHA và kết quả tại [Deployment Register](../release/DEPLOYMENT-REGISTER.md); dùng [smoke checklist](../release/SMOKE-CHECKLIST.md) trước bàn giao.
