# Design Web v2 — An Tâm Healthcare Portal

**04/12/2026 · Giao diện React cho bài cuối kỳ.**

Nguồn định hướng: concept chức năng và palette medical blue/clinical teal của [MediCare Plus](https://github.com/nguyenthaison2408/medicare-plus), đối chiếu theme ở commit `65877d99206cdac80dd40bf63d3f3d48662f0420`. Mã web và minh họa SVG được xây trong repository Healthcare Portal.

## Quy tắc đang áp dụng trong web

| Vai trò | Giá trị |
|---|---|
| Primary / CTA / điều hướng chọn | #006194 |
| Hover primary | #004E78 |
| Nền trang | #F5F8FC |
| Bề mặt | #FFFFFF |
| Viền | #E3EAF2 |
| Chữ chính | #172B45 |
| Chữ phụ | #718296 |
| Accent chăm sóc | Clinical teal |
| Nhóm icon | Medical blue, teal, purple, warm orange |

Plus Jakarta Sans cho headline, Be Vietnam Pro cho nội dung, font hệ thống khi Google Fonts không tải. ID/giờ dùng monospace. Sidebar desktop tách theo vai trò; màn nhỏ dùng menu mở bằng nút. Danh sách tác nghiệp chuyển thẻ trên mobile. Card, form và button có viền nhẹ, trạng thái focus; nhãn trạng thái đi kèm chữ/icon.

Dashboard ưu tiên lịch hẹn và truy cập chức năng, bác sĩ/chuyên khoa/cơ sở; các màn quản lý ưu tiên dữ liệu cần xử lý. Không dùng số liệu thị trường hoặc hiệu quả điều trị được tự tạo.

Tệp style đang áp dụng: `apps/web/src/portal.css`, `portal-content.css`, `portal-responsive.css`, kết hợp nền thành phần `styles.css`. [Gallery](../implementation/PRODUCT-GALLERY.md).

## Quan hệ với DESIGN.md trước đó

[DESIGN.md v1.2](DESIGN.md) giữ kết quả đối chiếu project Stitch màu xanh ngọc giai đoạn trước. Design Web v2 xác định giao diện web hiện hành theo yêu cầu mới; chưa cập nhật lại project Stitch. Không sửa snapshot/bằng chứng lịch sử để khớp giao diện mới.

Cần đánh giá thêm tương phản mọi trạng thái, zoom 200%, bàn phím/đọc màn hình và thiết bị thật. Kiểm tra Chrome 375/768/1440 không tự chứng minh toàn bộ tiêu chuẩn accessibility.
