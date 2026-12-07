# FE1-09 — Tủ thuốc và nhật ký sử dụng

## Phạm vi đối chiếu

- `HealthPages.tsx`: Medicines, MedicationLog, medicineFields.
- `EditModal` Field type và numeric input behavior.
- `PortalProvider.saveEntry/removeEntry` local/cloud adapters.
- `portal_save_entry`, `portal_delete_entry` medicine/dose branches.
- US-W17/18, BR-W14.

## Phát hiện và thay đổi

| Mức | Phát hiện | Thay đổi |
|---|---|---|
| P1 | Nhấn liên tục nút ghi nhận có thể gửi nhiều lần trong khi request trước đang lưu | Khóa từng medicine ID trong lúc lưu và disable nút |
| P1 | Bộ đếm dùng `dose.length`, có thể đếm bản ghi trùng hoặc nhật ký của thuốc đã xóa | Đếm số thuốc hiện có có bản ghi taken=true theo ngày đang chọn |
| P1 | Tiêu đề bộ đếm luôn ghi “hôm nay” dù người dùng xem ngày cũ | Hiển thị “hôm nay” hoặc ngày cụ thể theo bộ lọc |
| P1 | Xóa medicine có thể để lại dose entries mồ côi | UI và local adapter chặn xóa thuốc đã có nhật ký |
| P2 | Số lượng thuốc cho phép nhập số lẻ dù đang là số lượng đơn vị | Thêm step=1 cho trường số lượng |
| P2 | Thuốc hết hạn không có dấu hiệu phân biệt | Hiển thị cảnh báo ngày hết hạn đã qua; không đưa ra khuyến nghị điều trị |
| P2 | Local adapter chưa kiểm tra các trường medicine/dose tương đương form/server | Bổ sung validation role, required fields, stock, time/expiry format, owner, date, taken và khóa medicineId/date của dose |

## Quy tắc được giữ

- Nội dung thuốc là thông tin người bệnh nhập theo đơn; hệ thống không tự kê đơn, đề xuất liều hoặc kết luận hiệu quả.
- Nhật ký chỉ ghi nhận thực tế người dùng đánh dấu, không phải bằng chứng tuân thủ/hiệu quả điều trị.
- Ngày tương lai không được ghi nhận; có thể xem ngày quá khứ.
- Một dose gắn với medicineId và date; chỉnh sửa trạng thái không được chuyển bản ghi sang thuốc/ngày khác.
- Thuốc có nhật ký không thể xóa ở local/UI để giữ liên kết lịch sử; cần backend áp dụng cùng chính sách.

## Kiểm thử được bổ sung

- E2E thêm thuốc với stock và expiry, kiểm tra cảnh báo hết hạn.
- Ghi nhận → reload → bỏ ghi nhận → reload, kiểm tra count theo ngày.
- Chọn ngày trước đó, xác nhận nhãn bộ đếm là ngày đã chọn.
- Ghi nhận lại, kiểm tra không tạo dose entry thứ hai cho cùng medicine/day.
- Xác nhận thuốc có history không thể xóa từ UI.

## Phụ thuộc backend

Đã tạo [Issue #13](https://github.com/icurff/chuyende3/issues/13): TV3 cần kiểm tra medicine fields, dose unique medicine/day, immutability của medicineId/date và chính sách xóa medicine đã có dose history bằng migration/RPC tests. Client/local guard không thay thế database enforcement.

## Trạng thái

- [x] Rà soát tủ thuốc, nhật ký, local adapter và SQL branch.
- [x] Thêm khóa thao tác ghi nhận và count theo thuốc hiện có/ngày chọn.
- [x] Bảo vệ lịch sử khi xóa medicine ở UI/local.
- [x] Bổ sung validation local và step số nguyên cho stock.
- [x] Bổ sung E2E cho expired warning, toggle, date count và delete lock.
- [x] Tạo Issue #13 cho server-side integrity.
- [ ] Chạy build, unit test, Playwright và format check.
- [ ] TV3 xử lý Issue #13 và xác minh RPC/unique constraint trên hosted.
- [ ] Kiểm tra đồng thời từ hai tab/tài khoản và reload/reconnect.

**Không đánh dấu Done:** test và server-side integrity chưa được xác minh.
