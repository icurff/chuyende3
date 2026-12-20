# Áp dụng Developer — kế hoạch bàn giao
**Tác giả: agent; áp dụng trên tài liệu dự án, không phải câu trả lời người dùng hoặc đóng góp được gán cho sinh viên.**

Skill: [healthcare-dev-change](../../../.agents/skills/healthcare-dev-change/SKILL.md).
Nguồn: [hiện trạng](../../course/CURRENT-STATE.md), [contract](../../implementation/SUPABASE-CONTRACT.md), [backlog](../../product-requirements/PRODUCT-BACKLOG.md), [PR #19](https://github.com/icurff/chuyende3/pull/19).
Lần áp dụng này chỉ lập kế hoạch, không sửa code/backend.

1. Ghi git status/SHA, giữ thay đổi người khác. Mã đã test 7b6c949 khác main fa72a63.
2. TV1 rà patient/deep link/gia đình; TV2 rà reception/doctor/admin; TV3 rà ledger 001–008, Auth redirect, Storage/Realtime. Vai trò không chứng minh người làm từng commit.
3. Chỉ sửa bug có repro/AC. Giữ identity, ownership, revision/idempotency, pending chưa giữ slot, accepted chưa confirmed.
4. Thay đổi DB dùng migration mới, preflight và compatibility; không sửa 008 đã áp dụng hoặc tự điền ngày lịch sử.
5. Test đúng phạm vi: unit, SQL PGlite, E2E fixture, hosted khi được phép; ghi actual/cleanup. Không tuyên bố đã chạy từ danh sách lệnh.
6. Reviewer kiểm tra diff/AC; người có quyền quyết định merge/deploy. Rollback frontend bằng bản trước đã xác minh; database ưu tiên migration tiến tương thích và backup, không xóa lịch sử.

Bàn giao: PR nhỏ, AC ảnh hưởng, bằng chứng đúng môi trường, hướng dẫn cấu hình không secrets và giới hạn. Ví dụ không gọi email, thay live data, merge hoặc deploy.
