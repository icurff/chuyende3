# Healthcare Portal — Chuyên đề 3

Tài liệu môn Quản lý dự án với Agile/Scrum của nhóm 9 thành viên. Repository tập hợp hồ sơ nghiên cứu, bản thiết kế và các skill để mọi người đọc, trao đổi và kiểm tra quyết định của nhóm.

## Đọc từ đâu?

| Nội dung | Đường dẫn |
|---|---|
| Research & Discovery và bộ đầu ra hiện hành | [Mục lục nghiên cứu](./docs/research-discovery/README.md) |
| Product Requirements — PRD, User Stories và backlog | [Bộ yêu cầu v0.2](./docs/product-requirements/README.md) |
| Design System & Prototype | [Mục lục thiết kế và cách góp ý](./docs/design-prototype/README.md) |
| Quy tắc thiết kế tổng hợp từ Stitch | [DESIGN.md](./docs/design-prototype/DESIGN.md) |
| Phương án giữ/cập nhật Design System | [Design System Review](./docs/design-prototype/DESIGN-SYSTEM-REVIEW.md) |
| Phân công nhóm trên Stitch | [File Word](./docs/team/Phan-cong-nhom-Design-System-Prototype-Stitch.docx) |
| Nguồn và cách dùng các Stitch skills được bổ sung | [Stitch Skills](./.agents/skills/STITCH-SKILLS-SOURCE.md) |

Project Stitch: https://stitch.google.com/projects/17731225245642953956.

## Trạng thái

- Research & Discovery có tài liệu nền và bộ chuẩn bị kiểm chứng nhu cầu ngày 02/12/2026. Nhóm chưa tiếp cận được người tham gia; không coi AI nhập vai hoặc kiểm thử kỹ thuật là dữ liệu người dùng thật.
- Prototype đã có 6 desktop, 6 mobile và state sheet; bản local và kết quả kiểm tra nằm trong [mục thiết kế](./docs/design-prototype/README.md). Snapshot cũ trong assets giữ để đối chiếu.
- Preview hosted stitched.dev trả 502 trong lần kiểm tra 01/12; bản local là phương án demo đã kiểm tra. Chưa có backend hoặc hệ thống vận hành phòng khám thật.
- [Product Requirements v0.2](./docs/product-requirements/README.md) là bản nháp đã review logic cho demo, gồm PRD, quy tắc trạng thái, 16 User Stories/64 AC, backlog và truy vết; xem báo cáo review trong thư mục đó. Chưa được nhóm duyệt, chưa ước lượng/chọn Sprint và chưa nghiệm thu triển khai theo AC mới.
- Dữ liệu trong demo là mẫu; các quy tắc đề xuất chưa phải chính sách cơ sở được xác nhận. Không dùng mã yêu cầu hoặc tab vai trò của demo như cơ chế xác thực dùng thật.

## Góp ý cho nhóm

Mở tab **Issues → New issue** và chọn mẫu **Góp ý thiết kế** nếu mẫu xuất hiện. Hoặc tạo issue có tiêu đề chỉ rõ màn hình/vấn đề và ghi:

1. Màn hình hoặc đường dẫn tài liệu đang xem.
2. Điều chưa rõ/sai và bước tái hiện nếu có.
3. Ảnh đánh dấu hoặc đoạn nội dung liên quan, dùng dữ liệu mẫu.
4. Kết quả mong đợi và đề xuất sửa, kèm lý do.

Ưu tiên nhận xét về trạng thái lịch hẹn, phân biệt người đặt/người khám, luồng xử lý nhân viên, tính nhất quán component và bố cục. Tách lỗi quan sát được khỏi đề xuất cá nhân; chưa thử thì ghi rõ chưa thử.

Người phụ trách tổng hợp và thống nhất thay đổi trước khi tích hợp vào project chính. Không cần mỗi thành viên tự tạo một Design System mới.
