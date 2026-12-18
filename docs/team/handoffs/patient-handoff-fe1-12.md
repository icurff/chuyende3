# FE1-12 — Hướng dẫn, giới hạn sản phẩm và bàn giao patient

> Hồ sơ bàn giao tại thời điểm gốc. Hiện trạng cloud/test xem [CURRENT-STATE](../../course/CURRENT-STATE.md); không tự suy toàn bộ task thành Done hoặc gán commit agent cho thành viên.

## 1. Cập nhật nội dung trợ giúp

FAQ được bổ sung các câu trả lời về:
- Điều kiện hủy lịch và việc backend từ chối lịch đã qua ngày, đã tiếp đón hoặc đã khám; giao diện hiện có thể vẫn còn nút hủy sau tiếp đón.
- Thời điểm có QR (chỉ sau khi confirmed) và giới hạn dữ liệu trong QR.
- Loại tệp kết quả hỗ trợ: PDF/PNG/JPG tối đa 2 MB; signed URL cloud có thời hạn.
- Giới hạn trợ lý: tìm trong FAQ tĩnh, không phải AI y tế, không chẩn đoán/kê đơn.
- Tin nhắn không phải kênh cấp cứu.
- Thanh toán online chưa tích hợp; phương thức tại cơ sở lưu trạng thái unpaid, chưa có luồng xác nhận thu tiền.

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
| FE1-12 | [PR #17](https://github.com/icurff/chuyende3/pull/17) | FAQ, hướng dẫn cấu hình và giới hạn bàn giao | Kiểm thử cục bộ ghi ở mục 7; hosted QA và nghiệm thu nhóm vẫn mở |

**Phạm vi:** PR #17 chỉ cập nhật FAQ và tài liệu bàn giao trên nền main; không chứa mã của các PR #4–#16 đang Draft. Kết quả kiểm thử PR #17 không chứng minh các thay đổi trong những PR đó đã chạy hoặc đã được nghiệm thu. Các PR có thể cùng sửa E2E/tracker; mỗi PR cần review và kiểm thử riêng khi tích hợp. PR #17 có thể merge độc lập; bảng trên không yêu cầu gộp các PR tính năng khác vào lần merge này.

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

Script hiện có trong PR #17 ghi ảnh và `visual-result.json` vào `docs/implementation/evidence/2026-12-04/product/`. Thay đổi đường dẫn trong PR #16 chưa được merge, vì vậy chưa dùng đường dẫn của PR đó làm đầu ra hiện hành. Chưa chụp ảnh bổ sung trong lần review PR #17.

## 4. Hosted QA

1. Project Supabase của nhóm đã có 5 bảng `portal_*` và Realtime bật cho 4 bảng ứng dụng. Kiểm tra trạng thái migration trước khi áp dụng phần còn thiếu; không chạy lại toàn bộ migration khởi tạo trên schema đã tồn tại. Bảng `portal_catalog` được kiểm tra trực tiếp trong Table Editor đang có 0 bản ghi, cần người quản lý nạp danh mục đã xác nhận trước khi kiểm thử đặt lịch cloud. Xem [runbook Supabase](../../../supabase/README.md).
2. Sao chép `apps/web/.env.example` thành `apps/web/.env.local`, điền `VITE_SUPABASE_URL` và `VITE_SUPABASE_PUBLISHABLE_KEY`, rồi khởi động lại Vite. Legacy anon key, nếu dùng, cũng đặt dưới tên biến `VITE_SUPABASE_PUBLISHABLE_KEY`; không dùng biến `VITE_SUPABASE_ANON_KEY`. Chỉ dùng khóa public ở frontend, không đưa secret/service_role key vào biến `VITE_*` hoặc commit file env.
3. Cấu hình Auth redirect URL cho đăng ký và reset password.
4. Chuẩn bị các tài khoản QA hư cấu patient A, patient B, doctor, reception và admin theo [runbook](../../../supabase/README.md#2b-tạo-tài-khoản-qa-và-kiểm-tra-hosted). Trong lần kiểm tra dashboard trước đó, Auth chưa có tài khoản; hiện chưa có thông tin đăng nhập QA để chạy kiểm thử hosted. Không dùng dữ liệu bệnh nhân thật.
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

- [ ] Từng PR #4–#17 được review và kiểm thử trên đúng mã nguồn trước khi merge; tích hợp theo phụ thuộc thực tế, không coi merge FAQ là nghiệm thu các tính năng còn Draft.
- [ ] Build, unit, E2E, DB tests và format check đều có log pass.
- [ ] Ảnh 375/768/1440 và visual review được lưu.
- [ ] Zoom 200%, keyboard, focus, labels và screen reader được kiểm tra.
- [ ] Issues #7/#10/#13 được TV3 xử lý và có SQL/hosted proof.
- [ ] Auth email, two-user RLS, chat, Storage, Realtime, slot contention được kiểm tra trên hosted.
- [ ] TV2 xác nhận badge/design tokens và các route dùng chung.
- [ ] Research người thật được thực hiện hoặc vẫn ghi rõ chưa xác thực.
- [ ] Nhóm xác nhận tên/giá/dữ liệu seed và giới hạn nội dung trước demo.

**Trạng thái bàn giao:** PR #17 chỉ bàn giao FAQ và tài liệu đã đối chiếu với mã nguồn/backend. Kiểm thử cục bộ của PR được ghi riêng ở mục 7. Toàn bộ phần patient chưa nghiệm thu cuối: PR tính năng khác còn mở, chưa có ảnh bổ sung, hosted Supabase proof hoặc UAT; còn phụ thuộc TV2/TV3. Dữ liệu cloud trống không được thay bằng fixture để báo kiểm thử hosted thành công.

## 7. Kiểm thử bản sửa PR #17

Các kiểm tra dưới đây chạy trên nhánh PR #17 sau khi sửa FAQ và hướng dẫn; không phải kết quả của các PR tính năng còn Draft.

| Kiểm tra | Kết quả | Phạm vi |
|---|---|---|
| `npm run build` | Pass | TypeScript và bundle production |
| `npm test` | 27/27 pass | Unit test cục bộ |
| `npm run test:db` | 49/49 pass | Migration, RPC và RLS trên PGlite; không kết nối database hosted |
| `npm run test:cloud-scripts` | 12/12 pass | Fetch stub của script, không chứng minh dịch vụ cloud thật |
| `playwright test --workers=1` trong `apps/web` | 33/33 pass, không retry | Chrome; desktop 1440, tablet 768, mobile 375; dữ liệu fixture |
| Prettier | Pass | File FAQ theo cấu hình mặc định; toàn frontend với `--end-of-line auto` để chấp nhận CRLF của worktree Windows |
| `git diff --check` | Pass | Không có lỗi whitespace trong bản sửa |

Lệnh kiểm tra định dạng toàn frontend, chạy trong `apps/web`:

```powershell
node node_modules/prettier/bin/prettier.cjs --check src e2e scripts "*.ts" "*.json" index.html README.md --end-of-line auto
```

Lần review trước có 2 ca E2E desktop hết thời gian khi chạy song song; cả 33 ca của bản sửa đã chạy lại thành công với một worker. Không tăng timeout hay bỏ qua ca lỗi.

**Backend hosted:** đã đọc trực tiếp dashboard/Table Editor: có 5 bảng, Realtime bật cho 4 bảng ứng dụng, `portal_catalog` có 0 bản ghi. Chưa có cấu hình frontend thực tế hoặc thông tin đăng nhập QA để chạy hosted verification; chưa tạo tài khoản, nạp seed hoặc thay đổi dữ liệu live trong lần sửa này.

**Deployment:** Vercel của head trước khi sửa đang báo failure. Log thuộc team Vercel mà người phụ trách review chưa có quyền truy cập. Sau khi push bản sửa phải kiểm tra deployment của đúng SHA mới; không dùng build cục bộ để ghi deployment đã pass. Chỉ merge sau khi xử lý được lỗi deployment hoặc có quyết định riêng của người quản lý repository về check này.
