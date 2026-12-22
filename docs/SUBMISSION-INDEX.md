# Healthcare Portal — Mục lục dành cho giảng viên

Sản phẩm web cuối kỳ môn **Quản lý dự án với Agile/Scrum**. Trang này dẫn tới đầu ra chính, mã nguồn và bằng chứng để giảng viên xem mà không phải tìm trong các thư mục lịch sử.

## Sáu đầu ra cuối kỳ

| Đầu ra | Mở trước | Nguồn và phần hỗ trợ |
|---|---|---|
| Final Working Product | [Web của nhóm](https://chuyende3.vercel.app), [hướng dẫn sử dụng](release/USER-GUIDE.md) | [Mã React/Vite](../apps/web/README.md), [Supabase](../supabase/README.md), [sổ môi trường](release/DEPLOYMENT-REGISTER.md) |
| Complete SDLC Artifact Repository | [Kiểm kê 36 đầu ra](course/SDLC-AUDIT.md) | [Ma trận học phần](course/SYLLABUS-CHECKLIST.md), [bản đồ repository](PROJECT-MAP.md) |
| AI Skills Kit | [Skill có nguồn và minh chứng](ai-skills/README.md) | [Usage log](ai-skills/USAGE-LOG.csv), [nguồn/license](ai-skills/SOURCES.md), [manifest](ai-skills/manifest.json) |
| Product Value Assessment | [Đánh giá đầy đủ: ba tình huống, BG-01..04 và đánh đổi](showcase/PRODUCT-VALUE-ASSESSMENT.md) | [Business Goals](research-discovery/findings/business-goals-outcomes.md), [bảng evidence](showcase/OUTCOME-EVIDENCE-SHEET.md) |
| Final Presentation | [PowerPoint](showcase/Healthcare-Portal-Final.pptx), [PDF](showcase/Healthcare-Portal-Final.pdf) | [Lời trình bày](showcase/FINAL-PRESENTATION.md), [kịch bản demo](showcase/DEMO-SCRIPT.md) |
| Team Retrospective | [Bảy bài học và sáu action đề xuất](showcase/TEAM-RETROSPECTIVE.md) | Phân tích từ artifact; [sổ họp](agile/MEETING-LOG.csv) giữ riêng hoạt động thực tế. |

## Xem quá trình SDLC theo thứ tự

| Giai đoạn | Tài liệu chính | Đối chiếu thêm |
|---|---|---|
| Research & Discovery | [Vấn đề](research-discovery/findings/problem-statement.md), [Vision](research-discovery/findings/product-vision-v2.md), [Personas](research-discovery/findings/user-personas.md) | [Giả định](research-discovery/inputs/01-assumptions.md), [ưu tiên](research-discovery/inputs/02-prioritized-assumptions.md), [kịch bản phỏng vấn](research-discovery/inputs/03-interview-guide.md), [Canvas](research-discovery/findings/opportunity-canvas.md) |
| Design & Prototype | [Design System](design-prototype/DESIGN.md), [prototype](design-prototype/prototype/README.md) | [Screen map](implementation/FRONTEND-SCREEN-MAP.md), [review/sửa prototype](design-prototype/reviews/FIX-VERIFICATION-2026-12-01.md) |
| Requirements | [PRD](product-requirements/PRD.md), [28 stories/84 AC](product-requirements/USER-STORIES.md) | [Rules](product-requirements/BUSINESS-RULES.md), [backlog](product-requirements/PRODUCT-BACKLOG.md), [truy vết](product-requirements/TRACEABILITY.md) |
| Development | [Kiến trúc](implementation/ARCHITECTURE-WEB-SUPABASE.md), [thiết kế database/ERD](implementation/DATABASE-DESIGN.md) | [API/RPC và quyền](implementation/SUPABASE-CONTRACT.md), [9 migrations](../supabase/migrations/), [lịch sử PR](https://github.com/icurff/chuyende3/pulls?q=is%3Apr+is%3Amerged) |
| Verification | [Báo cáo kiểm thử tổng hợp](implementation/TEST-EXECUTION-REPORT.md) | [Ca và dữ liệu thử](product-requirements/TEST-DATA.md), [defect log](release/DEFECT-LOG.csv), [UAT](uat/UAT-RESULTS.md), [sổ AC](product-requirements/AC-SIGNOFF.csv) |
| Delivery | [Báo cáo tổng kết](showcase/FINAL-REPORT.md), [release notes](release/RELEASE-NOTES.md) | [Cách triển khai](implementation/VERCEL-DEPLOY.md), [bộ bàn giao](showcase/FINAL-SUBMISSION.md) |

## Xem cách nhóm làm Agile và dùng AI

[GitHub Project](https://github.com/users/nguyenthaison2408/projects/2) quản lý issue/PR. [Decision Log](agile/DECISIONS.md), [Charter](agile/TEAM-CHARTER.md), [Sprint Plan](agile/SPRINT-PLAN.md) và [bảng đóng góp](showcase/MEMBER-CONTRIBUTIONS.csv) ghi theo nguồn.

Một tuyến truy vết để hỏi nhóm: **US-W05** trong User Stories, quy tắc chọn đúng người khám trong Business Rules, mã trong apps/web/src/portal và ca TD-W03 trong Test Data. Kết quả theo từng AC xem [AC readiness](product-requirements/reviews/AC-READINESS.csv); chữ ký xem sổ AC riêng.

## Cách đọc trạng thái

- **Có artifact:** file tồn tại và có nội dung, có thể mở trong repo.
- **Có bằng chứng kỹ thuật:** báo cáo ghi môi trường, phiên bản và ca đã chạy.
- **Chưa có hoạt động thực tế:** hồ sơ chuẩn bị không thay kết quả nghiên cứu/UAT hoặc biên bản họp.

[Kiểm kê](course/SDLC-AUDIT.md) đọc các sổ nguồn để chỉ rõ phần còn thiếu. Nhu cầu/outcome người dùng chưa được xác nhận; UAT, chữ ký AC và xác nhận đóng góp giữ theo nguồn, dù Project đã Done.

[PR #73](https://github.com/icurff/chuyende3/pull/73) đã merge vào main tại dd892c7. [Snapshot bàn giao](showcase/PROJECT-FINAL-SNAPSHOT.json) ghi SHA và trạng thái GitHub tại thời điểm kiểm. Các đường dẫn tương đối mở hồ sơ cùng nhánh; [checklist trước khi nộp](showcase/SUBMISSION-READINESS.md) phân biệt phần đã chuẩn bị với phần cần nhóm xác nhận.
