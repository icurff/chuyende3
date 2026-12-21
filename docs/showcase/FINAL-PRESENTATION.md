# Lời trình bày cuối kỳ

Lời dẫn tương ứng 16 slide. Mở sản phẩm và nguồn khi cần, không đọc toàn bộ nội dung trên màn chiếu.

## 1. Healthcare Portal

Giới thiệu sản phẩm và mở trang tổng quan. Nhóm học phần có 9 người, phối hợp kỹ thuật qua 4 tài khoản GitHub. Báo cáo phạm vi học phần hiện có.

Nguồn: docs/product-requirements/PRD.md, docs/showcase/FINAL-SUBMISSION.md

## 2. Vấn đề và cơ hội

Ba vấn đề là rà soát bổ sung từ tài liệu dự án, không phải lịch sử một cuộc họp lựa chọn. Chúng tôi chưa đo tần suất hay hậu quả thực tế.

Nguồn: docs/research-discovery/findings/owner-opportunity-brief.md

## 3. Giá trị dự kiến và giới hạn

Vision, personas và canvas định hướng thiết kế; persona hiện là proto-persona. Business goals là mục tiêu đề xuất, chưa là KPI đã đạt. Không lấy số test làm mức hài lòng.

Nguồn: docs/showcase/PRODUCT-VALUE-ASSESSMENT.md

## 4. Design system và prototype

Stitch giúp khám phá giao diện; React hiện là mã sản phẩm. Thay React không có nghĩa đã đồng bộ ngược vào Stitch. Kiểm thử prototype chưa chứng minh nhu cầu.

Nguồn: docs/design-prototype/DESIGN.md, docs/implementation/PRODUCT-GALLERY.md

## 5. Luồng sản phẩm xuyên vai trò

Cho thấy nhóm hiểu domain. Server kiểm tra quyền, slot và revision; UI không tự biến thao tác thành thành công. Tiếp đón phải đúng hôm nay theo Việt Nam.

Nguồn: docs/product-requirements/BUSINESS-RULES.md

## 6. PRD, stories và tiêu chí nghiệm thu

Mở một story và AC liên quan. 57 AC còn lại đã được rà trong PR #71, với 44 mục có test local, 11 partial và 2 source-only. Các AC khác có báo cáo trước. Done trên Project phản ánh quyết định đóng công việc, không tạo chữ ký của người nghiệm thu.

Nguồn: docs/product-requirements/USER-STORIES.md, docs/implementation/reviews/AC-REMAINING-57-REVIEW.md, docs/product-requirements/AC-SIGNOFF.csv

## 7. Kiến trúc và dữ liệu dùng chung

Có 8 migration ban đầu và migration advisor hardening thứ 9. Không đưa mật khẩu, token hoặc bệnh án thật lên màn chiếu. Realtime đọc lại theo quyền, không chia sẻ một JSON ghi chung cho mọi vai trò.

Nguồn: docs/implementation/ARCHITECTURE-WEB-SUPABASE.md, docs/implementation/SUPABASE-CONTRACT.md, docs/release/DEPLOYMENT-REGISTER.md

## 8. Tiến độ trên GitHub Project

Mở bảng Project thật. Số 71 gồm các mục issue và PR, không phải 71 tính năng hay 71 task lập trình. Chủ tài khoản yêu cầu đóng #26/#62 rồi #20/#21/#29/#30 trong trao đổi. Giữ tác giả PR và không suy đóng góp cá nhân từ assignee hoặc người merge.

Nguồn: docs/showcase/PROJECT-FINAL-SNAPSHOT.json, https://github.com/users/nguyenthaison2408/projects/2

## 9. AI Skills Kit bốn vai trò

Mở một SKILL.md, prompt và ví dụ tương ứng. Bốn kit healthcare do agent hỗ trợ xây theo dự án. Bộ phuryn/pm-skills giữ nguồn tham khảo. Usage log phân biệt executor=agent với người thực hiện, không coi log agent là xác nhận thành viên.

Nguồn: docs/ai-skills/README.md, docs/ai-skills/USAGE-LOG.csv, docs/ai-skills/manifest.json

## 10. Kết quả kiểm thử đã lưu

Nguồn local và axe: remaining-ac-accessibility/summary.json. 39 là rule-scan occurrences chưa kết luận, không phải 39 lỗi xác định hoặc đã xử lý thủ công. Hosted read-only 17 ca thuộc lượt riêng. Hosted mutation 41 ca ở SHA 3773b2e có Realtime và cleanup. Không gộp những bộ test khác SHA thành một kết quả trên main hiện tại.

Nguồn: docs/implementation/evidence/remaining-ac-accessibility/summary.json, docs/implementation/evidence/selected-release-qa/README.md

## 11. Sửa lỗi và kiểm chứng lại

Mở báo cáo PR #71 và ví dụ trong code nếu thầy hỏi. Focus modal có kiểm tra Tab và Shift+Tab, phục hồi focus khi đóng. CSS mới giới hạn patient/auth, không suy toàn bộ nhân viên đạt audit thủ công.

Nguồn: docs/implementation/reviews/AC-REMAINING-57-REVIEW.md, docs/implementation/reviews/PR19-FINAL-REVIEW.md, https://github.com/icurff/chuyende3/pull/71

## 12. Trình diễn quy trình bốn vai trò

Mở URL đã chọn. Chỉ dùng dữ liệu QA và tài khoản thử được phép, không chiếu thông tin đăng nhập. Tiếp đón đúng ngày Việt Nam và đúng lịch làm việc. Khi không đủ điều kiện, demo lịch tương lai và mở evidence đã ghi có nhãn thay phần tiếp đón.

Nguồn: docs/showcase/DEMO-SCRIPT.md, docs/release/USER-GUIDE.md, docs/release/DEPLOYMENT-REGISTER.md

## 13. Đánh giá giá trị sản phẩm

Đây là đánh giá định tính từ artifact. Chưa có phỏng vấn/UAT thật hoặc baseline trước/sau nên chưa báo giảm chờ, doanh thu hay hài lòng. Mở bảng đánh giá có nguồn cho từng goal. Hoàn thành báo cáo đánh giá không yêu cầu tạo số liệu giả.

Nguồn: docs/showcase/PRODUCT-VALUE-ASSESSMENT.md, docs/showcase/OUTCOME-EVIDENCE-SHEET.md

## 14. Bàn giao sản phẩm cuối kỳ

SHA main đầy đủ và thời điểm xem GitHub ở PROJECT-FINAL-SNAPSHOT.json. Không suy runtime hiện tại từ SHA main, deployment register lưu runtime của từng phiên. Thanh toán online, AI y tế, push/email nhắc lịch, camera QR và ký số ngoài tích hợp.

Nguồn: docs/showcase/PROJECT-FINAL-SNAPSHOT.json, docs/release/DEPLOYMENT-REGISTER.md, docs/release/DELIVERY-SCOPE.md

## 15. Sáu đầu ra nộp cuối kỳ

Mở FINAL-SUBMISSION.md để dẫn tới đủ 6 đầu ra. Ma trận 36 mục giữ trạng thái của từng loại evidence. Retrospective là phân tích lịch sử repository, không ghi thành biên bản họp chưa diễn ra.

Nguồn: docs/showcase/FINAL-SUBMISSION.md, docs/course/SYLLABUS-CHECKLIST.md, docs/showcase/TEAM-RETROSPECTIVE.md

## 16. Bài học và hướng phát triển

Kết thúc bằng một ví dụ cụ thể nhóm có thể giải thích từ issue tới test. Mời thầy phản hồi vào phạm vi và cách đánh giá. Các đề xuất cải tiến trong retrospective chưa được xem là hành động đã có thành viên nhận.

Nguồn: docs/showcase/TEAM-RETROSPECTIVE.md, docs/showcase/FINAL-REPORT.md
