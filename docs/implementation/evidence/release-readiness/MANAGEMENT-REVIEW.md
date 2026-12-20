# Đối chiếu hosted sau kết nối Supabase
#23/#27; chỉ đọc bằng kết nối Supabase trên project dqtmyvhmziiqctrqgtmg. Mốc SQL ở ledger-schema.json; mã repo đối chiếu 50b4623. Không DDL, seed, repair, thay quyền, Auth setting hoặc dữ liệu nghiệp vụ.

## Ledger và cấu trúc
- 8/8 migration name/version khớp repo 001–008 qua cả list_migrations và SELECT trực tiếp ledger. Không có migration thiếu trong tập mong đợi. Sự hiện diện ledger không tự chứng minh định nghĩa mọi object không bị sửa ngoài migration.
- RLS bật ở cả 5 bảng portal. Bucket medical-documents private, 2097152 byte (2 MiB), application/pdf/image/png/image/jpeg. Publication supabase_realtime gồm portal_catalog/entries/profiles/requests.
- portal_operations không policy nhưng anon/authenticated không có SELECT, authenticated không INSERT: khớp thiết kế audit/idempotency chỉ do RPC kiểm soát ở migration 001. Không thêm policy chỉ để xóa cảnh báo.
- Đã đọc định nghĩa hosted của 3 helper portal_role/can_read_request/entry_visible: search_path rỗng và có các nhánh role/ownership như mã repo. Chưa review toàn bộ 12 RPC hoặc chứng minh không còn lỗ hổng chỉ từ kiểm này. Không tự thu hồi EXECUTE helper vì policy catalog đang gọi portal_role.

## Advisors cần review trước bàn giao
Các check security/performance/health trả complete. Có 7 nhóm: 4 warning, 3 info; không nhóm critical được trả về. Số affected là số resource trong từng nhóm, có thể trùng giữa nhóm, không phải số lỗ hổng độc lập. Không gọi toàn bộ project an toàn từ kết quả này.

| Nhóm / hướng dẫn | Mức | Resource | Đánh giá tiếp |
|---|---|---|---|
| [Public Can Execute SECURITY DEFINER Function](https://supabase.com/docs/guides/database/database-linter?lint=0028_anon_security_definer_function_executable) | warning | 3 | 3 helper đã đọc; cần review least privilege và khả năng gọi trực tiếp, không revoke hàng loạt. |
| [Leaked Password Protection Disabled](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection) | warning | 1 | Auth đang tắt bảo vệ mật khẩu rò rỉ. Người có quyền cần review/bật nếu phù hợp gói/cấu hình; chưa thay đổi. |
| [Auth RLS Initialization Plan](https://supabase.com/docs/guides/database/database-linter?lint=0003_auth_rls_initplan) | warning | 1 | Cân nhắc SELECT auth.uid() trong policy sau benchmark/regression; chưa có thay đổi. |
| [Signed-In Users Can Execute SECURITY DEFINER Function](https://supabase.com/docs/guides/database/database-linter?lint=0029_authenticated_security_definer_function_executable) | warning | 12 | 12 RPC có quyền cao; cần đối chiếu guard/ACL và test từng hành vi. Không tự chuyển INVOKER làm hỏng hợp đồng. |
| [RLS Enabled No Policy](https://supabase.com/docs/guides/database/database-linter?lint=0008_rls_enabled_no_policy) | info | 1 | portal_operations deny direct access có chủ đích, đã kiểm grants; không mở policy. |
| [Unindexed foreign keys](https://supabase.com/docs/guides/database/database-linter?lint=0001_unindexed_foreign_keys) | info | 1 | Cần đo truy vấn trước khi thêm index FK operations.request_id. |
| [Unused Index](https://supabase.com/docs/guides/database/database-linter?lint=0005_unused_index) | info | 2 | Không xóa index chỉ vì chưa được dùng trong thống kê hiện tại. |

## Còn chưa xác nhận
Site URL/Redirect allowlist/SMTP không được công bố qua bộ tool đang kết nối. Public settings chỉ xác minh flags ở lần kiểm trước, không thay nguồn cấu hình quản trị. Vẫn cần môi trường do nhóm chọn, mailbox riêng, dữ liệu lịch hợp lệ, mutation/event/recovery/UAT/84 AC và quyết định release.

Nguồn: [ledger/schema/grants](management/ledger-schema.json), [advisors](management/advisors.json). Không đọc auth.users hoặc nội dung hồ sơ qua quyền quản trị.
