# Healthcare Portal — Lời trình bày cuối kỳ

## 1. Healthcare Portal

Giới thiệu sản phẩm và mở trang tổng quan. Nhóm học phần có 9 người, phối hợp kỹ thuật qua 4 tài khoản GitHub. Báo cáo phạm vi học phần hiện có.

Nguồn:
- [docs/product-requirements/PRD.md](../../docs/product-requirements/PRD.md)
- [docs/showcase/FINAL-SUBMISSION.md](../../docs/showcase/FINAL-SUBMISSION.md)
- [docs/implementation/evidence/remaining-ac-accessibility/home-desktop.png](../../docs/implementation/evidence/remaining-ac-accessibility/home-desktop.png)
- [apps/web/src/portal/Home.tsx](../../apps/web/src/portal/Home.tsx)

## 2. Ba vấn đề cần giải quyết

Dùng tình huống đặt lịch cho người thân để giải thích ba rủi ro: nhầm trạng thái, nhầm danh tính và đứt bàn giao. Chỉ vào cột cách xử lý; nói rõ đây là tình huống minh họa từ tài liệu ban đầu, không phải câu trả lời phỏng vấn.

Nguồn:
- [docs/research-discovery/findings/owner-opportunity-brief.md](../../docs/research-discovery/findings/owner-opportunity-brief.md)
- [docs/product-requirements/USER-STORIES.md](../../docs/product-requirements/USER-STORIES.md)
- [docs/implementation/SUPABASE-CONTRACT.md](../../docs/implementation/SUPABASE-CONTRACT.md)

## 3. Giá trị mà sản phẩm hướng tới

Đi lần lượt theo bảng bốn vai trò. Người bệnh tạo yêu cầu và xác định người khám; lễ tân điều phối, xác nhận và tiếp đón; bác sĩ tạo phiếu khám, tài liệu; quản trị giữ danh mục và tài khoản. Kết nối đầu ra mỗi vai trò với bước tiếp theo. Giá trị hướng tới chưa phải kết quả đã đo.

Nguồn:
- [docs/showcase/PRODUCT-VALUE-ASSESSMENT.md](../../docs/showcase/PRODUCT-VALUE-ASSESSMENT.md)
- [docs/product-requirements/USER-STORIES.md](../../docs/product-requirements/USER-STORIES.md)
- [docs/implementation/SUPABASE-CONTRACT.md](../../docs/implementation/SUPABASE-CONTRACT.md)

## 4. Thiết kế để thao tác rõ ràng

Chỉ trực tiếp ảnh giao diện React: màu chính, form chọn hồ sơ và trạng thái lịch. Giải thích DESIGN.md là quy tắc chung, Stitch phục vụ prototype và React là bản triển khai. Ảnh trong slide là local với dữ liệu QA, không phải ảnh bệnh án thật.

Nguồn:
- [docs/design-prototype/DESIGN.md](../../docs/design-prototype/DESIGN.md)
- [docs/implementation/PRODUCT-GALLERY.md](../../docs/implementation/PRODUCT-GALLERY.md)
- [docs/implementation/evidence/remaining-ac-accessibility/home-desktop.png](../../docs/implementation/evidence/remaining-ac-accessibility/home-desktop.png)
- [docs/implementation/evidence/remaining-ac-accessibility/home-mobile.png](../../docs/implementation/evidence/remaining-ac-accessibility/home-mobile.png)

## 5. Từ yêu cầu đến lượt khám

Theo mũi tên từ trái sang phải hàng trên, xuống hàng dưới rồi đi từ phải sang trái. Nhấn mạnh phản hồi đồng ý vẫn chưa là confirmed; tiếp đón phải đúng ngày Việt Nam; kết quả chỉ mở cho người có quyền.

Nguồn:
- [docs/product-requirements/BUSINESS-RULES.md](../../docs/product-requirements/BUSINESS-RULES.md)
- [docs/product-requirements/USER-STORIES.md](../../docs/product-requirements/USER-STORIES.md)
- [docs/implementation/SUPABASE-CONTRACT.md](../../docs/implementation/SUPABASE-CONTRACT.md)

## 6. Yêu cầu có đường truy vết

Mở USER-STORIES.md tại US-W05. AC1 kiểm dữ liệu sau trim; AC2 kiểm chủ hồ sơ bằng ID; AC3 trả pending và không nhân đôi khi retry. Dùng ba hàng để giải thích cách từ yêu cầu suy ra ca kiểm, không chỉ báo tổng số AC.

Nguồn:
- [docs/product-requirements/USER-STORIES.md](../../docs/product-requirements/USER-STORIES.md)
- [docs/implementation/reviews/AC-REMAINING-57-REVIEW.md](../../docs/implementation/reviews/AC-REMAINING-57-REVIEW.md)
- [docs/product-requirements/AC-SIGNOFF.csv](../../docs/product-requirements/AC-SIGNOFF.csv)
- [docs/implementation/SUPABASE-CONTRACT.md](../../docs/implementation/SUPABASE-CONTRACT.md)

## 7. Kiến trúc và quyền truy cập

Đi từ UI React qua RPC đến Supabase. Bảng quyền tóm tắt phạm vi chính, không thay contract chi tiết. Lễ tân điều phối lịch nhưng không được đọc tệp khám; bác sĩ làm lượt được phân công. Auth, RLS và Storage private bảo vệ dữ liệu tại server.

Nguồn:
- [docs/implementation/ARCHITECTURE-WEB-SUPABASE.md](../../docs/implementation/ARCHITECTURE-WEB-SUPABASE.md)
- [docs/implementation/SUPABASE-CONTRACT.md](../../docs/implementation/SUPABASE-CONTRACT.md)
- [docs/release/DEPLOYMENT-REGISTER.md](../../docs/release/DEPLOYMENT-REGISTER.md)
- [docs/product-requirements/USER-STORIES.md](../../docs/product-requirements/USER-STORIES.md)

## 8. Theo dõi công việc trên GitHub

Chuyển sang GitHub để mở ví dụ issue #62 và PR #71: đọc việc cần làm, thay đổi, review và CI. Số 71/71 chỉ là snapshot sau PR #73, gồm issue và PR. Không diễn giải thành 71 tính năng hoặc số đo công sức.

Nguồn:
- [docs/showcase/PROJECT-FINAL-SNAPSHOT.json](../../docs/showcase/PROJECT-FINAL-SNAPSHOT.json)
- [https://github.com/users/nguyenthaison2408/projects/2](https://github.com/users/nguyenthaison2408/projects/2)
- [docs/agile/DECISIONS.md](../../docs/agile/DECISIONS.md)

## 9. Những skill đã có minh chứng

Mỗi hàng giải thích đầu vào, skill thực sự có dấu vết và output tương ứng. Mở docs/ai-skills để xem nguồn và mức xác minh. Không coi skill đã cài là skill đã dùng; manage-design-system mới review và design-md chưa đủ trace.

Nguồn:
- [docs/ai-skills/README.md](../../docs/ai-skills/README.md)
- [docs/ai-skills/manifest.json](../../docs/ai-skills/manifest.json)
- [docs/ai-skills/SOURCES.md](../../docs/ai-skills/SOURCES.md)
- [docs/research-discovery/inputs/01-assumptions.md](../../docs/research-discovery/inputs/01-assumptions.md)
- [docs/research-discovery/inputs/02-prioritized-assumptions.md](../../docs/research-discovery/inputs/02-prioritized-assumptions.md)
- [docs/research-discovery/inputs/03-interview-guide.md](../../docs/research-discovery/inputs/03-interview-guide.md)
- [docs/design-prototype/reviews/FIX-VERIFICATION-2026-12-01.md](../../docs/design-prototype/reviews/FIX-VERIFICATION-2026-12-01.md)

## 10. Chất lượng qua các lớp kiểm thử

Giải thích từng lớp kiểm và môi trường: unit, PGlite SQL/RLS, E2E fixture và hosted là các phạm vi khác nhau. Chọn một ca biên để minh họa. Không cộng số ca từ các phiên riêng thành một lượt chạy. Accessibility còn các lượt cần xem thủ công.

Nguồn:
- [docs/implementation/evidence/remaining-ac-accessibility/summary.json](../../docs/implementation/evidence/remaining-ac-accessibility/summary.json)
- [docs/implementation/evidence/selected-release-qa/README.md](../../docs/implementation/evidence/selected-release-qa/README.md)

## 11. Sửa lỗi để giữ đúng hồ sơ

Mở báo cáo PR #71 và ví dụ trong code nếu thầy hỏi. Focus modal có kiểm tra Tab và Shift+Tab, phục hồi focus khi đóng. CSS mới giới hạn patient/auth, không suy toàn bộ nhân viên đạt audit thủ công.

Nguồn:
- [docs/implementation/reviews/AC-REMAINING-57-REVIEW.md](../../docs/implementation/reviews/AC-REMAINING-57-REVIEW.md)
- [docs/implementation/reviews/PR19-FINAL-REVIEW.md](../../docs/implementation/reviews/PR19-FINAL-REVIEW.md)
- [https://github.com/icurff/chuyende3/pull/71](https://github.com/icurff/chuyende3/pull/71)
- [docs/implementation/evidence/2026-12-09/round-02-fix-verification/invalid-member-fixed.png](../../docs/implementation/evidence/2026-12-09/round-02-fix-verification/invalid-member-fixed.png)

## 12. Trình diễn quy trình bốn vai trò

Mở URL đã chọn. Chỉ dùng dữ liệu QA và tài khoản thử được phép, không chiếu thông tin đăng nhập. Tiếp đón đúng ngày Việt Nam và đúng lịch làm việc. Khi không đủ điều kiện, demo lịch tương lai và mở evidence đã ghi có nhãn thay phần tiếp đón.

Nguồn:
- [docs/showcase/DEMO-SCRIPT.md](../../docs/showcase/DEMO-SCRIPT.md)
- [docs/release/USER-GUIDE.md](../../docs/release/USER-GUIDE.md)
- [docs/release/DEPLOYMENT-REGISTER.md](../../docs/release/DEPLOYMENT-REGISTER.md)
- [docs/implementation/evidence/2026-12-04/proposal-desktop.png](../../docs/implementation/evidence/2026-12-04/proposal-desktop.png)

## 13. Giá trị đã xây và phần cần đo

Báo cáo giá trị phân tích ba trường hợp. PV-01 là đề nghị/phản hồi/chốt và cạnh tranh slot trong hosted QA. PV-02 là giữ ID hồ sơ, chặn tham chiếu sai. PV-03 là check-in/record/tệp private theo quyền, phân biệt mở tệp lỗi với không có tệp. Đây là khả năng kỹ thuật có nguồn, chưa phải kết quả giảm chờ hoặc hài lòng. Khuyến nghị giữ hạt nhân lịch–danh tính–quyền và kiểm chứng tác vụ trước mở rộng; khuyến nghị chưa là quyết định nhóm đã biểu quyết.

Nguồn:
- [docs/showcase/PRODUCT-VALUE-ASSESSMENT.md](../../docs/showcase/PRODUCT-VALUE-ASSESSMENT.md)
- [docs/showcase/OUTCOME-EVIDENCE-SHEET.md](../../docs/showcase/OUTCOME-EVIDENCE-SHEET.md)
- [docs/implementation/evidence/selected-release-qa/README.md](../../docs/implementation/evidence/selected-release-qa/README.md)
- [docs/implementation/reviews/INTEGRATION-PR49-59.md](../../docs/implementation/reviews/INTEGRATION-PR49-59.md)

## 14. Bàn giao sản phẩm và mã nguồn

Mở repo theo bốn thư mục để thầy biết tìm mã, migration, tài liệu và công cụ ở đâu. Giải thích React/Vite triển khai trên Vercel, nghiệp vụ và quyền dữ liệu qua Supabase. Nguồn SHA của bản runtime tách với baseline bộ nộp.

Nguồn:
- [docs/showcase/PROJECT-FINAL-SNAPSHOT.json](../../docs/showcase/PROJECT-FINAL-SNAPSHOT.json)
- [docs/release/DEPLOYMENT-REGISTER.md](../../docs/release/DEPLOYMENT-REGISTER.md)
- [docs/release/DELIVERY-SCOPE.md](../../docs/release/DELIVERY-SCOPE.md)
- [docs/implementation/evidence/2026-12-04/product/admin-desktop.png](../../docs/implementation/evidence/2026-12-04/product/admin-desktop.png)

## 15. Sáu đầu ra của bài cuối kỳ

Đi theo sáu đầu ra học phần và vị trí kiểm. Mở docs/SUBMISSION-INDEX.md để truy vết toàn bộ hồ sơ. Sự hiện diện của artifact không tự chứng minh một cuộc họp hay UAT thật đã diễn ra.

Nguồn:
- [docs/showcase/FINAL-SUBMISSION.md](../../docs/showcase/FINAL-SUBMISSION.md)
- [docs/course/SYLLABUS-CHECKLIST.md](../../docs/course/SYLLABUS-CHECKLIST.md)
- [docs/showcase/TEAM-RETROSPECTIVE.md](../../docs/showcase/TEAM-RETROSPECTIVE.md)

## 16. Bài học và hành động cải tiến

Trình bày sáu bài học gắn với việc đã gặp trong repo: cấu hình tích hợp, outputDir test, danh tính và quyền, cleanup, đồng bộ phiên bản và nguồn skill. Kết thúc bằng các hành động cải tiến đề xuất; không phát biểu thay ý kiến từng thành viên.

Nguồn:
- [docs/showcase/TEAM-RETROSPECTIVE.md](../../docs/showcase/TEAM-RETROSPECTIVE.md)
- [docs/implementation/reviews/INTEGRATION-PR49-59.md](../../docs/implementation/reviews/INTEGRATION-PR49-59.md)
- [docs/implementation/reviews/PATIENT-DRAFT-INTEGRATION.md](../../docs/implementation/reviews/PATIENT-DRAFT-INTEGRATION.md)
- [docs/implementation/evidence/selected-release-qa/README.md](../../docs/implementation/evidence/selected-release-qa/README.md)
- [docs/ai-skills/README.md](../../docs/ai-skills/README.md)
