# Design System & Prototype

**Giao diện web hiện hành:** [DESIGN-WEB-v2.md](DESIGN-WEB-v2.md) và [gallery web](../implementation/PRODUCT-GALLERY.md). Tài nguyên Stitch/HTML trước đây giữ nguyên theo ngày nguồn.

Mục lục cập nhật 03/12/2026. Bản quy tắc hiện hành: [DESIGN.md v1.2](DESIGN.md). Project: [Cổng Đặt Lịch Khám Agile](https://stitch.google.com/projects/17731225245642953956).

## Đang dùng

| Cần xem | Đường dẫn |
|---|---|
| Màu, chữ, bố cục, component và trạng thái áp dụng | [DESIGN.md](DESIGN.md) |
| Chạy bản demo HTML | [prototype/README.md](../../prototype/README.md) — thư mục ở gốc repository |
| Nghiệm thu bản demo ngày 01/12 | [COMPLETION-2026-12-01.md](reviews/COMPLETION-2026-12-01.md) |
| Bằng chứng cuối | [evidence/2026-12-01/completed/](evidence/2026-12-01/completed/) |
| PRD/User Stories sau review | [Product Requirements v0.2](../product-requirements/README.md) |

Prototype có 6 desktop, 6 mobile và 1 component/state sheet. Báo cáo kỹ thuật thuộc phiên bản prototype ngày 01/12; các yêu cầu mới của PRD v0.2 chưa tự được áp dụng vào HTML này. Trong lần kiểm tra hosted 01/12 có lỗi 502; dùng hướng dẫn local để trình diễn.

## Reviews — lịch sử và căn cứ

| Tài liệu | Vai trò |
|---|---|
| [DESIGN-SYSTEM-REVIEW.md](reviews/DESIGN-SYSTEM-REVIEW.md) | Đối chiếu và phương án tránh Design System trùng |
| [REVIEW-2026-12-01.md](reviews/REVIEW-2026-12-01.md) | Các vấn đề trước sửa |
| [FIX-VERIFICATION-2026-12-01.md](reviews/FIX-VERIFICATION-2026-12-01.md) | Kiểm chứng vòng sửa trước |
| [COMPLETION-2026-12-01.md](reviews/COMPLETION-2026-12-01.md) | Kết quả bản cuối đã kiểm tra |
| [IMPLEMENTATION-LOG.md](reviews/IMPLEMENTATION-LOG.md) | Nhật ký triển khai thiết kế/prototype |

Không lấy báo cáo trước sửa làm hiện trạng mới nhất. Không lấy 69 ca kỹ thuật làm số người dùng hoặc bằng chứng nhu cầu.

## Evidence và archive

- `evidence/2026-12-01/completed/`: ZIP nguồn cuối, JSON kết quả và ảnh chụp được báo cáo nghiệm thu tham chiếu.
- Các file khác cùng ngày ở `evidence/2026-12-01/`: bằng chứng các vòng trước, giữ để đối chiếu.
- [archive/2026-11-21/](archive/2026-11-21/README.md): Design System gốc và sáu HTML xuất cũ, tên tiếng Việt giữ nguyên. Không dùng để chạy luồng mới.

Các ZIP, HTML, ảnh và JSON nguồn được giữ nguyên nội dung trong lần sắp xếp thư mục. `.agents/skills/` vẫn ở gốc theo vị trí công cụ sử dụng; xem [nguồn Stitch skills](../../.agents/skills/STITCH-SKILLS-SOURCE.md).

[Phân công thiết kế ban đầu](../team/Phan-cong-nhom-Design-System-Prototype-Stitch.docx). Góp ý ghi màn hình, thao tác, kết quả mong đợi/thực tế và bằng chứng bằng dữ liệu mẫu; dùng [issue template](../../.github/ISSUE_TEMPLATE/design-review.md).