# Design System & Prototype

Thiết kế cho Healthcare Portal web bốn vai trò. Dùng bố cục desktop có sidebar và menu thu gọn trên màn nhỏ; màu medical blue/clinical teal theo hướng MediCare Plus.

| Đầu ra | Nơi đọc |
|---|---|
| Màu, chữ, bố cục, component và trạng thái | [DESIGN.md](DESIGN.md) |
| Màn hình theo vai trò | [Screen Map](../implementation/FRONTEND-SCREEN-MAP.md) |
| Giao diện React đang phát triển | [apps/web](../../apps/web/README.md) |
| Ảnh để nhóm review | [Gallery](../implementation/PRODUCT-GALLERY.md) |
| Hành trình và ngoại lệ | [Customer Journey](../research-discovery/findings/customer-journey-map.md) |
| Điều kiện hành vi | [Business Rules](../product-requirements/BUSINESS-RULES.md) |

## Trình tự thiết kế và review

1. Gắn mỗi màn với persona, tác vụ và trạng thái dữ liệu.
2. Dùng token/component chung; không tạo bộ màu/label riêng cho từng vai trò.
3. Kiểm tra luồng dọc: người bệnh gửi → lễ tân đổi/chốt → QR/tiếp đón → bác sĩ ghi → người bệnh đọc.
4. Review các luồng gia đình, thuốc, chat, danh mục, quyền và lỗi.
5. Thử kích thước 375/768/1440, focus/label/modal và hướng xử lý khi empty/error/conflict.
6. Ghi feedback gắn route, thao tác, expected/actual và ảnh; chuyển thành task có owner.

## Kịch bản prototype để nhóm xem

- Người bệnh tìm bác sĩ, đặt hộ, giải thích trạng thái sau gửi và phản hồi đổi giờ.
- Lễ tân tìm yêu cầu, thử hết chỗ/stale, tiếp đón đúng ngày và gọi khám.
- Bác sĩ mở lịch được phân công, lưu phiếu/đơn thuốc và tải kết quả.
- Người bệnh mở hồ sơ/tệp, thuốc và chat đúng tài khoản.
- Quản trị sửa danh mục/quyền; tài khoản còn lại nhận thay đổi được phép.

Khi chưa có Supabase, các thao tác chạy trên dữ liệu phát triển cục bộ. Muốn kiểm tra dùng chung phải dùng môi trường cloud và tài khoản riêng; công cụ đổi vai trò local không chứng minh phân quyền thật.

## Tài nguyên tham khảo

[Project Stitch](https://stitch.google.com/projects/17731225245642953956), [HTML prototype xuất Stitch](prototype/README.md), reviews/evidence/archive giữ dấu vết giai đoạn thiết kế. Thay đổi React chưa tự đồng bộ ngược sang Stitch. [Bản nguồn tài liệu](../archive/README.md) và Git giúp đối chiếu khi cần.

[Tiếp theo: Product Requirements](../product-requirements/README.md).
