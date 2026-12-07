# FE1-08 — Đọc phiếu khám, đơn thuốc và kết quả

## Phạm vi đối chiếu

- `HealthPages.tsx`: Records, RecordDetail, Prescription, Labs.
- `PortalProvider.reload`: đọc entries theo phiên và RLS.
- `portal_entry_visible` và Storage policy trong migration 001/004.
- US-W14/15 và screen map.

## Phát hiện và thay đổi

| Mức | Phát hiện | Thay đổi |
|---|---|---|
| P1 | Khi mở tệp cloud, giao diện không phân biệt đang tạo signed URL với tệp không tồn tại | Thêm trạng thái loading rõ ràng |
| P1 | Người dùng bấm nhanh hai kết quả; signed URL của request cũ có thể trả về sau và ghi đè URL đang chọn | Thêm request version token; chỉ response của mục đang mở mới được cập nhật state |
| P1 | Lỗi signed URL hiển thị chung như “Chưa có tệp đính kèm”, gây hiểu nhầm tệp không tồn tại | Hiển thị lỗi riêng và cho phép thử tạo liên kết lại |
| P2 | Tệp có filePath nhưng frontend chưa kết nối Supabase sẽ rơi vào empty state | Báo rõ cần kết nối Supabase, không giả vờ tệp chưa được đính kèm |
| P2 | Chưa có E2E rõ ràng cho tính read-only và trường hợp không có file | Bổ sung E2E cho record patient read-only và lab không có file |

## Quy tắc được giữ

- Người bệnh chỉ đọc phiếu khám/đơn thuốc; không có thao tác sửa nội dung chuyên môn.
- Record/Prescription lấy từ entry `record` thuộc phạm vi tài khoản.
- Lab result lấy từ entry `lab`; không tự tạo URL khi không có fileData/filePath.
- Bucket `medical-documents` là private; filePath cloud dùng signed URL ngắn hạn.
- Storage policy chỉ cho bác sĩ/quản trị upload; patient chỉ đọc khi entry được phép xem.
- Export phiếu khám hiện là text UTF-8, không mô tả như PDF theo mẫu cơ sở.

## Kiểm thử được bổ sung

| Ca | Kịch bản |
|---|---|
| REC-01 | Patient mở phiếu khám và chỉ có thao tác xuất thông tin/xem đơn thuốc, không có chỉnh sửa |
| REC-02 | Lab entry không có fileData/filePath hiển thị trạng thái chưa có tệp, không tạo URL giả |
| REC-03 | Luồng E2E hiện có upload ảnh giả và mở kết quả data URL |
| REC-04 | Khi signed URL lỗi, thông báo lỗi được tách khỏi trạng thái no-file; nút thử lại tạo request mới |
| REC-05 | Khi chọn kết quả khác trong lúc request cũ đang chờ, chỉ response mới nhất được áp dụng |

## Trạng thái

- [x] Rà soát read-only record, prescription và lab file flow.
- [x] Thêm loading/error/retry cho signed URL.
- [x] Chặn response cũ ghi đè file đang chọn.
- [x] Bổ sung E2E cho patient read-only và missing attachment.
- [ ] Chạy build, unit test, Playwright và format check.
- [ ] Kiểm tra signed URL expiry, file permission và account switching trên hosted.
- [ ] Xác minh file không thể đọc bởi lễ tân hoặc tài khoản không liên quan bằng hai tài khoản cloud.
- [ ] Kiểm tra file download/open desktop và mobile.

**Không đánh dấu Done:** chưa chạy test và chưa có bằng chứng hosted Storage/RLS.
