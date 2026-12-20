# FE1-02 — Review thiết kế các màn người bệnh

**Nguồn:** bản rà soát tĩnh của tác giả PR #4; các mục chưa kiểm giữ mở. Mã nền tích hợp hiện tại là main 976522b. Báo cáo này không phải visual QA mới hoặc UAT.

**Phạm vi:** rà soát tĩnh trên mã nguồn và tài liệu ở nhánh `main`; đây chưa phải kết quả nghiệm thu trực quan trên trình duyệt.

## Nguồn đã đối chiếu

- `docs/design-prototype/DESIGN.md`: màu, typography, layout, component và trạng thái.
- `docs/implementation/FRONTEND-SCREEN-MAP.md`: danh sách route người bệnh và ranh giới tính năng.
- `docs/product-requirements/USER-STORIES.md`: AC của US-W01–06, US-W09–11, US-W15–20 và các luồng liên quan.
- `apps/web/src/App.tsx`: route, phân quyền và lazy loading.
- Các màn patient: `Home.tsx`, `CatalogPages.tsx`, `AppointmentPages.tsx`, `AuthPages.tsx`, `HealthPages.tsx`, `CommunicationPages.tsx`, `AccountPages.tsx`.
- UI/style dùng chung: `portal/ui.tsx`, `portal.css`, `portal-content.css`, `portal-responsive.css`, `styles.css`.

## Kết quả rà soát

| Mức | Phát hiện | Bằng chứng mã/tài liệu | Hướng xử lý |
|---|---|---|---|
| P1 — Khả năng đọc | Nhiều nhãn phụ và thông tin hỗ trợ có cỡ chữ 6–10px ở breakpoint mobile; một số mô tả/metadata desktop cũng 8–11px. | `portal-responsive.css` đặt `.hero-kicker` 6px, `.hero-small` 6px, `.page-footer` 8px, `.global-search input` 10px; `portal.css` có nhiều metadata 8–11px. | TV1 + TV2 thống nhất ngưỡng chữ tối thiểu và rà lại các nhãn có ý nghĩa hành động/trạng thái. Không tăng hàng loạt khi chưa kiểm tra tràn bố cục. |
| P1 — Khả năng tiếp cận | Design System yêu cầu focus, label, trạng thái và zoom 200%, nhưng tài liệu hiện chỉ mô tả quy tắc; chưa có bằng chứng kiểm tra toàn bộ màn patient ở zoom/keyboard/screen reader. | `DESIGN.md` ghi rõ cần đánh giá tương phản, zoom 200% và screen reader. | Thực hiện kiểm thử keyboard/focus/zoom và ghi kết quả theo route; bổ sung test tự động khi phù hợp. |
| P1 — Trạng thái và quyền | Screen map mô tả đúng các trạng thái quan trọng (accepted khác confirmed, QR chỉ confirmed, unpaid, tệp theo quyền), nhưng rà soát tĩnh không chứng minh được mọi route đều hiển thị đúng khi dữ liệu lỗi, stale hoặc user đổi tài khoản. | `FRONTEND-SCREEN-MAP.md`, US-W06/10/11/15/19 và route guards trong `App.tsx`. | QA theo từng AC với dữ liệu giả; đặc biệt mã lạ/không có quyền, request đã hủy, tệp hết hạn, phiên đăng nhập đổi user. |
| P2 — Responsive | Có breakpoint 1250/1000/900/600px và quy tắc chuyển lưới/cột; chưa có bằng chứng trực quan thực tế ở các chiều rộng yêu cầu 375/768/1440. | `portal-responsive.css`; FE1-02 yêu cầu desktop/mobile. | Chạy trình duyệt tại 375, 768, 1440px, kiểm tra overflow, vùng bấm, thứ tự nội dung và sticky/scroll. Lưu ảnh trước/sau vào PR hoặc thư mục evidence. |
| P2 — Trạng thái trống/lỗi/tải | Component `NoData`, `Notice` và Suspense fallback đã tồn tại; cần kiểm tra nội dung và hành động quay lại trên từng màn, không chỉ xác nhận component được định nghĩa. | `portal/ui.tsx`, `App.tsx`. | Kiểm thử empty, no-result, loading, server error và retry/back cho mỗi nhóm route. |
| P2 — Ngôn ngữ thiết kế chung | TV2 đã ghi nhận badge 9px là điểm cần phối hợp; đây là component/style dùng chung nên không tự thay token hoặc override riêng phía patient trong task này. | `member-02-handoff.md`, checklist FE2-02; `DESIGN.md`. | Chốt với TV2 một cỡ chữ/contrast cho badge, giữ nhãn chữ và kiểm tra cả patient/staff trước khi sửa. |

## Ma trận route và trạng thái cần kiểm thử

| Nhóm | Route chính | Trạng thái bắt buộc |
|---|---|---|
| Auth | `/dang-nhap`, `/dang-ky`, `/quen-mat-khau`, `/dat-lai-mat-khau` | validation, thiếu cấu hình, lỗi Auth, loading, xác nhận email/reset |
| Tổng quan | `/tong-quan` | có/không có lịch, dữ liệu danh mục rỗng, loading/lỗi |
| Danh mục | `/bac-si`, `/bac-si/:id`, `/co-so-y-te`, `/co-so-y-te/:id`, `/dich-vu` | search/filter, no-result, ID không tồn tại, bác sĩ/cơ sở tạm dừng |
| Đặt lịch | `/dat-lich` | chưa chọn slot, đổi ngày/bác sĩ, hết slot, validation, gửi/lỗi/retry |
| Lịch/QR/chi phí | `/lich-hen`, `/lich-hen/:id`, `/phieu-hen/:id`, `/thanh-toan/:id` | pending/accepted/declined/confirmed/cancelled, mã lạ, QR không hợp lệ, unpaid |
| Hồ sơ/gia đình | `/ho-so-y-te`, `/ho-so-y-te/:id`, `/don-thuoc/:id`, `/ket-qua`, `/gia-dinh`, `/gia-dinh/:id` | empty, đúng người khám, không quyền, tệp thiếu/hết hạn/lỗi |
| Thuốc | `/tu-thuoc`, `/nhat-ky-thuoc` | empty, validation, thao tác lặp, ngày không có bản ghi |
| Giao tiếp | `/tin-nhan`, `/thong-bao`, `/ho-tro`, `/tro-ly` | chưa có hội thoại/tin, gửi lỗi, chưa đọc/đã đọc, FAQ không có kết quả |
| Tài khoản | `/tai-khoan`, `/cai-dat` | loading, lưu thành công/lỗi, đăng xuất/đổi tài khoản |

## Việc đã xác nhận và giới hạn

- [x] Đối chiếu danh sách route patient với screen map.
- [x] Đối chiếu route patient và guard theo role trong router.
- [x] Đối chiếu các nguyên tắc Design System với CSS/component hiện có.
- [x] Ghi nhận rủi ro typography, accessibility, responsive và state coverage.
- [ ] Chạy ứng dụng trên trình duyệt ở 375/768/1440px.
- [ ] Chụp ảnh bằng chứng desktop/mobile và đối chiếu trực quan từng màn.
- [ ] Kiểm tra zoom 200%, keyboard-only và screen reader.
- [ ] Kiểm thử tương tác thực tế tất cả trạng thái empty/error/loading và quyền.
- [ ] Chốt với TV2 thay đổi badge/tokens chung.

**Không tuyên bố đã hoàn thành visual QA:** môi trường rà soát hiện tại chỉ cho phép đọc repository, không có phiên trình duyệt đang chạy hoặc ảnh chụp UI từ ứng dụng. Vì vậy các mục chưa thực hiện được giữ mở để QA xác nhận, không đánh dấu đạt dựa trên suy đoán.

## Tiêu chí đóng FE1-02

1. Mỗi route trong ma trận có kết quả desktop/mobile, gồm empty/error/loading và đường quay lại.
2. Ảnh ở 375/768/1440px được đính kèm và không có overflow hoặc mất action/trạng thái.
3. Keyboard/focus, label, zoom 200% và tương phản được kiểm tra; issue có owner/PR riêng.
4. Các thay đổi token/badge dùng chung được thống nhất với TV2.
5. Các mục chưa kiểm tra hosted được ghi rõ, không mô tả local là cloud.
