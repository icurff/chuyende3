# Vibe Coding — bắt đầu bằng giao diện

**Ngày:** 04/12/2026 · **Mục tiêu hiện tại:** xem concept và thử luồng trước khi nối backend.

## Mở bản đang chạy

Ứng dụng mới: [apps/web](../../apps/web/README.md). Cài bằng `npm ci`, chạy `npm run dev` trong thư mục đó. Không cần chạy bản HTML cũ để mở React.

Đã có các khu vực:
- Người đặt: chọn bác sĩ/ngày/giờ, đặt cho mình/người thân, gửi yêu cầu.
- Tra cứu: nhập mã, xem trạng thái, đồng ý/từ chối đề nghị giờ mới.
- Lễ tân: danh sách/tìm/lọc, chi tiết, đề nghị giờ khác, xác nhận giờ khám.
- Chung: lịch sử theo từng yêu cầu, nhãn trạng thái, lỗi dữ liệu, reset có xác nhận, responsive desktop/tablet/mobile.

React dùng cùng một provider localStorage; không tách hai bộ dữ liệu theo vai trò. Bác sĩ/người đặt và lịch đều là mẫu. Chưa có backend hay xác thực thật. Không lấy kết quả UI làm bằng chứng nhu cầu người dùng.

## Tài liệu để bắt đầu làm việc

1. [Phân công 3 người triển khai, bạn phụ trách QA/sửa lỗi](../team/VIBE-CODING-3-DEVELOPERS.md).
2. [Đề xuất backend và hợp đồng API](BACKEND-PROPOSAL.md).
3. [Hướng dẫn chạy/test và cấu trúc mã](../../apps/web/README.md).
4. [Báo cáo kiểm tra concept](CONCEPT-REVIEW-2026-12-04.md).
5. [PRD và backlog gốc](../product-requirements/README.md).

Bản giao diện được dựng theo [DESIGN.md](../design-prototype/DESIGN.md) và nghiệp vụ v0.2, không tuyên bố đã đồng bộ mới từ Stitch. Các HTML ở `prototype/` vẫn là tài nguyên tham chiếu lịch sử. Chưa đánh dấu toàn bộ 16 stories/64 AC Done.

## Ranh giới giai đoạn này

Cần xem lại concept cùng nhóm trước khi hoàn thiện chi tiết và tích hợp. Nghiên cứu nhu cầu thật vẫn thiếu người tham gia. Thời gian giao task và tên thành viên do nhóm bổ sung theo năng lực thực tế; tài liệu không tự gán tên hoặc estimate.
