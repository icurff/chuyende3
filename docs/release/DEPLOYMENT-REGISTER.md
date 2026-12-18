# Sổ deployment
Nguồn: [GitHub snapshot](../course/verified-evidence.json); không phải giám sát uptime.

| Môi trường | Bản/trạng thái có nguồn | Cần bổ sung |
|---|---|---|
| Branch / PR #19 | docs/team-follow-up-3160836; PR mở trong snapshot | SHA mới, reviewer, quyết định |
| Vercel preview | Vercel check success trong snapshot | URL cụ thể, SHA, smoke đúng URL |
| Main | fa72a63 tại lần đối chiếu | Chưa chứa bản sửa PR #19 trong snapshot |
| Production | Chưa xác nhận URL/SHA sau bản sửa | Người có quyền deploy, URL, Auth redirect, smoke |
| Supabase hosted QA | Có bằng chứng migrations 001–008 | Kiểm tra môi trường release; preview không mặc định tách dữ liệu |

## Quan sát ngày 18/12 (không phải lần deploy mới)

`https://chuyende3.vercel.app` trả trang và [bundle có các chuỗi do PR #19 thêm](../implementation/evidence/2026-12-18/hosted-bundle-markers.json). Chưa xác nhận SHA chính xác, Auth redirect hay smoke có đăng nhập. Xem [đề xuất RC](RC-PROPOSAL-2026-12-18.md).

Mẫu lần deploy: environment / URL / SHA / migration / config không bí mật / người thực hiện / thời điểm / smoke / rollback / reviewer. Chưa điền như một lần triển khai mới.
Không lưu secrets. Preview dùng chung backend cần khoanh dữ liệu QA và cleanup theo quyền, không xóa lịch sử để làm báo cáo đẹp.
