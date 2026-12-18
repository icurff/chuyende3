# Phiếu môi trường UAT (SPR-04, issue #23)

**Bản nháp do agent soạn ngày 18/12.** Issue #23 đã đóng nhưng repo chưa có phiếu này. Dòng "chưa kiểm" cần người giữ Supabase/Vercel xác nhận.

| Mục | Giá trị đề xuất | Kiểm ngày 18/12 |
|---|---|---|
| URL | `https://chuyende3.vercel.app` | Mở được; [có các sửa của PR #19](../implementation/evidence/2026-12-18/hosted-bundle-markers.json) |
| SHA | `main` sau khi quyết định PR #57 (hiện 98f8462) | Chưa đọc được SHA đang chạy |
| Production hay preview | Cần chốt | Chưa kiểm |
| Migration | 001–008 | Chưa kiểm lại; chỉ có ghi nhận cũ |
| Tài khoản | `qa.patient.a`, `qa.patient.b`, `qa.reception`, `qa.doctor`, `qa.admin` (domain QA) | Chưa kiểm tồn tại |
| Doctor UID | `bs-lan` liên kết `qa.doctor` | Chưa kiểm |
| Catalog, Storage, Realtime | Theo seed và migration 004 | Chưa kiểm |
| Dữ liệu | Chỉ dữ liệu giả | |
| Dọn dữ liệu | [supabase/README.md mục 9](../../supabase/README.md) | Chưa diễn tập |

## Cách kiểm

Người có mật khẩu QA đặt `QA_SEED_PASSWORD` trong shell rồi chạy `npm --prefix apps/web run verify:cloud` (mặc định chỉ đọc). Không đưa secrets vào Git.

## Cần quyết định trước khi seed

`supabase/README.md` dặn chỉ seed tài khoản QA trên project QA, không dùng production. Nếu URL trên là bản bàn giao và dùng chung backend, nhóm phải xác nhận project nào là QA. Chú thích trong `seed-cloud.mjs` còn ghi migration 001–005; hiện đã tới 008.

QA xác nhận dùng được (chưa điền): …; ngày: ….
