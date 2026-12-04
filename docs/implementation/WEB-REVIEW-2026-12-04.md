# Kiểm tra Healthcare Portal Web v0.3 — 04/12/2026

## Kết quả

- Build TypeScript/Vite thành công; tải nhóm route bằng lazy loading.
- **16/16 unit test**: schema/quy tắc booking, đổi giờ/idempotency/stale, lịch theo danh mục và hủy.
- **47/47 kiểm tra PostgreSQL cục bộ**: năm migration, RLS, Auth context, idempotency, chốt slot, tiếp đón/hồ sơ, chat, Storage, duyệt đánh giá và quyền quản trị.
- **24/24 browser test**: 8 kịch bản × desktop 1440×1000, tablet 768×1024, mobile 375×900 trên Chrome headless.
- Kiểm tra bổ sung điều hướng trang đầu cho bốn vai trò: đạt, không có pageerror trong kịch bản.
- Đã xem ảnh dashboard desktop/mobile, bác sĩ, gia đình và quản trị. Các nhóm route trong kịch bản không tràn ngang toàn trang.

Bằng chứng rút gọn: [product/verification-summary.json](evidence/2026-12-04/product/verification-summary.json). Ảnh và [gallery](PRODUCT-GALLERY.md) dùng dữ liệu phát triển giả định. Chi tiết test có thể chạy lại từ mã; trace/result cục bộ ở apps/web/test-results, không commit dữ liệu trace tự động.

## Kịch bản trình duyệt

1. Màn người bệnh, chi tiết, Auth, trang trống/không tìm thấy và kích thước.
2. Màn lễ tân/bác sĩ/quản trị; guard vai trò.
3. Đặt lịch → đề nghị đổi → đồng ý → xác nhận → QR → hủy và khóa QR.
4. Thêm/sửa thành viên; đặt lịch giữ đúng người khám.
5. Thêm thuốc, ghi nhận sử dụng, reload; chat hai chiều khi đổi vai trò cục bộ.
6. Tiếp đón đúng ngày → gọi vào khám → bác sĩ lưu phiếu và tải tệp PNG → người bệnh đọc và mở kết quả.
7. Sửa danh mục → phía người bệnh thấy dữ liệu; mã lạ không lấy yêu cầu khác; thiếu Supabase không giả đăng nhập thành công.
8. JSON hỏng khóa thao tác; reset cần xác nhận; mảng yêu cầu rỗng hợp lệ không tự seed.

## Kiểm tra database

PGlite chạy PostgreSQL thật cục bộ, dựng schema Auth/Storage và role kiểm thử để áp dụng migration. Đã thử thao tác dưới các vai trò/tài khoản khác nhau; kiểm tra cả bị từ chối và kết quả được phép.

Không đọc lẫn booking/gia đình/chat/tệp của tài khoản khác; bác sĩ không phân công không đọc/ghi hồ sơ; không tự cấp admin bằng metadata; không ghi đè revision cũ hoặc đổi liên kết phiếu khám. Unique index chặn xác nhận trùng slot trong kiểm tra lần lượt. Client không tự công bố đánh giá hoặc ghi PAID. Quản trị viên cuối cùng không thể bị hạ quyền qua RPC.

## Giới hạn

Nhóm chưa tạo project Supabase. Chưa xác minh trên hosted: Auth/email/redirect thực nhận, WebSocket Realtime giữa máy, Storage service thật, quota, cạnh tranh nhiều kết nối và deploy URL.

Browser test dùng local adapter; việc đổi vai trò trong test không chứng minh đăng nhập/phân quyền cloud. Kiểm tra SQL mô phỏng ngữ cảnh Auth/Storage, không gọi Supabase hosted. Cần chạy [kịch bản cloud](../../supabase/README.md) trước khi nghiệm thu dùng chung.

Chưa nghiệm thu mọi AC trước đây hoặc yêu cầu chấm học phần. Chưa đánh giá đầy đủ screen reader, tương phản mọi trạng thái, zoom 200%, Safari/Firefox, thiết bị/camera thật. AI y tế, thanh toán online và gửi thông báo ngoài ứng dụng chưa tích hợp.

Bản triển khai này không phải bằng chứng nhu cầu người dùng, hiệu quả điều trị hoặc kết quả nghiên cứu người thật. Các bằng chứng của MediCare Plus thuộc nguồn tham chiếu, không được cộng vào kết quả dự án này.
