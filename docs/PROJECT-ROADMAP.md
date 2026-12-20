# Lộ trình thực hiện Healthcare Portal

Healthcare Portal là project web cuối kỳ môn Quản lý dự án với Agile/Scrum. Sản phẩm có bốn vai trò: người bệnh, lễ tân, bác sĩ và quản trị. Frontend dùng React, TypeScript, Vite; backend dùng Supabase Auth, PostgreSQL, RLS, RPC, Storage và Realtime.

Nhóm triển khai gồm ba thành viên phát triển và người phụ trách QA/sửa lỗi. [Phân công chi tiết](team/README.md).

## 1. Research & Discovery

**Mục tiêu:** xác định vấn đề, người dùng, giá trị dự kiến và những giả định cần kiểm chứng. Phạm vi phát triển đã được chọn cho bài cuối kỳ; việc có phạm vi không chứng minh nhu cầu thực tế.

Đọc Word và nguồn ban đầu như tài liệu ý tưởng. Đối chiếu sản phẩm tham khảo MediCare Plus để hiểu nhóm chức năng; không dùng kết quả hay số liệu của dự án đó làm bằng chứng của nhóm.

Thực hiện:
1. Mô tả vấn đề và công việc của bốn vai trò.
2. Viết Product Vision, Lean Canvas, proto-personas và hành trình xuyên suốt.
3. Liệt kê giả định, ưu tiên Impact × Risk và chọn giả định cần kiểm chứng trước.
4. Chuẩn bị kịch bản phỏng vấn theo hành vi đã xảy ra; tách phỏng vấn nhu cầu với kiểm thử tác vụ.
5. Ghi nguồn, giới hạn và quyết định; khi chưa có người tham gia thì giữ trạng thái chưa kiểm chứng.

**Đầu ra:** [Problem Statement](research-discovery/findings/problem-statement.md), [Vision](research-discovery/findings/product-vision-v2.md), [Canvas](research-discovery/findings/lean-canvas-v2.md), [Personas](research-discovery/findings/user-personas.md), [Journey](research-discovery/findings/customer-journey-map.md), [Assumptions](research-discovery/assumptions.md), [Priorities](research-discovery/prioritized-assumptions.md), [Interview Guide](research-discovery/interview-guide.md), [Research Plan](research-discovery/research-plan.md).

**Điều kiện bàn giao:** hiểu rõ giả thuyết nào đang dẫn dắt thiết kế, nguồn nào hỗ trợ và dữ liệu nào còn thiếu. Nghiên cứu tiếp tục song song với triển khai; không tự tạo kết quả phỏng vấn.

## 2. Design System & Prototype

**Mục tiêu:** chuyển hành trình thành các màn và tương tác web nhất quán cho bốn vai trò.

Thực hiện:
1. Lập screen map người bệnh, lễ tân, bác sĩ, quản trị và Auth.
2. Dùng [DESIGN.md](design-prototype/DESIGN.md) cho màu, chữ, bố cục, component và trạng thái.
3. Rà luồng đặt lịch → đề nghị → phản hồi → xác nhận → QR → tiếp đón → khám → hồ sơ/kết quả.
4. Rà luồng phụ: gia đình, thuốc, chat, danh mục, tài khoản và quyền.
5. Kiểm tra mobile, bàn phím, empty/error/loading/permission/conflict; ghi feedback gắn màn và tác vụ.

Stitch hỗ trợ khám phá thiết kế. React là giao diện sản phẩm đang phát triển; thay đổi trên React không được coi là đã đồng bộ ngược sang Stitch.

**Đầu ra:** [Design System](design-prototype/DESIGN.md), [screen map](implementation/FRONTEND-SCREEN-MAP.md), [gallery](implementation/PRODUCT-GALLERY.md), kịch bản prototype trong [hướng dẫn thiết kế](design-prototype/README.md).

**Điều kiện bàn giao:** người dùng phân biệt được yêu cầu và lịch đã xác nhận; màn hình có đủ nhánh và quyền, không chỉ có happy path.

## 3. Product Requirements — PRD & User Stories

**Mục tiêu:** mô tả hành vi đủ rõ để ba người chia việc và QA nghiệm thu.

Thực hiện:
1. Chốt phạm vi bằng [PRD](product-requirements/PRD.md).
2. Dùng [Business Rules](product-requirements/BUSINESS-RULES.md) làm nguồn quy tắc.
3. Viết [User Stories và AC](product-requirements/USER-STORIES.md), truy vết tới nhu cầu/màn hình.
4. Sắp [Product Backlog](product-requirements/PRODUCT-BACKLOG.md) theo phụ thuộc, giá trị và rủi ro.
5. Chuẩn bị [Test Data](product-requirements/TEST-DATA.md), phân biệt mã đã có với kết quả đã kiểm chứng.

**Đầu ra:** PRD, Business Rules, User Stories, Product Backlog, [Traceability](product-requirements/TRACEABILITY.md), Test Data.

**Điều kiện bàn giao:** mỗi hạng mục có owner, điều kiện chấp nhận, phụ thuộc và cách kiểm tra. Chưa đánh dấu Done chỉ vì đã có giao diện hoặc test cục bộ.

## 4. Vibe Coding — xây dựng và tích hợp

**Mục tiêu:** hoàn thiện sản phẩm dùng chung theo quyền trên Supabase.

Thực hiện:
1. Chạy ứng dụng và rà mã nền hiện có; làm trên nhánh riêng và PR nhỏ.
2. Thành viên 1 hoàn thiện frontend người bệnh.
3. Thành viên 2 hoàn thiện frontend chuyên môn/quản trị và UI chung.
4. Thành viên 3 thiết lập Supabase, Auth/RLS/RPC/Storage/Realtime và môi trường dùng chung.
5. Ghép từng luồng dọc; kiểm tra hai tài khoản, xung đột và đổi người đăng nhập.
6. QA ghi bug, sửa/retest và đối chiếu AC; chuẩn bị deployment cấu hình đúng.

**Đầu ra:** mã nguồn, migration, cấu hình mẫu, kết quả test, bug list và hướng dẫn chạy. [Phân công](team/VIBE-CODING-WEB-SUPABASE.md) · [Supabase](../supabase/README.md).

**Điều kiện bàn giao:** luồng qua cloud thực sự chạy giữa các tài khoản; dữ liệu được bảo vệ; lỗi không báo thành công giả. Supabase hosted và migrations 001–008 đã có bằng chứng tại [CURRENT-STATE](course/CURRENT-STATE.md); UAT, recovery email trọn luồng và release production còn cần hoàn thành.

## 5. Present Full Product — bàn giao và báo cáo

**Mục tiêu:** trình bày sản phẩm, cách nhóm làm việc và bằng chứng đáp ứng yêu cầu học phần.

Thực hiện:
1. Chuẩn bị tài khoản kiểm thử theo bốn vai trò và dữ liệu giả.
2. Trình diễn một luồng xuyên suốt, một nhánh đổi/hủy và một nhánh lỗi quyền/xung đột.
3. Trình bày Vision → Journey → PRD/Story → Task/PR → Test để giải thích quyết định.
4. Chạy trên URL/môi trường được bàn giao; chuẩn bị phương án local khi mất mạng.
5. Nêu phần đã kiểm chứng, phần chưa tích hợp, đóng góp thực tế của từng người và bài học Scrum.

**Đầu ra:** sản phẩm chạy được, tài liệu hướng dẫn, kịch bản trình bày, slide/báo cáo học phần, bằng chứng kiểm thử và danh sách giới hạn.

**Điều kiện bàn giao:** số liệu và đóng góp có nguồn; AI, thanh toán online, camera và email không được mô tả là đã hoạt động nếu chưa tích hợp/kiểm chứng.

## Đối chiếu sáu tuần của học phần

Dùng [ma trận 36 đầu ra](course/SYLLABUS-CHECKLIST.md) để tra toàn bộ hồ sơ; thứ tự kỹ thuật ở trên không thay cấu trúc tuần của đề cương. [Việc nhóm còn phải thực hiện](course/OPEN-ACTIONS.md), [Agile](agile/README.md), [Skills Kit](ai-skills/README.md), [Showcase](showcase/README.md).
