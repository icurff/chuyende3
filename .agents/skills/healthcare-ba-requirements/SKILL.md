---
name: healthcare-ba-requirements
description: Reconcile Healthcare Portal stories, business rules and Supabase contracts into testable acceptance criteria and traceability. Use for BA requirement review and change impact, not silently approving requirements or editing historical evidence.
---
# BA — yêu cầu, AC và truy vết

## Đầu vào
Từ root repository đọc AGENTS.md nếu có, docs/product-requirements/PRD.md, BUSINESS-RULES.md, USER-STORIES.md, TRACEABILITY.md, docs/implementation/SUPABASE-CONTRACT.md. Đọc Booking.tsx, migrations và bằng chứng liên quan khi đánh giá một quy tắc đã triển khai.

## Quy trình
1. Xác định actor, trigger, dữ liệu, điều kiện trước/sau và ranh giới quyền.
2. Đối chiếu một nguồn quy tắc với UI/RPC; giữ original requestedTime, người đặt/người khám, role trusted và trạng thái accepted khác confirmed.
3. Với thay đổi, liệt kê ảnh hưởng tới story/AC, màn, dữ liệu, quyền, kiểm thử và tài liệu. Không viết lại migration đã áp dụng.
4. Viết AC kiểm tra được bằng Given/When/Then hoặc tương đương; gồm ca được phép, sai quyền, thiếu/sai dữ liệu và xung đột khi liên quan.
5. Phân loại implemented, verified-in-scope, proposed, unknown. Có test tương tự không có nghĩa mọi AC đã đạt.
6. Để riêng câu hỏi cần người có quyền quyết định; không tự chốt chính sách mới như dùng được hồ sơ người khác hoặc tự gán ngày lịch sử.

## Đầu ra
Brief tại đường dẫn yêu cầu, hoặc docs/ai-skills/examples/ba-date-and-booking-review.md khi minh họa, gồm bảng rule → story/AC → mã/RPC → test/evidence → giới hạn. Ghi nguồn, đề xuất và câu hỏi mở.

Kiểm tra thực tế riêng cho family.birthDate và dose.date bắt buộc ISO; profile.metadata.birthDate vẫn cho phép trống theo hợp đồng cũ. Không đổi phạm vi thành tư vấn y khoa, thu tiền online hay ký nghiệm thu thay nhóm.
