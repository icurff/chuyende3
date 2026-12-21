# Kiểm kê đầu ra SDLC của Healthcare Portal

[Mục lục dành cho giảng viên](../SUBMISSION-INDEX.md) · [Ma trận học phần](SYLLABUS-CHECKLIST.md) · [Dữ liệu kiểm kê](SDLC-AUDIT.json)

## Kết quả rà hồ sơ

- 36/36 mục có file không rỗng.
- Đã kiểm 156 file Markdown và 1014 đường dẫn nội bộ.
- Số lỗi file/liên kết: 0.
- Đây là kiểm tổ chức artifact, không phải chạy lại app hoặc nghiệm thu người dùng.

## Phần thực tế còn thiếu theo sổ nguồn

- Nghiên cứu: 0 dòng; [mở nguồn](../../docs/research-discovery/validation/2026-12-02/evidence-register.csv).
- Kết quả UAT: 0 dòng; [mở nguồn](../../docs/uat/RESULTS.csv).
- Biên bản họp: 0 dòng; [mở nguồn](../../docs/agile/MEETING-LOG.csv).
- Chữ ký AC: 84 dòng, 84 NOT_SIGNED_OFF; [mở nguồn](../../docs/product-requirements/AC-SIGNOFF.csv).
- Xác nhận đóng góp: 9 dòng, 9 CHUA_XAC_NHAN; [mở nguồn](../../docs/showcase/MEMBER-CONTRIBUTIONS.csv).

Đánh giá giá trị hiện là định tính khi chưa có outcome thực. Retrospective là phân tích artifact khi chưa có biên bản phiên nhóm. Không tự điền kết quả hoặc chữ ký.

## Đầu ra bổ sung để nộp dễ xem

- [Trang bắt đầu cho giảng viên](../SUBMISSION-INDEX.md).
- [Thiết kế database/ERD](../implementation/DATABASE-DESIGN.md), phân biệt FK vật lý với liên kết JSON.
- [Báo cáo kiểm thử tổng hợp](../implementation/TEST-EXECUTION-REPORT.md), giữ nguồn local/hosted theo phiên.
- Đồng bộ mục lục gốc và đường dẫn ma trận.

## Kiểm kê 36 mục

| Mã | Đầu ra | Artifact | Có file | Trạng thái nội dung |
|---|---|---|---|---|
| W1-01 | Opportunity Backlog | [Mở](../../docs/research-discovery/findings/opportunity-backlog.md) | Có | Có đề xuất ba vấn đề; nhóm review |
| W1-02 | Problem Statement | [Mở](../../docs/research-discovery/findings/problem-statement.md) | Có | Có giả thuyết; cần người thật đối chiếu |
| W1-03 | Target User / Persona | [Mở](../../docs/research-discovery/findings/user-personas.md) | Có | Có proto-personas; chưa xác thực |
| W1-04 | Evidence of problem validation | [Mở](../../docs/research-discovery/validation/fieldwork-pack.md) | Có | Chờ nghiên cứu người thật; chỉ có kế hoạch |
| W1-05 | Business Goal & Expected Outcome | [Mở](../../docs/research-discovery/findings/business-goals-outcomes.md) | Có | Có mục tiêu đề xuất; chưa đo outcome |
| W1-06 | Initial Product Opportunity Canvas | [Mở](../../docs/research-discovery/findings/opportunity-canvas.md) | Có | Có canvas giả thuyết; cần review |
| W2-01 | Product Vision | [Mở](../../docs/research-discovery/findings/product-vision-v2.md) | Có | Có hồ sơ; giá trị chưa xác thực |
| W2-02 | Value Proposition | [Mở](../../docs/research-discovery/findings/product-vision-v2.md) | Có | Có trong Vision; chưa xác thực nhu cầu |
| W2-03 | PRD | [Mở](../../docs/product-requirements/PRD.md) | Có | Có hồ sơ; nhóm review phạm vi/gate |
| W2-04 | User Journey Map | [Mở](../../docs/research-discovery/findings/customer-journey-map.md) | Có | Có journey dự kiến; cần walkthrough thực |
| W2-05 | Product Backlog | [Mở](../../docs/product-requirements/PRODUCT-BACKLOG.md) | Có | Có backlog; người nhận/estimate/Sprint cần xác nhận |
| W2-06 | User Stories and Acceptance Criteria | [Mở](../../docs/product-requirements/USER-STORIES.md) | Có | 28 stories/84 AC; sổ sign-off chưa ký |
| W2-07 | UI/UX Prototype | [Mở](../../docs/design-prototype/README.md) | Có | Có artifact/bằng chứng; không thay UAT |
| W2-08 | Solution Architecture and Database Design | [Mở](../../docs/implementation/ARCHITECTURE-WEB-SUPABASE.md) | Có | Có kiến trúc/contract/migrations; đối chiếu release |
| W3-01 | Development environment | [Mở](../../apps/web/README.md) | Có | Có hướng dẫn môi trường; máy thành viên tự thiết lập theo nguồn |
| W3-02 | Repository and project structure | [Mở](../../docs/PROJECT-MAP.md) | Có | Có repository/bản đồ; phân biệt nhánh/main |
| W3-03 | Database and API foundation | [Mở](../../docs/implementation/SUPABASE-CONTRACT.md) | Có | Có 9 migration và contract; local/hosted theo từng nguồn |
| W3-04 | Initial working application | [Mở](../../docs/implementation/PRODUCT-GALLERY.md) | Có | Có app/report; không mặc định production |
| W3-05 | Pull Requests and code review records | [Mở](../../docs/implementation/reviews/README.md) | Có | Có review kỹ thuật và lịch sử PR; tài liệu mới đang ở PR #73 |
| W4-01 | Core MVP features | [Mở](../../docs/product-requirements/AC-SIGNOFF.csv) | Có | Có mã/test và rà 84 AC; sổ ký nghiệm thu giữ theo nguồn |
| W4-02 | Integrated frontend and backend | [Mở](../../docs/implementation/evidence/selected-release-qa/README.md) | Có | Có hosted QA theo phiên 3773b2e; không tự thay nghiệm thu |
| W4-03 | Test Cases and Test Data | [Mở](../../docs/product-requirements/TEST-DATA.md) | Có | Có fixture/test cases; dữ liệu QA không là research |
| W4-04 | Unit and Integration Test Results | [Mở](../../docs/implementation/TEST-EXECUTION-REPORT.md) | Có | Tổng hợp local/hosted theo từng SHA; không chạy lại trong lượt hồ sơ |
| W4-05 | Updated technical documentation | [Mở](../../docs/implementation/README.md) | Có | Đã đồng bộ trạng thái; thay code cần sửa docs cùng PR |
| W5-01 | Test Execution Report | [Mở](../../docs/implementation/TEST-EXECUTION-REPORT.md) | Có | Có báo cáo tổng hợp và link kết quả gốc, phân biệt UAT |
| W5-02 | Defect Log | [Mở](../../docs/release/DEFECT-LOG.csv) | Có | Có tổng hợp nguồn trước/sau; email partial |
| W5-03 | UAT Results | [Mở](../../docs/uat/UAT-RESULTS.md) | Có | NOT_RUN; không tạo participant/kết quả |
| W5-04 | Deployed MVP | [Mở](../../docs/release/DEPLOYMENT-REGISTER.md) | Có | Đã chọn chuyende3.vercel.app và Supabase; runtime từng phiên ở deployment register |
| W5-05 | Release Notes | [Mở](../../docs/release/RELEASE-NOTES.md) | Có | Có Unreleased; chưa tạo tag/phát hành |
| W5-06 | Product Usage Guide | [Mở](../../docs/release/USER-GUIDE.md) | Có | Có hướng dẫn bốn role; nhóm walkthrough đúng build |
| W6-01 | Final Working Product | [Mở](../../docs/course/CURRENT-STATE.md) | Có | Có web 4 vai trò và bằng chứng kỹ thuật; bàn giao trong phạm vi học phần |
| W6-02 | Complete SDLC Artifact Repository | [Mở](../../docs/SUBMISSION-INDEX.md) | Có | Có mục lục dành cho giảng viên và kiểm kê đủ 36 đường dẫn; hoạt động thật giữ theo sổ |
| W6-03 | AI Skills Kit | [Mở](../../docs/ai-skills/README.md) | Có | Skill nguồn có minh chứng áp dụng; tách review-only và thiếu trace; đã gỡ kit tự soạn |
| W6-04 | Product Value Assessment | [Mở](../../docs/showcase/PRODUCT-VALUE-ASSESSMENT.md) | Có | Đánh giá định tính có nguồn; outcome người dùng chưa đo |
| W6-05 | Final Presentation | [Mở](../../docs/showcase/README.md) | Có | 16 slide PPTX/PDF và lời dẫn khớp snapshot 71/71 Done |
| W6-06 | Team Retrospective | [Mở](../../docs/showcase/TEAM-RETROSPECTIVE.md) | Có | Tổng kết phân tích repository và cải tiến; chưa có phiên họp nhóm |

Dựng từ ma trận bằng tools/audit_sdlc_repository.py. Số file hiện diện không thay thế hoạt động nghiên cứu/UAT hoặc chữ ký. Project Done giữ theo phạm vi người phụ trách đóng.
