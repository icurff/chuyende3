# Sổ deployment
Nguồn: [GitHub snapshot](../course/verified-evidence.json); không phải giám sát uptime.

| Môi trường | Bản/trạng thái có nguồn | Cần bổ sung |
|---|---|---|
| PR #19 | Đã merge main 98f8462 | Giữ snapshot cũ làm lịch sử |
| Vercel preview | Vercel check success trong snapshot | URL cụ thể, SHA, smoke đúng URL |
| Main | Đã chứa PR #19; các PR tiếp theo theo trạng thái GitHub | Ghi đúng SHA được chọn cho UAT/release |
| Production | Chưa xác nhận URL/SHA sau bản sửa | Người có quyền deploy, URL, Auth redirect, smoke |
| Supabase hosted QA | Có bằng chứng migrations 001–008 | Kiểm tra môi trường release; preview không mặc định tách dữ liệu |

## Quan sát ngày 18/12 (không phải lần deploy mới)

`https://chuyende3.vercel.app` trả trang và [bundle có các chuỗi do PR #19 thêm](../implementation/evidence/2026-12-18/hosted-bundle-markers.json). Chưa xác nhận SHA chính xác, Auth redirect hay smoke có đăng nhập. Xem [đề xuất RC](RC-PROPOSAL-2026-12-18.md).

Mẫu lần deploy: environment / URL / SHA / migration / config không bí mật / người thực hiện / thời điểm / smoke / rollback / reviewer. Chưa điền như một lần triển khai mới.
Không lưu secrets. Preview dùng chung backend cần khoanh dữ liệu QA và cleanup theo quyền, không xóa lịch sử để làm báo cáo đẹp.

Lượt tích hợp: [báo cáo](../implementation/reviews/INTEGRATION-PR49-59.md) ghi smoke chỉ đọc trên URL công khai và kết quả test bản ghép. Smoke public không chứng minh SHA deploy, Auth redirect, đủ AC hoặc UAT. #23 và #27 tiếp tục mở cho quyết định môi trường/bàn giao.
