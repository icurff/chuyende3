# Môi trường kiểm kỹ thuật đã chốt — #23
Người phụ trách đã chọn URL https://chuyende3.vercel.app và project Supabase dqtmyvhmziiqctrqgtmg, cho phép tạo/dọn dữ liệu QA riêng theo manifest. #23 đóng theo [phạm vi mới](../release/DELIVERY-SCOPE.md), giữ Thiếu sót chưa kiểm chứng.

| Mục | Kết quả thực tế |
|---|---|
| Runtime kiểm | 3773b2ef2e8d2a909725341dfb62f21c05267860, identity PASS/clean |
| Backend | Project được chọn, ledger 9 migration gồm advisor_hardening; hardening/owner/private Storage có nguồn |
| Auth | 5 QA role đăng nhập đúng; không thay thông tin/profile hoặc mật khẩu của tài khoản cũ |
| Dữ liệu phiên | 2 request, 8 entry, 1 file QA; có confirmed đúng ngày để chạy check-in/record |
| Concurrency | 2 confirm đồng thời, 1 thành công; proposal/confirm/cancel và slot release đạt |
| Storage | Upload và download đúng owner; owner khác bị chặn |
| Realtime | Doctor nhận INSERT của message mới, không chỉ SUBSCRIBED |
| Cleanup | 0 request/entry/operation/file của phiên còn lại; dữ liệu cũ không bị xóa |
| Còn thiếu | Email/Auth URL config, UAT/AC và các mục ngoài phạm vi trong DELIVERY-SCOPE |

[Bằng chứng](../implementation/evidence/selected-release-qa/README.md) ghi timestamp từng ca; không phải khảo sát/UAT người thật. Snapshot cũ ở commit trước giữ lịch sử. Không coi môi trường đã chọn và kiểm kỹ thuật là phê duyệt dùng thực tế.
