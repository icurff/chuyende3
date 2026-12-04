# Healthcare Portal — Product Requirements

**Phạm vi hiện hành:** [PRD web v0.3](PRD-WEB-v0.3.md), mở rộng thành sản phẩm cuối kỳ và dùng Supabase. Bộ v0.2 bên dưới là đường cơ sở giai đoạn trước.

Phiên bản 0.2, ngày 02/12/2026 — đã review logic tài liệu theo yêu cầu người phụ trách. **PRD NHÁP CHO DEMO HỌC PHẦN — chưa được nhóm phê duyệt và chưa được kiểm chứng nhu cầu người thật.** Nhóm đã yêu cầu chuyển sang giai đoạn PRD/User Stories; nghiên cứu nhu cầu tiếp tục song song.

## Đọc theo thứ tự

| Tài liệu | Vai trò |
|---|---|
| [PRD.md](PRD.md) | Vấn đề, mục tiêu, phạm vi demo, yêu cầu chức năng/phi chức năng, dữ liệu và nghiệm thu |
| [BUSINESS-RULES.md](BUSINESS-RULES.md) | Thuật ngữ, ma trận trạng thái, quyền thao tác và bất biến dữ liệu |
| [USER-STORIES.md](USER-STORIES.md) | 16 stories với 64 Acceptance Criteria Given–When–Then |
| [PRODUCT-BACKLOG.md](PRODUCT-BACKLOG.md) | Thứ tự đề xuất, phụ thuộc, rủi ro, refinement và cách chọn Sprint |
| [TRACEABILITY.md](TRACEABILITY.md) | Nguồn → yêu cầu → story → màn hình; D01–D06 đã review logic |
| [REVIEW-2026-12-02.md](reviews/REVIEW-2026-12-02.md) | Các lỗi v0.1, thay đổi v0.2 và giới hạn review |
| [TEST-DATA.md](TEST-DATA.md) | Tình huống/dữ liệu giả và kết quả mong đợi; chưa phải kết quả chạy |

## Cách hiểu trạng thái

- **Nguồn nghiên cứu/giả thuyết:** Vision, personas và problem statement định hướng; chưa có phỏng vấn/quan sát người thật.
- **Hành vi prototype đã kiểm tra:** xem [nghiệm thu 01/12](../design-prototype/reviews/COMPLETION-2026-12-01.md). Kết quả đó không phải nghiệm thu phần mềm sẽ xây theo PRD mới.
- **Quyết định đề xuất cho demo:** phạm vi, trạng thái và tiêu chí trong bộ này là phương án để nhóm review. Không gọi là chính sách được phòng khám xác nhận.
- **Triển khai:** chưa có ứng dụng mới được viết trong giai đoạn tài liệu này. Story chưa được gán Done hoặc cam kết Sprint chỉ vì đã có HTML mẫu.

Khi sửa quy tắc, cập nhật BUSINESS-RULES, story/AC và backlog cùng nhau. Mọi thay đổi phạm vi cần có người quyết định và lý do; chưa có tên thành viên hoặc ngày Sprint được tự gán.

## Nguồn, skill và cách dùng

Đầu vào: [Vision](../research-discovery/findings/product-vision-v2.md), [Problem Statement](../research-discovery/findings/problem-statement.md), [Personas](../research-discovery/findings/user-personas.md), [giả định](../research-discovery/inputs/01-assumptions.md), [DESIGN.md v1.2](../design-prototype/DESIGN.md), [prototype local](../../prototype/README.md) và [điều kiện đưa bằng chứng vào PRD](../research-discovery/validation/2026-12-02/06-team-and-prd-gate.md).

Skill đã áp dụng: `prioritize-features`, file gốc `C:/Users/ACER/.codex/skills/prioritize-features/SKILL.md`; [bản trong repo](../../.agents/skills/prioritize-features/SKILL.md), nguồn [phuryn/pm-skills](https://github.com/phuryn/pm-skills). Đánh giá impact, effort, risk và alignment bằng định tính; ưu tiên mục tiêu demo và phụ thuộc, không tính điểm từ dữ liệu chưa có.

Các tài liệu PRD/User Stories do agent tổng hợp từ nguồn trên, cần nhóm rà; không tự nhận đã chạy skill `create-prd` hay `user-stories` không có trong phiên.

## Việc nhóm cần làm trước Vibe Code

1. Người phụ trách đọc kết quả review v0.2 và xác nhận phạm vi/điểm khác nghiệp vụ thực tế nếu có; không cần lặp lại review tĩnh đã làm.
2. Cả nhóm review các nhánh xác nhận/đổi giờ/từ chối, ghi điểm chưa đồng ý bằng mã BR/US/AC.
3. Người triển khai và người kiểm tra chia task, ước lượng sau refinement; chưa chọn công nghệ, backend hoặc lịch Sprint bằng tài liệu này.
4. Tiếp tục [tuyển người nghiên cứu](../research-discovery/validation/2026-12-02/README.md); cập nhật các nhận định khi có bằng chứng thật.