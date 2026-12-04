# Bản đồ project sau sắp xếp — 03/12/2026

**Hiện hành 04/12/2026:** ứng dụng web ở [apps/web](../apps/web/README.md), backend chuẩn bị ở [supabase](../supabase/README.md), [screen map](implementation/FRONTEND-SCREEN-MAP.md) và [gallery](implementation/PRODUCT-GALLERY.md).

Điểm vào chính là README ở gốc repository. Sắp xếp này đổi vị trí và liên kết tài liệu, không thay đổi nghiệp vụ hoặc viết ứng dụng mới.

**Bổ sung 04/12/2026:** ứng dụng mới ở [apps/web](../apps/web/README.md); kế hoạch triển khai/backend ở [docs/implementation](implementation/README.md), phân công hiện hành ở [team](team/VIBE-CODING-3-DEVELOPERS.md).

## Nên đọc gì?

1. Muốn code: [PRD](product-requirements/PRD.md) → [quy tắc](product-requirements/BUSINESS-RULES.md) → [User Stories](product-requirements/USER-STORIES.md) → [backlog](product-requirements/PRODUCT-BACKLOG.md).
2. Muốn xem giao diện: [DESIGN.md](design-prototype/DESIGN.md), rồi chạy [prototype](../prototype/README.md).
3. Muốn làm research: [mục lục research](research-discovery/README.md); đọc findings, tuyển người bằng bộ validation. Inputs là lịch sử, không phải kết quả phỏng vấn.
4. Muốn báo cáo kết quả đã làm: [nghiệm thu prototype](design-prototype/reviews/COMPLETION-2026-12-01.md) và [review PRD](product-requirements/reviews/REVIEW-2026-12-02.md).

## Vị trí cũ → vị trí mới

Các đường dẫn dưới đây tính từ gốc repo; cột đường dẫn cũ là chỉ dẫn tra cứu, không phải đường dẫn hiện còn tồn tại.

| Nhóm | Vị trí cũ | Vị trí mới |
|---|---|---|
| Bản chạy demo | `docs/design-prototype/prototype/` | `prototype/` |
| Bảy research inputs | Các file đánh số ở gốc `docs/research-discovery/` | `docs/research-discovery/inputs/` |
| Sáu research outputs | `docs/research-discovery/outputs/` | `docs/research-discovery/findings/` |
| Bộ nghiên cứu nhu cầu | `docs/research-discovery/outputs/need-validation-2026-12-02/` | `docs/research-discovery/validation/2026-12-02/` |
| Review/nhật ký thiết kế | Các file review/completion/log ở gốc design-prototype | `docs/design-prototype/reviews/` |
| Tài nguyên xuất 21/11 | `docs/design-prototype/assets/` | `docs/design-prototype/archive/2026-11-21/` |
| Snapshot/kết quả kỹ thuật | `docs/design-prototype/snapshots/` | `docs/design-prototype/evidence/` |
| Báo cáo review PRD | `docs/product-requirements/REVIEW-2026-12-02.md` | `docs/product-requirements/reviews/REVIEW-2026-12-02.md` |
| Tài liệu đồ án khác trên máy | `output/` | `local-only/output/`, không đưa lên GitHub |
| Tệp Word khôi phục trên máy | `temp_word/` | `local-only/temp_word/`, không đưa lên GitHub |

## Quy ước bổ sung về sau

- Tài liệu đang dùng đặt ở gốc từng giai đoạn; kết quả review vào `reviews/`.
- Bằng chứng kỹ thuật có ngày, nguồn và phiên bản đặt vào `evidence/`. Không sửa ZIP/ảnh/JSON để khớp một kết luận mong muốn.
- Research ghi rõ nguồn, giả thuyết và mức chưa biết; bộ chuẩn bị theo ngày vào `validation/`. Dữ liệu người thật thô không công khai trong repository.
- Thư mục `.agents/skills/` giữ cấu trúc chuẩn và nội dung skill; [mục lục skills](../.agents/skills/README.md) chỉ để tra cứu.
- `prototype/` hiện là HTML demo đã xuất, chưa phải ứng dụng Vibe Coding mới. Từ 04/12 app React mới nằm ở apps/web; không tạo trong thư mục dự án vku-survey.

## Bảo toàn và giới hạn

Trước di chuyển đã có bản sao lưu cục bộ ngoài repository. Không xóa file tài liệu; chỉ bỏ thư mục nguồn khi đã rỗng. Các file không phải Markdown được đối chiếu hash để bảo toàn nội dung, gồm HTML, ảnh, JSON, CSV, ZIP và tài liệu Word. Markdown được chỉnh liên kết và mục lục; các báo cáo vẫn giữ ý nghĩa và ngày nguồn ban đầu.

Đường dẫn nội bộ được cập nhật theo vị trí mới. Các permalink gắn commit cũ trong báo cáo review vẫn giữ nguyên để xem đúng phiên bản lịch sử; liên kết đã gửi trong chat tới nhánh main có thể cần dùng bảng tra cứu này. Các bản tải xuống/nguồn bên ngoài repository như `D:/Healthcare-Portal` vẫn được giữ nguyên, không coi là bản mới được đồng bộ tự động.
## Kiểm tra sau di chuyển

Đã kiểm tra các liên kết Markdown của tài liệu dự án và liên kết tĩnh của bản demo; không còn đích nội bộ thiếu trong phạm vi kiểm tra. Server tại thư mục mới trả HTTP 200 cho trang bắt đầu, manifest và 13 màn; luồng gửi yêu cầu → kết quả → chi tiết nhân viên giữ dữ liệu trong hồ sơ trình duyệt độc lập, không ghi nhận pageerror. Xem [smoke check](design-prototype/evidence/2026-12-03/reorganization-smoke.json). Đây là kiểm tra sau đổi thư mục, không phải nghiệm thu đầy đủ PRD v0.2.
