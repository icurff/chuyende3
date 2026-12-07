# FE1-11 — Tích hợp và chất lượng frontend patient

## Phạm vi đối chiếu

- `PortalProvider.tsx`: local/cloud adapter, auth session, RLS-backed queries, Realtime, version guard, focus/online reload và storage event local.
- `Shell.tsx` / `App.tsx`: loading/error state, route guard, return URL, responsive menu, unread notification indicator.
- Các màn patient và E2E `product.spec.ts`.
- US-W26/27, Design System, FE2-02 và screen map.

## Kết quả rà soát

| Mức | Phát hiện | Thay đổi |
|---|---|---|
| P1 | Guard chuyển tới login chỉ giữ pathname, làm mất query/hash của tác vụ đang mở | Return URL giữ pathname + search + hash; AuthPage vẫn chỉ điều hướng tới path nội bộ |
| P2 | Bell thông báo hiển thị chấm đỏ cố định dù không có unread | Tính unread từ request events và preference read marker; chỉ hiển thị dot khi còn thông báo chưa đọc, có accessible label |
| P2 | Chưa có E2E matrix rõ cho patient 375/768/1440 và keyboard/focus | Thêm responsive route matrix, mobile menu Escape, skip link, label smoke test |
| P2 | Chưa kiểm tra thay đổi local từ tab khác có cập nhật tab đang mở | Thêm E2E kiểm tra storage event và profile refresh cross-tab |
| P2 | Script capture hiện thiếu tablet và một số luồng patient quan trọng | Mở rộng capture cho booking tablet, appointments mobile, records desktop và messages mobile; chuyển output folder sang ngày 2026-12-07 |

## Kiểm tra kiến trúc adapter

- GitHub code search trên default branch cho `localStorage` cho thấy truy cập dữ liệu app trong web source tập trung tại `apps/web/src/data/PortalProvider.tsx`; các kết quả khác là E2E, script/prototype hoặc tài liệu.
- Các màn patient không đọc/ghi localStorage trực tiếp; khi `supabase` có cấu hình, Provider dùng Supabase/RPC và không fallback sang fixture nếu request cloud lỗi.
- `PortalProvider.reload` dùng version token để bỏ response cũ; auth đổi user xóa state cũ trước khi tải profile mới.
- Realtime theo dõi portal_catalog/requests/entries/profiles; online/focus trigger reload. Lỗi được đưa vào error state, không tự thay bằng dữ liệu mẫu.
- Local mode vẫn dùng một adapter riêng để demo; notice ở Shell phân biệt rõ dữ liệu cục bộ và cloud.
- `Labs` lấy signed URL qua Storage; không đọc localStorage.
- Route guard chỉ là UI; RLS/RPC vẫn phải kiểm tra quyền server.

## Kiểm thử được bổ sung

| Ca | Kịch bản |
|---|---|
| QA-01 | Patient routes không overflow ở 375, 768 và 1440px |
| QA-02 | Mobile menu mở/đóng bằng Escape và cập nhật aria-expanded |
| QA-03 | Skip link nhận focus đầu tiên và xuất hiện trên màn hình |
| QA-04 | Form đặt lịch có accessible labels cho liên hệ/người khám |
| QA-05 | Local profile update ở tab A được tab B nhận qua storage event |
| QA-06 | Notification dot đồng bộ với read marker và biến mất sau mark-read |
| QA-07 | Route không tồn tại có trang 404 và đường quay lại |
| QA-08 | Test hiện có tiếp tục bao phủ role guards, stale revision, lỗi lưu và luồng patient/staff/doctor |

## Hướng dẫn chạy kiểm tra và chụp bằng chứng

Tại thư mục repository:

```bash
npm run setup
npm run build
npm test
npm run test:e2e
npm run test:db
npm run format:check
```

Chụp ảnh sản phẩm cần chạy Vite ở terminal riêng, sau đó:

```bash
npm run dev
# terminal khác
npm --prefix apps/web run capture:product
```

Script ghi ảnh và `visual-result.json` vào `docs/implementation/evidence/2026-12-07/product/`. Chạy hosted checks riêng khi đã có public Supabase URL/key và tài khoản QA; không đưa secret/service_role vào repo.

## Giới hạn hiện tại

- Trong phiên này chỉ có thể sửa/đọc repository qua GitHub; không có runtime checkout/browser để chạy npm, Playwright hoặc chụp ảnh. Các test/script được bổ sung nhưng **chưa được chạy**.
- Chưa có Supabase hosted credentials/tài khoản riêng để chứng minh two-user RLS, Realtime, reconnect, transaction và email.
- Chưa kiểm tra zoom trình duyệt 200% hoặc screen reader; E2E mới là keyboard/label smoke test.
- Chưa có ảnh screenshot hoặc log runtime; không đánh dấu visual QA đạt.
- Không đánh dấu cloud/UAT Done nếu chưa có bằng chứng từ BE-10/11 và FE2-02.

## Trạng thái

- [x] Đối chiếu adapter, realtime, error handling và role guard.
- [x] Giữ query/hash khi redirect login.
- [x] Đồng bộ unread notification indicator.
- [x] Thêm responsive/keyboard/cross-tab E2E.
- [x] Mở rộng capture script cho patient desktop/tablet/mobile.
- [ ] Chạy build, unit, E2E, DB và format checks.
- [ ] Chạy capture script và đính kèm ảnh/log.
- [ ] Hosted two-user, reconnect, RLS và zoom/screen-reader QA.

**Không đánh dấu Done:** cần chạy lệnh và có bằng chứng runtime/hosted trước khi nghiệm thu.
