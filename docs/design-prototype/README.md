# Healthcare Portal — Design System & Prototype

Cập nhật 01/12/2026. Project: [Cổng Đặt Lịch Khám Agile](https://stitch.google.com/projects/17731225245642953956).

## Bản dùng để trình bày và nhận xét

Đã có 6 màn desktop, 6 màn mobile và bảng thành phần/trạng thái. Đã sửa trực tiếp trên Stitch và kiểm thử bản xuất mới. Xem [nghiệm thu và giới hạn](COMPLETION-2026-12-01.md).

- [Mở demo local](prototype/README.md): chạy `Mo-Demo.cmd`, hoặc dùng `Start-Preview.ps1`. Cần Python 3 và Internet để tải CSS/font. GitHub không tự chạy các trang HTML này.
- [DESIGN.md v1.2](DESIGN.md): token, thành phần, quy tắc tham chiếu và trạng thái áp dụng/kiểm thử ở phần 9.
- [Snapshot cuối và bằng chứng](snapshots/2026-12-01/completed/): ZIP nguồn, kết quả kiểm tra và ảnh chụp.
- [Phân công nhóm](../team/Phan-cong-nhom-Design-System-Prototype-Stitch.docx): nhóm cập nhật tên người phụ trách và hạn thực tế.

Preview hosted `stitched.dev` đã trả 502 trong lần kiểm tra trực tiếp. Dùng bản local để demo; không coi kết quả kiểm tra local là đã sửa máy chủ của Stitch.

## Sáu màn hình và bản mobile tương ứng

| Mã | Màn hình | Desktop trong bản demo | Mobile trong bản demo |
|---|---|---|---|
| S01 | Chọn bác sĩ/thời gian và nhập thông tin | [Desktop](prototype/patient-booking/ChonBacSiVaThoiGian.html) | [Mobile](prototype/patient-booking-mobile/ChonBacSiVaThoiGianMobile.html) |
| S02 | Kết quả/trạng thái yêu cầu | [Desktop](prototype/patient-status/KetQuaGuiYeuCau.html) | [Mobile](prototype/patient-status-mobile/KetQuaGuiYeuCauMobile.html) |
| S03 | Đề nghị thời gian khác và phản hồi | [Desktop](prototype/patient-reschedule/KetQuaDeNghiThoiGianKhac.html) | [Mobile](prototype/patient-reschedule-mobile/KetQuaDeNghiThoiGianKhacMobile.html) |
| S04 | Chi tiết yêu cầu phía nhân viên | [Desktop](prototype/staff-detail/ChiTietYeuCauNhanVien.html) | [Mobile](prototype/staff-detail-mobile/ChiTietYeuCauNhanVienMobile.html) |
| S05 | Danh sách yêu cầu | [Desktop](prototype/staff-requests/DanhSachYeuCau.html) | [Mobile](prototype/staff-requests-mobile/DanhSachYeuCauMobile.html) |
| S06 | Kết quả xác nhận | [Desktop](prototype/staff-confirmed/KetQuaXacNhan.html) | [Mobile](prototype/staff-confirmed-mobile/KetQuaXacNhanMobile.html) |

[Bảng thành phần và trạng thái](prototype/components/Sheet.html). Các màn kết quả đọc trạng thái thực; mở trực tiếp có thể hiện chờ/chưa xác nhận hoặc không tìm thấy. Để trình diễn đúng luồng, bắt đầu từ trang đặt lịch.

## Tài liệu nguồn và lịch sử

- [Design System nguồn ban đầu](assets/an-tâm-healthcare-portal-design-system.md) và thư mục `assets` giữ snapshot 21/11/2026 để đối chiếu; không dùng các HTML cũ để demo luồng mới.
- [Review trước sửa](REVIEW-2026-12-01.md), [kiểm chứng vòng sửa trước](FIX-VERIFICATION-2026-12-01.md), [nhật ký thực hiện](IMPLEMENTATION-LOG.md).
- [Đối chiếu Design System](DESIGN-SYSTEM-REVIEW.md), [nguồn skills](../../.agents/skills/STITCH-SKILLS-SOURCE.md).

## Cách nhóm góp ý

Thử đặt lịch, thay bác sĩ/ngày, gửi khi thiếu trường, thử lại sau lỗi; thử cả đồng ý và từ chối đổi giờ. Kiểm tra thông tin người đặt/người khám, giờ đã chốt và trạng thái có đúng nhau ở các màn hay không. Dùng bàn phím trong hộp thoại, kiểm tra nội dung dài ở mobile.

Ghi màn hình, thao tác, kết quả mong đợi và kết quả thực tế; có thể dùng [mẫu issue góp ý thiết kế](../../.github/ISSUE_TEMPLATE/design-review.md). Dữ liệu và lỗi mạng trong demo là mô phỏng; không có backend hoặc gửi thông báo thật. Chưa tạo dữ liệu phỏng vấn/khảo sát người dùng.