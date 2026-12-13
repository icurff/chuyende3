---
name: healthcare-dev-change
description: Plan or implement a scoped Healthcare Portal React and Supabase change with migration compatibility and reviewable validation. Use for developer handoff or authorized code fixes; a planning invocation does not authorize live database changes or merging.
---
# Developer — thay đổi nhỏ có thể review

## Đầu vào
Đọc AGENTS.md nếu có, task/story/AC, package scripts, file liên quan, docs/implementation/SUPABASE-CONTRACT.md và migrations hiện hành. Kiểm tra git status trước sửa để giữ thay đổi người khác. Xác định branch/source và backend đã áp dụng, không mặc định main bằng preview.

## Quy trình
1. Chốt vấn đề có trigger/repro, kết quả mong đợi và phần không thuộc task. Nếu chỉ được yêu cầu bàn giao/kế hoạch, không sửa code.
2. Liệt kê file/RPC/migration phụ thuộc; ưu tiên sửa một luồng dọc có kiểm chứng.
3. Khi sửa được cho phép: giữ dữ liệu theo owner/ID, stale revision và idempotency; guard ở server, UI không thay RLS.
4. Thêm migration mới cho thay đổi hosted; kiểm tra dữ liệu cũ và rollback/failure trước áp dụng. Không tự điền ngày lịch sử. Việc được gọi skill không cấp quyền áp dụng live, gửi thông báo hay merge.
5. Chọn test có ý nghĩa theo thay đổi; chạy các script phù hợp trong apps/web. Phân biệt chưa chạy, local fixture/PGlite và hosted. Đừng ghi pass chỉ từ lệnh được liệt kê.
6. Tóm tắt thay đổi, bằng chứng, compatibility, deployment/rollback và phần cần review.

## Đầu ra
Diff/test report nếu task cho sửa; kế hoạch tại docs/ai-skills/examples/dev-handoff-plan.md nếu minh họa. Tham chiếu source cụ thể, ghi ai thực hiện; không gán commit agent thành công của thành viên.

## Bất biến cần giữ
- URL doctor/member sai phải yêu cầu chọn lại, không tự đổi người khám.
- Pending chưa giữ chỗ; accepted chưa confirmed.
- Medical file private; lỗi cleanup phải xử lý, không xóa tệp đã liên kết khi mất phản hồi.
- API family/dose kiểm tra ngày chuẩn; role do database quyết định.
