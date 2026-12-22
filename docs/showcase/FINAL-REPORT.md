# Báo cáo tổng kết Healthcare Portal

[Mục lục dành cho giảng viên](../SUBMISSION-INDEX.md) · [Kiểm kê 36 đầu ra](../course/SDLC-AUDIT.md) · [Database/ERD](../implementation/DATABASE-DESIGN.md) · [Báo cáo kiểm thử tổng hợp](../implementation/TEST-EXECUTION-REPORT.md).

## Mục tiêu và phạm vi

Healthcare Portal là sản phẩm web cuối kỳ môn Quản lý dự án với Agile/Scrum. Nhóm bắt đầu từ tài liệu tìm hiểu, tập trung lịch hẹn rồi xây hành trình bốn vai trò. [PRD](../product-requirements/PRD.md) và [Business Rules](../product-requirements/BUSINESS-RULES.md) là nguồn phạm vi.

Người bệnh tìm bác sĩ, đặt cho mình/người thân và theo dõi kết quả. Lễ tân điều phối lịch/tiếp đón. Bác sĩ xử lý lượt khám được phân công. Quản trị quản lý danh mục/tài khoản. Thuốc, tin nhắn và thông báo là các phần hỗ trợ theo mã nguồn.

## Quá trình SDLC

| Giai đoạn | Đầu ra |
|---|---|
| Research & Discovery | Vấn đề, giả định, proto-personas, vision/canvas, kế hoạch phỏng vấn và sổ nguồn. |
| Design & Prototype | Stitch, DESIGN.md, screen map, prototype và gallery React theo vai trò. |
| Requirements | PRD, rules, backlog, 28 stories/84 AC, dữ liệu thử và truy vết. |
| Vibe coding | React/TypeScript/Vite, Supabase, issue/PR và kiểm cả FE/BE. |
| Verification & Release | Unit, SQL/RLS, E2E fixture và hosted theo nguồn riêng, deployment register và hướng dẫn. |
| Final delivery | [Sáu đầu ra](FINAL-SUBMISSION.md), slide và retrospective. |

[Ma trận 36 mục](../course/SYLLABUS-CHECKLIST.md) phân biệt artifact với hoạt động thực tế.

## Kiến trúc và quy tắc chính

Frontend React/TypeScript/Vite. Supabase cung cấp Auth, PostgreSQL/RLS, RPC, Storage private và Realtime. Repository có 9 migration. [Kiến trúc](../implementation/ARCHITECTURE-WEB-SUPABASE.md), [contract](../implementation/SUPABASE-CONTRACT.md).

Server kiểm quyền. Hồ sơ liên kết bằng ID. Pending chưa giữ chỗ, đồng ý giờ đề nghị chưa tự confirmed. Lệnh ghi kiểm revision/idempotency theo contract. Tiếp đón yêu cầu confirmed đúng ngày Việt Nam.

## Tiến độ và chất lượng

[Snapshot](PROJECT-FINAL-SNAPSHOT.json): 71/71 mục Done, 0 PR mở tại thời điểm kiểm sau merge #73, mã nền main dd892c7d4d6cd82deaa7b67456c8fc526a208d7b. Số mục gồm issue và PR. Done theo quyết định người phụ trách, không xác nhận thay UAT/đóng góp.

[Summary](../implementation/evidence/remaining-ac-accessibility/summary.json) tại 4caa67b ghi 63 unit, 134 SQL/RLS PGlite, 231 E2E fixture đạt. 96 quét axe: 0 vi phạm xác định, 39 lượt cần xem thủ công. Hosted read-only 17 ca thuộc phiên riêng.

[Hosted QA trước](../implementation/evidence/selected-release-qa/README.md) ghi 41 API và 4 public UI đạt tại 3773b2e, có Realtime/cleanup. Không gộp khác SHA thành lần kiểm main hiện tại. Đợt hồ sơ không chạy test app mới.

## Dùng AI và đánh giá kết quả

[AI Skills Kit](../ai-skills/README.md) tập hợp ba skill Discovery, generate-design/enhance-prompt và Presentations có dấu vết áp dụng. Hai mục design-md/manage-design-system ghi riêng do chưa đủ trace hoặc mới review phương án. Bốn kit tự soạn đã được gỡ.

Mỗi mục có nguồn, file skill hoặc nhà cung cấp nền tảng, đầu ra và căn cứ. Artifact/log lịch sử khác tool execution quan sát trực tiếp. Agent thực hiện theo yêu cầu người phụ trách, không suy thành từng thành viên đã tự chạy/review. Giữ nguồn phuryn/pm-skills và google-labs-code/stitch-skills, license đi kèm.

Đã có sản phẩm và kho SDLC truy vết được. [Đánh giá giá trị](PRODUCT-VALUE-ASSESSMENT.md) kết luận theo output kỹ thuật; hiệu quả sử dụng cần dữ liệu người thật. Thanh toán online, AI y tế, push/email nhắc lịch, camera QR và ký số ngoài tích hợp.

## Bàn giao và phát triển tiếp

Cài/chạy theo [apps/web/README.md](../../apps/web/README.md), dùng .env.example và cấu hình Supabase của nhóm. Không đưa khóa riêng vào bài nộp. Migration cần người có quyền áp dụng đúng môi trường. Demo theo [kịch bản](DEMO-SCRIPT.md).

[Retrospective](TEAM-RETROSPECTIVE.md) tổng kết từ artifact. Bản nén bàn giao dùng mã nền main và các tài liệu cập nhật, kèm danh mục file/SHA-256. Các thay đổi thử nghiệm local ngoài phạm vi được giữ riêng.
