# FE1-12 — Hướng dẫn, giới hạn sản phẩm và bàn giao patient

## 1. Cập nhật nội dung trợ giúp

FAQ được bổ sung các câu trả lời về:
- Điều kiện hủy lịch và trường hợp nút hủy bị khóa.
- Thời điểm có QR (chỉ sau khi confirmed) và giới hạn dữ liệu trong QR.
- Loại tệp kết quả hỗ trợ: PDF/PNG/JPG tối đa 2 MB; signed URL cloud có thời hạn.
- Giới hạn trợ lý: tìm trong FAQ tĩnh, không phải AI y tế, không chẩn đoán/kê đơn.
- Tin nhắn không phải kênh cấp cứu.
- Thanh toán online chưa tích hợp; phương thức tại cơ sở vẫn là unpaid cho đến khi có xác nhận thu tiền.

Các câu trả lời phải được giữ đồng bộ với screen map, RPC/Storage policy và UI. Không biến nội dung hướng dẫn thành tuyên bố tính năng đã nghiệm thu trên cloud.

## 2. Bảng bàn giao task FE1

| Task | PR / trạng thái | Đầu ra | Còn mở |
|---|---|---|---|
| FE1-01 | [PR #1](https://github.com/icurff/chuyende3/pull/1) — merged | Desk research review, giữ rõ giả thuyết và nguồn | Phỏng vấn/quan sát người thật chưa thực hiện |
| FE1-02 | [PR #4](https://github.com/icurff/chuyende3/pull/4) — Draft | Review thiết kế và ma trận route/state | Visual QA 375/768/1440, ảnh, zoom 200%, screen reader |
| FE1-03 | [PR #5](https://github.com/icurff/chuyende3/pull/5) — Draft | Auth/account validation và E2E bổ sung | Build/test chưa chạy; email confirm/reset, hosted roles |
| FE1-04 | [PR #6](https://github.com/icurff/chuyende3/pull/6) — Draft | Catalog empty states, favorite busy, inactive facility | Build/test chưa chạy; hosted favorite isolation |
| FE1-05 | [PR #8](https://github.com/icurff/chuyende3/pull/8) — Draft | Booking identity/availability client và E2E | [Issue #7](https://github.com/icurff/chuyende3/issues/7) server-side facility/time checks; hosted slot race |
| FE1-06 | [PR #9](https://github.com/icurff/chuyende3/pull/9) — Draft | Appointment cancel lock, QR reset, unpaid clarity | Build/test, QR download và hosted cancellation/payment |
| FE1-07 | [PR #11](https://github.com/icurff/chuyende3/pull/11) — Draft | Family self-profile UI uniqueness và ID-scoped records | [Issue #10](https://github.com/icurff/chuyende3/issues/10) server-side uniqueness; hosted owner isolation |
| FE1-08 | [PR #12](https://github.com/icurff/chuyende3/pull/12) — Draft | Signed URL loading/error/race handling | Build/test, hosted Storage/RLS/file access |
| FE1-09 | [PR #14](https://github.com/icurff/chuyende3/pull/14) — Draft | Medicine/dose local validation, count, history lock | [Issue #13](https://github.com/icurff/chuyende3/issues/13) server-side medicine/dose integrity |
| FE1-10 | [PR #15](https://github.com/icurff/chuyende3/pull/15) — Draft | Message send guard, contacts, notification read | Build/test, two-user chat/RLS/Realtime |
| FE1-11 | [PR #16](https://github.com/icurff/chuyende3/pull/16) — Draft | Return URL, unread bell, responsive/keyboard/cross-tab tests | Build/test, capture screenshots, zoom/screen-reader, hosted reconnect |
| FE1-12 | [PR #17](https://github.com/icurff/chuyende3/pull/17) — Draft | FAQ accuracy, handoff guide and limitations | Build/test, final evidence and team acceptance |

**Quan trọng:** các PR #4–#16 hiện đang Draft và chưa merge. Test được bổ sung trong PR là mã kiểm thử, không phải kết quả test đã chạy. Các PR có thể cùng sửa E2E/tracker; khi tích hợp cần merge tuần tự, cập nhật nhánh và giải quyết conflict nếu GitHub báo có.

## 3. Cách chạy local

Tại root repository:

```bash
npm run setup
npm run dev
```

Trong terminal khác:

```bash
npm run build
npm test
npm run test:e2e
npm run test:db
npm --prefix apps/web run format:check
```

Chụp ảnh sản phẩm sau khi Vite đang chạy tại `http://127.0.0.1:5173`:

```bash
npm --prefix apps/web run capture:product
```

Ảnh và `visual-result.json` được ghi vào `docs/implementation/evidence/2026-12-07/product/` theo script đã cập nhật trong PR #16.

## 4. Hosted QA

1. Tạo Supabase project của nhóm và áp dụng toàn bộ migration theo thứ tự.
2. Cấu hình `VITE_SUPABASE_URL` và `VITE_SUPABASE_ANON_KEY` trong file env local, không commit secrets.
3. Cấu hình Auth redirect URL cho đăng ký và reset password.
4. Tạo ít nhất hai tài khoản QA riêng (patient A, patient B) và tài khoản doctor/reception theo quyền được cấp.
5. Xác minh RLS: user B không đọc profile, family, message, record, file hoặc payment của user A.
6. Xác minh booking transaction/idempotency, two-user slot contention, check-in/cancel lock, storage signed URL expiry và Realtime reconnect.
7. Ghi lại browser, role, thời gian, request ID giả, actual result và ảnh/log. Không đưa bệnh án/dữ liệu người thật lên GitHub.

## 5. Giới hạn sản phẩm phải giữ rõ

- Chưa có cổng thanh toán trực tuyến; lựa chọn tại cơ sở không phải bằng chứng đã thu tiền.
- QR chỉ có khi confirmed; không chứa nội dung sức khỏe.
- Trợ lý là FAQ search tĩnh; chưa có AI y tế.
- Chat là trao đổi không khẩn cấp; không dùng cho cấp cứu.
- Tệp kết quả cloud là private và dùng signed URL; không chia sẻ URL công khai.
- Export phiếu khám hiện là text, chưa phải PDF theo mẫu cơ sở.
- Chế độ local là dữ liệu trình duyệt phục vụ phát triển, không phải cloud multi-user.
- Seed data/bác sĩ/cơ sở/phí là dữ liệu minh họa, cần nhóm xác nhận trước khi công bố.
- Chưa có nghiên cứu người dùng thật hoặc UAT trong phần bàn giao này.

## 6. Điều kiện nghiệm thu cuối

- [ ] PR #4–#17 đã review, test và merge theo thứ tự.
- [ ] Build, unit, E2E, DB tests và format check đều có log pass.
- [ ] Ảnh 375/768/1440 và visual review được lưu.
- [ ] Zoom 200%, keyboard, focus, labels và screen reader được kiểm tra.
- [ ] Issues #7/#10/#13 được TV3 xử lý và có SQL/hosted proof.
- [ ] Auth email, two-user RLS, chat, Storage, Realtime, slot contention được kiểm tra trên hosted.
- [ ] TV2 xác nhận badge/design tokens và các route dùng chung.
- [ ] Research người thật được thực hiện hoặc vẫn ghi rõ chưa xác thực.
- [ ] Nhóm xác nhận tên/giá/dữ liệu seed và giới hạn nội dung trước demo.

**Trạng thái bàn giao:** hoàn thành rà soát, cập nhật mã và tài liệu trong các nhánh/PR nêu trên; chưa nghiệm thu cuối vì chưa chạy kiểm thử trong runtime, chưa có ảnh, chưa có hosted Supabase proof và còn phụ thuộc TV2/TV3.
