# Preflight Supabase hosted — 2026-12-07

Mục đích: ghi lại trạng thái trước khi áp dụng migration, không dùng làm bằng chứng nghiệm thu AC.

- Project ref: `dqtmyvhmziiqctrqgtmg`
- Client key: publishable (`sb_publishable_…`), không ghi giá trị.
- Thời điểm: 2026-12-07 (giờ máy QA).

| Kiểm tra | Kết quả |
|---|---|
| `GET /auth/v1/settings` | 200; email bật; `mailer_autoconfirm=false` |
| `GET /rest/v1/portal_catalog?select=id,kind&limit=1` | **404** |
| `GET /rest/v1/portal_requests?select=id&limit=1` | **404** |
| `GET /storage/v1/bucket` | 200, danh sách rỗng |
| Supabase CLI | 3.5.0 (devDependency ở root) |
| `supabase projects list` | chưa đăng nhập (thiếu access token) |
| `supabase/config.jsonc` | đã khởi tạo, `project_id=chuyende` |

Kết luận: schema `portal_*` chưa có trên hosted. Chưa thể chạy BE-02 trở đi hoặc tạo bằng chứng cloud. Cần người giữ dashboard:

1. `npx supabase login`
2. `npx supabase link --project-ref dqtmyvhmziiqctrqgtmg`
3. `npx supabase db push --remote` (nhập DB password khi được hỏi)
4. Chạy `supabase/seed.sql` nếu CLI chưa seed.

Sau đó tạo tài khoản QA bằng `npm run seed:cloud -- --yes` và kiểm tra bằng `npm run verify:cloud -- --write`.
