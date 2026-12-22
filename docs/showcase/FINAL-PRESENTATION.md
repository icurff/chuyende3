# Healthcare Portal — Lời trình bày cuối kỳ

## 1. Healthcare Portal

Giới thiệu sản phẩm và mở trang tổng quan. Nhóm học phần có 9 người, phối hợp kỹ thuật qua 4 tài khoản GitHub. Báo cáo phạm vi học phần hiện có.

Nguồn:
- [docs/product-requirements/PRD.md](../../docs/product-requirements/PRD.md)
- [docs/showcase/FINAL-SUBMISSION.md](../../docs/showcase/FINAL-SUBMISSION.md)
- [docs/implementation/evidence/remaining-ac-accessibility/home-desktop.png](../../docs/implementation/evidence/remaining-ac-accessibility/home-desktop.png)
- [apps/web/src/portal/Home.tsx](../../apps/web/src/portal/Home.tsx)

## 2. Ba vấn đề cần giải quyết

Ba vấn đề là rà soát bổ sung từ tài liệu dự án, không phải lịch sử một cuộc họp lựa chọn. Chúng tôi chưa đo tần suất hay hậu quả thực tế.

Nguồn:
- [docs/research-discovery/findings/owner-opportunity-brief.md](../../docs/research-discovery/findings/owner-opportunity-brief.md)

## 3. Giá trị mà sản phẩm hướng tới

Vision, personas và canvas định hướng thiết kế; persona hiện là proto-persona. Business goals là mục tiêu đề xuất, chưa là KPI đã đạt. Không lấy số test làm mức hài lòng.

Nguồn:
- [docs/showcase/PRODUCT-VALUE-ASSESSMENT.md](../../docs/showcase/PRODUCT-VALUE-ASSESSMENT.md)

## 4. Thiết kế để thao tác rõ ràng

Stitch giúp khám phá giao diện; React hiện là mã sản phẩm. Thay React không có nghĩa đã đồng bộ ngược vào Stitch. Kiểm thử prototype chưa chứng minh nhu cầu.

Nguồn:
- [docs/design-prototype/DESIGN.md](../../docs/design-prototype/DESIGN.md)
- [docs/implementation/PRODUCT-GALLERY.md](../../docs/implementation/PRODUCT-GALLERY.md)
- [docs/implementation/evidence/remaining-ac-accessibility/home-desktop.png](../../docs/implementation/evidence/remaining-ac-accessibility/home-desktop.png)
- [docs/implementation/evidence/remaining-ac-accessibility/home-mobile.png](../../docs/implementation/evidence/remaining-ac-accessibility/home-mobile.png)

## 5. Từ yêu cầu đến lượt khám

Cho thấy nhóm hiểu domain. Server kiểm tra quyền, slot và revision; UI không tự biến thao tác thành thành công. Tiếp đón phải đúng hôm nay theo Việt Nam.

Nguồn:
- [docs/product-requirements/BUSINESS-RULES.md](../../docs/product-requirements/BUSINESS-RULES.md)

## 6. Yêu cầu có đường truy vết

Mở một story và AC liên quan. 57 AC còn lại đã được rà trong PR #71, với 44 mục có test local, 11 partial và 2 source-only. Các AC khác có báo cáo trước. Done trên Project phản ánh quyết định đóng công việc, không tạo chữ ký của người nghiệm thu.

Nguồn:
- [docs/product-requirements/USER-STORIES.md](../../docs/product-requirements/USER-STORIES.md)
- [docs/implementation/reviews/AC-REMAINING-57-REVIEW.md](../../docs/implementation/reviews/AC-REMAINING-57-REVIEW.md)
- [docs/product-requirements/AC-SIGNOFF.csv](../../docs/product-requirements/AC-SIGNOFF.csv)

## 7. Kiến trúc và quyền truy cập

Có 8 migration ban đầu và migration advisor hardening thứ 9. Không đưa mật khẩu, token hoặc bệnh án thật lên màn chiếu. Realtime đọc lại theo quyền, không chia sẻ một JSON ghi chung cho mọi vai trò.

Nguồn:
- [docs/implementation/ARCHITECTURE-WEB-SUPABASE.md](../../docs/implementation/ARCHITECTURE-WEB-SUPABASE.md)
- [docs/implementation/SUPABASE-CONTRACT.md](../../docs/implementation/SUPABASE-CONTRACT.md)
- [docs/release/DEPLOYMENT-REGISTER.md](../../docs/release/DEPLOYMENT-REGISTER.md)

## 8. Theo dõi công việc trên GitHub

Mở bảng Project thật. Số 71 gồm các mục issue và PR, không phải 71 tính năng hay 71 task lập trình. Chủ tài khoản yêu cầu đóng #26/#62 rồi #20/#21/#29/#30 trong trao đổi. Giữ tác giả PR và không suy đóng góp cá nhân từ assignee hoặc người merge.

Nguồn:
- [docs/showcase/PROJECT-FINAL-SNAPSHOT.json](../../docs/showcase/PROJECT-FINAL-SNAPSHOT.json)
- [https://github.com/users/nguyenthaison2408/projects/2](https://github.com/users/nguyenthaison2408/projects/2)
- [docs/agile/DECISIONS.md](../../docs/agile/DECISIONS.md)

## 9. Những skill đã có minh chứng

Bộ kit hiện ghi skill thực sự có dấu vết thay vì bốn quy trình tự soạn. Ba skill Discovery ghi tên trong artifact gốc, generate-design/enhance-prompt được nêu trong log sửa prototype, Presentations đã được đọc và dùng Artifact Tool trong phiên slide. Năm lượt lịch sử dựa vào báo cáo đã lưu, chưa có transcript đầy đủ. manage-design-system mới review phương án; design-md có yêu cầu/tài liệu nhưng thiếu trace trực tiếp. Không tính cài sẵn là đã dùng, không gán lượt agent thành đóng góp từng thành viên.

Nguồn:
- [docs/ai-skills/README.md](../../docs/ai-skills/README.md)
- [docs/ai-skills/manifest.json](../../docs/ai-skills/manifest.json)
- [docs/ai-skills/SOURCES.md](../../docs/ai-skills/SOURCES.md)
- [docs/research-discovery/inputs/01-assumptions.md](../../docs/research-discovery/inputs/01-assumptions.md)
- [docs/research-discovery/inputs/02-prioritized-assumptions.md](../../docs/research-discovery/inputs/02-prioritized-assumptions.md)
- [docs/research-discovery/inputs/03-interview-guide.md](../../docs/research-discovery/inputs/03-interview-guide.md)
- [docs/design-prototype/reviews/FIX-VERIFICATION-2026-12-01.md](../../docs/design-prototype/reviews/FIX-VERIFICATION-2026-12-01.md)

## 10. Chất lượng qua các lớp kiểm thử

Nguồn local và axe: remaining-ac-accessibility/summary.json. 39 là rule-scan occurrences chưa kết luận, không phải 39 lỗi xác định hoặc đã xử lý thủ công. Hosted read-only 17 ca thuộc lượt riêng. Hosted mutation 41 ca ở SHA 3773b2e có Realtime và cleanup. Không gộp những bộ test khác SHA thành một kết quả trên main hiện tại.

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

Mã nền hồ sơ là dd892c7 sau merge PR #73; file đồng bộ được lưu trên cùng nhánh bài nộp. Snapshot ghi thời điểm kiểm, không phải bộ đếm PR realtime. Không suy SHA runtime của URL alias từ main. Deployment register lưu bằng chứng từng phiên. Thanh toán online, AI y tế, push/email nhắc lịch, camera QR và ký số ngoài tích hợp.

Nguồn:
- [docs/showcase/PROJECT-FINAL-SNAPSHOT.json](../../docs/showcase/PROJECT-FINAL-SNAPSHOT.json)
- [docs/release/DEPLOYMENT-REGISTER.md](../../docs/release/DEPLOYMENT-REGISTER.md)
- [docs/release/DELIVERY-SCOPE.md](../../docs/release/DELIVERY-SCOPE.md)
- [docs/implementation/evidence/2026-12-04/product/admin-desktop.png](../../docs/implementation/evidence/2026-12-04/product/admin-desktop.png)

## 15. Sáu đầu ra của bài cuối kỳ

Mở FINAL-SUBMISSION.md để dẫn tới đủ 6 đầu ra. Ma trận 36 mục giữ trạng thái của từng loại evidence. Retrospective là phân tích lịch sử repository, không ghi thành biên bản họp chưa diễn ra.

Nguồn:
- [docs/showcase/FINAL-SUBMISSION.md](../../docs/showcase/FINAL-SUBMISSION.md)
- [docs/course/SYLLABUS-CHECKLIST.md](../../docs/course/SYLLABUS-CHECKLIST.md)
- [docs/showcase/TEAM-RETROSPECTIVE.md](../../docs/showcase/TEAM-RETROSPECTIVE.md)

## 16. Bài học và hành động cải tiến

Retrospective là phân tích từ repository, chưa thay biên bản họp nhóm. Các sự việc gồm xung đột package/Playwright, trace ENOENT khi suite dùng chung output, lỗi danh tính/tệp, cleanup medicine còn dose và việc diễn giải sai Skills Kit. Từ đó có RT-A01..06: review contract FE/BE, giữ scripts/suites, thu evidence người dùng, kiểm bản bàn giao, review lượt dùng skill và xác nhận đóng góp. Vai trò và mốc là đề xuất, chưa tự gán người nhận hoặc lịch cam kết. Không nhận ý kiến phân tích của agent là cảm nhận chung của chín thành viên.

Nguồn:
- [docs/showcase/TEAM-RETROSPECTIVE.md](../../docs/showcase/TEAM-RETROSPECTIVE.md)
- [docs/implementation/reviews/INTEGRATION-PR49-59.md](../../docs/implementation/reviews/INTEGRATION-PR49-59.md)
- [docs/implementation/reviews/PATIENT-DRAFT-INTEGRATION.md](../../docs/implementation/reviews/PATIENT-DRAFT-INTEGRATION.md)
- [docs/implementation/evidence/selected-release-qa/README.md](../../docs/implementation/evidence/selected-release-qa/README.md)
- [docs/ai-skills/README.md](../../docs/ai-skills/README.md)
