# Supabase advisor hardening — #23/#27
## Thay đổi đã áp dụng
Migration [20261220092556_advisor_hardening.sql](../../../../supabase/migrations/20261220092556_advisor_hardening.sql) đã áp dụng hosted project dqtmyvhmziiqctrqgtmg và có trong ledger. File ban đầu tạo bằng CLI; tên file được đồng bộ version mà MCP ghi thực tế, SQL không thay đổi. Không sửa 8 migration cũ.
- Di chuyển nguyên implementation/OID của 12 RPC SECURITY DEFINER vào portal_private; giữ guard, kiểu trả về, tham số và volatility. Public facade SECURITY INVOKER chỉ forward tham số; frontend giữ nguyên tên RPC.
- portal_private không nằm trong Data API: profile request trả 406 trước/sau. Client chỉ có USAGE/EXECUTE cần thiết, không CREATE; anon chỉ được role lookup để public catalog hoạt động.
- Public can_read_request/entry_visible không còn EXECUTE cho anon. Guard role/owner vẫn ở implementation vì SQL role có quyền thực thi cần thiết cho facade/policy.
- Profile policy dùng SELECT auth.uid() để initplan; audit có policy deny false nhưng không thêm grants; thêm index operations.request_id cho FK/maintenance.
- Không seed/xóa/sửa bản ghi người dùng hay đổi Auth setting. Storage và subscription được kiểm lại.

## Kiểm chứng
[Local SQL](local-database.json): 124/124, gồm 115 kiểm tra nghiệp vụ cũ và 9 hồi quy mới. Bao phủ idempotency, quyền, chốt trùng, hồ sơ/ngày, audit, facade/anon, private guard và initplan. Đây là PGlite, không phải hosted mutation.
[Hosted schema/ledger](hosted-schema.json): 0 public definer callable, 12 private implementation, policy/index và migration thứ 9 có thật.
[Hosted verify](hosted-verify.json): 17/17 read-only. [RPC/Storage/Realtime](hosted-facades.json): guest/contacts/admin/availability được kiểm qua REST, patient bị chặn admin; doctor/owner tải tệp hiện có, unrelated owner bị chặn. SUBSCRIBED chưa chứng minh event delivery mới. Không business mutation trong lượt hosted.

## Advisors trước/sau
[Trước](advisors-before.json): 7 nhóm, 4 warning/3 info. [Sau](advisors-after.json): 2 nhóm, 1 warning/1 info; các check security/performance/health complete.
Đã hết các nhóm anon/authenticated SECURITY DEFINER exposed, auth RLS initplan, RLS enabled no policy và unindexed FK.

Còn lại có giải thích, không giả báo 0:
- [Leaked password protection](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection): tổ chức đang Free; tính năng chỉ có Pro trở lên. Chưa nâng gói, phát sinh phí hoặc bật tính năng không được gói hỗ trợ. Cần chủ tài khoản quyết định nếu muốn xử lý cảnh báo này.
- [Unused index](https://supabase.com/docs/guides/database/database-linter?lint=0005_unused_index): 3 index owner/peer/request_id được giữ vì phục vụ RLS/chat/FK. Chưa dùng trong bộ thống kê không chứng minh dư thừa; không xóa hoặc cố tạo workload để làm mất thông tin advisors.

## Hợp đồng và giới hạn
RPC vẫn thực hiện quyền cao có kiểm soát ở schema nội bộ; facade invoker không biến các thao tác admin thành thao tác không đặc quyền. Không thêm portal_private vào api.schemas. Migration tiếp theo phải sửa implementation ở portal_private, không vô tình CREATE OR REPLACE public SECURITY DEFINER.
Chưa có môi trường UAT do nhóm chọn, mailbox/recovery thật, mutation event/UAT/84 AC hoặc quyết định bàn giao. Không gọi advisors còn warning là đã sạch toàn bộ. Rollback sau commit chưa diễn tập; ưu tiên forward-fix có test, không tự reset DB hoặc hoàn tác dữ liệu.
