# Backend Healthcare Portal

Kiến trúc thống nhất dùng **Supabase Auth, PostgreSQL/RLS, RPC, Storage và Realtime**.

- [Kiến trúc và luồng dữ liệu](ARCHITECTURE-WEB-SUPABASE.md).
- [Thiết lập project, migration và quyền](../../supabase/README.md).
- [Task backend và tích hợp](../team/members/member-03-supabase.md).
- [Điều kiện dùng chung](../product-requirements/USER-STORIES.md#us-w26--dùng-chung-quyền-và-xung-đột).

Express hoặc Edge Functions có thể bổ sung cho tích hợp ngoài cần khóa server khi nhóm quyết định phạm vi. Các luồng hiện tại dùng Supabase; chưa cần một PostgreSQL rời hoặc thêm server để thay các RPC đã có.
