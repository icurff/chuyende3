# FE1-04 — Danh mục, chi tiết và bác sĩ đã lưu

## Phạm vi đối chiếu

- `CatalogPages.tsx`: danh sách/tìm bác sĩ, chuyên khoa, chi tiết bác sĩ, cơ sở, dịch vụ và lưu bác sĩ.
- `Home.tsx`: chuyên khoa và bác sĩ hiển thị ở dashboard.
- `catalog.ts`: fixture danh mục dùng trong local mode.
- `PortalProvider.tsx`: lưu preference theo profile hiện hành, adapter local/cloud.
- `portal_save_entry` và `portal_save_catalog`: quyền, revision và validation phía database.
- US-W02, US-W03, US-W22 và screen map.

## Phát hiện và xử lý

| Mức | Phát hiện | Thay đổi |
|---|---|---|
| P1 | Nút lưu bác sĩ không khóa trong lúc request đang lưu; click liên tiếp có thể gửi nhiều lần hoặc đụng revision cũ | Thêm trạng thái busy, chặn thao tác lặp, disable nút khi lưu và expose `aria-pressed` |
| P1 | Trang chi tiết cơ sở có thể mở bằng URL trực tiếp dù cơ sở đã tạm dừng, không nhất quán với danh sách lựa chọn đang hoạt động | Chỉ render chi tiết cơ sở đang active; ID không tồn tại/tạm dừng trả empty state |
| P2 | Dashboard có thể để trống phần chuyên khoa/bác sĩ khi danh mục chưa có dữ liệu đang nhận lịch | Thêm empty state riêng cho chuyên khoa và bác sĩ |
| P2 | Danh mục dịch vụ không có empty state khi không còn dịch vụ active | Thêm empty state |
| P2 | Trang cơ sở không nêu rõ khi chưa có bác sĩ active | Thêm empty state cho nhóm bác sĩ tại cơ sở |
| P2 | Nếu bác sĩ tham chiếu facility thiếu trong dữ liệu local, liên kết có thể tạo URL `undefined` | Hiển thị thông tin cơ sở chưa cập nhật thay vì liên kết sai |

## Hành vi được giữ nguyên

- Danh sách bác sĩ và chuyên khoa chỉ lấy bác sĩ active.
- Trang chi tiết bác sĩ không thay ID lạ bằng bác sĩ khác.
- Bộ lọc tìm kiếm/chuyên khoa và bộ lọc bác sĩ đã lưu tiếp tục dùng state hiện hành.
- Preference lưu theo owner/profile qua `saveEntry`; cloud RPC vẫn kiểm tra owner và revision.
- Service chuyển chuyên khoa sang query `/bac-si?specialty=...`.
- Phí hiển thị là phí tham khảo, không được trình bày như khoản đã thanh toán.
- Không thay đổi danh mục seed hoặc thông tin thực tế của cơ sở/bác sĩ.

## Kiểm thử được bổ sung

| Ca | Kịch bản |
|---|---|
| CAT-01 | Lưu bác sĩ, reload, kiểm tra trạng thái đã lưu |
| CAT-02 | Lọc danh sách bác sĩ đã lưu, bỏ lưu và kiểm tra danh sách rỗng |
| CAT-03 | Tìm theo tên bác sĩ, kiểm tra no-result |
| CAT-04 | Mở danh sách theo chuyên khoa từ query URL |
| CAT-05 | ID bác sĩ/cơ sở không tồn tại không mở đối tượng thay thế |
| CAT-06 | Bác sĩ/cơ sở inactive không xuất hiện như lựa chọn patient |
| CAT-07 | Dashboard có empty state khi không có chuyên khoa/bác sĩ active |
| CAT-08 | Dịch vụ/cơ sở không có dữ liệu active có empty state |

## Giới hạn xác nhận

- Các test được thêm vào Playwright nhưng chưa được chạy trong môi trường thực thi ở lượt làm việc này.
- Chưa có Supabase hosted để kiểm tra preference giữa hai user; cần chứng minh user B không thấy favorite của user A.
- Chưa xác nhận tên, phí, địa chỉ, lịch và mô tả seed với cơ sở thật. Không coi dữ liệu mẫu là thông tin y tế/thương mại đã được duyệt.

## Trạng thái

- [x] Rà soát route, màn hình và persistence của danh mục.
- [x] Cập nhật xử lý favorite, inactive entity và empty state.
- [x] Thêm kịch bản E2E cho tìm kiếm, chuyên khoa, favorite, ID lạ và empty state.
- [ ] Chạy build, unit test, Playwright và format check.
- [ ] Kiểm tra hosted preference isolation bằng hai tài khoản.
- [ ] Xác nhận danh mục/phí/địa chỉ với nhóm trước khi công bố.

**Không đánh dấu Done:** cần chạy test và kiểm chứng cloud trước khi nghiệm thu.
