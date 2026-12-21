# Design System — An Tâm Healthcare Portal Web

## Định hướng

Cổng chăm sóc sức khỏe web cho người bệnh, lễ tân, bác sĩ và quản trị. Tham khảo hướng chức năng/palette của [MediCare Plus](https://github.com/nguyenthaison2408/medicare-plus); ứng dụng React và minh họa SVG được xây trong repository của nhóm.

Nguồn áp dụng trong web: [portal.css](../../apps/web/src/portal.css), [portal-content.css](../../apps/web/src/portal-content.css), [portal-responsive.css](../../apps/web/src/portal-responsive.css), kết hợp [styles.css](../../apps/web/src/styles.css). Khi thông số giữa tài liệu và mã lệch nhau, mở task đối chiếu, không tự gọi là đã đồng bộ Stitch.

## Màu và vai trò

| Vai trò | Giá trị đang dùng |
|---|---|
| Primary / CTA / mục điều hướng chọn | #006194 |
| Hover primary | #004E78 |
| Nền trang | #F5F8FC |
| Card / form / bề mặt | #FFFFFF |
| Viền | #E3EAF2 |
| Chữ chính | #172B45 |
| Chữ phụ | #718296 |
| Accent chăm sóc | Teal; không thay primary |
| Nhóm chức năng | Blue/teal/purple/orange ở icon và nền hỗ trợ |

Badge phải có chữ/icon; không chỉ dựa vào màu để phân biệt pending, đề nghị, accepted/declined, confirmed hoặc cancelled. Màu warning/error/success dùng cho trạng thái tương ứng, không làm số liệu trông như đã được xác nhận.

## Typography

Plus Jakarta Sans cho heading, Be Vietnam Pro cho nội dung/nhãn, font hệ thống khi font ngoài không tải; ID/giờ dùng monospace. Heading trang ưu tiên 24–28px; tiêu đề khối 15–18px; nội dung/input khoảng 12–14px tùy component. Chữ phụ nhỏ chỉ cho nội dung hỗ trợ, không giấu thông tin quyết định hoặc hành động chính.

Đây là mô tả mã đang có. Cần đánh giá thêm khả năng đọc, tương phản mọi trạng thái, zoom 200% và screen reader.

### Phần đã sửa và kiểm trong #62

Hero Tổng quan: kicker/support 12px, mô tả 13px, CTA 14px (mobile cao tối thiểu 44px). Thao tác nhanh: title 14px, description 12px và màu #53697B; vùng chữ có min-width: 0 để xuống dòng trong thẻ. Đây là giá trị đang dùng ở các component này, không phải baseline chung đã được nhóm xác nhận.

EditModal nối tiêu đề bằng aria-labelledby với useId; đóng dialog trả focus về nút mở nếu còn trong trang. Đã kiểm Tab/Escape/return focus ở 375/768/1440. [Bằng chứng và phần chưa kiểm](../implementation/evidence/patient-visual-qa/README.md); browser zoom thật, screen reader và audit tương phản đầy đủ vẫn chưa hoàn tất.

### Contrast và vòng focus đang được đề nghị bổ sung

[patient-accessibility.css](../../apps/web/src/patient-accessibility.css) áp dụng riêng cho .patient-view và Auth: làm đậm chữ nhạt trên nền sáng, giữ chữ sáng trên gradient/selected date, bảo toàn trạng thái active/warning/danger. Global token và palette staff giữ nguyên; các giá trị scoped cần review ảnh trước khi dùng làm baseline chung.

EditModal giữ vòng Tab/Shift+Tab trong các control đang hiển thị, bỏ qua disabled và trả focus khi đóng. [Audit và giới hạn](../implementation/evidence/remaining-ac-accessibility/README.md) ghi đủ route/state đã kiểm; không thay browser zoom thật hoặc screen reader.

## Bố cục và khoảng cách

Desktop: sidebar theo vai trò, topbar, nội dung có max-width và footer trạng thái. Card theo grid; form đặt lịch có summary khi đủ rộng. Màn nhỏ dùng nút mở menu, cột đơn và danh sách dạng thẻ để giữ action/trạng thái dễ thấy.

Khoảng cách thường 8/12/16/20/24px và khoảng 30px ở nhóm lớn; dùng đúng token/lớp hiện có trước khi thêm giá trị mới. Viền nhẹ, bo góc khoảng 8–16px theo thành phần, shadow vừa đủ tách bề mặt.

## Thành phần

| Thành phần | Quy tắc |
|---|---|
| Button | Primary cho hành động chính; secondary cho phụ; text/icon cần nhãn/aria-label; có disabled/loading/focus |
| Input/select/textarea | Label rõ; bắt buộc phân biệt; giữ dữ liệu khi lỗi trước lưu; lỗi gắn tác vụ, không chỉ toast mất nhanh |
| Card | Một mục đích chính, tiêu đề và dữ liệu/action liên quan; không trộn hồ sơ khác |
| Slot/date | Selected khác available; disabled không bấm được; đổi bác sĩ/ngày xóa slot cũ |
| Badge | Cùng nhãn trạng thái giữa người bệnh/lễ tân/bác sĩ; accepted không coi như confirmed |
| Dialog | Tiêu đề, đóng/hủy, lưu; quản lý focus và bàn phím; tránh gửi lặp khi đang lưu |
| List/table | Search/filter/count theo hợp đồng; mobile giữ action và trạng thái; empty khác no-result |
| Timeline | Giữ request/vòng đề nghị và thứ tự; sự kiện thật khác fixture |
| QR | Chỉ confirmed; mã chứa requestId; thông tin ngày/giờ vẫn hiện bằng chữ |
| Connection/error | Nêu đúng local/connecting/live/error và quyền; không báo cloud hoạt động từ dữ liệu local |

## Nội dung theo vai trò

Người bệnh: giải thích trạng thái và bước tiếp theo. Lễ tân: việc cần xử lý và kết quả hành động. Bác sĩ: đúng lượt, nội dung chuyên môn và quyền tệp. Quản trị: thay đổi danh mục/quyền có hệ quả rõ.

Trang thanh toán ghi unpaid khi chọn tại cơ sở. FAQ/hướng dẫn không được trình bày như AI y tế đã hoạt động. Các tên/giá khởi tạo cần được nhóm xác nhận trước khi công bố.

## Review tiếp theo

Đối chiếu [screen map](../implementation/FRONTEND-SCREEN-MAP.md), [story/AC](../product-requirements/USER-STORIES.md), states và responsive. [Gallery](../implementation/PRODUCT-GALLERY.md) giúp nhóm nhận xét; ảnh không chứng minh nhu cầu hoặc accessibility toàn diện. Các đề xuất sửa mới cần task/PR và kiểm tra trước khi coi là đã áp dụng.
