# Review cuối PR #19
Mã ứng dụng đã kiểm tra: **48fcb437fa5d60996dadf1ba6bc43dbfd0569536**. Base đối chiếu: fa72a63. Báo cáo này ghi kết quả trước merge; trạng thái merge hiện hành xem [PR #19](https://github.com/icurff/chuyende3/pull/19).
[Summary có cấu trúc](../evidence/2026-12-13/pr19-final-review/summary.json) · [Hosted read-only](../evidence/2026-12-13/pr19-final-review/hosted-readonly.json).

## Phạm vi review
Đối chiếu diff UI/provider, nghiệp vụ đặt/đổi/chốt/hủy, family/dose, ba migration 006–008, RPC/RLS/role/ownership, Storage/Realtime và bộ tài liệu/Skills Kit/Project. Review kỹ thuật do agent thực hiện theo yêu cầu người phụ trách, không thay chữ ký nghiệm thu của thành viên hoặc người dùng.

## Hai lỗi bổ sung và bản sửa

| Mã | Trước sửa | Sau sửa / bằng chứng |
|---|---|---|
| PR19-FINAL-01 | Khi mất phản hồi lưu, lookup chưa thấy lab có thể xóa tệp trước khi giao dịch trễ commit | Giữ tệp nếu chưa rõ kết quả; chỉ dọn sau lỗi giao dịch đã từ chối rõ ràng. Giữ tham chiếu khôi phục theo tài khoản trong tab; cho đóng modal an toàn. Test delayed-commit đã tái hiện fail trước sửa, nay không gọi Storage delete; E2E kiểm tra reload/đổi tài khoản |
| PR19-FINAL-02 | HTTP 526/network bị suy thành thiếu schema, tiếp tục thử QA login và có thể in HTML lỗi | Phân biệt unknown/unavailable với table missing, dừng phụ thuộc khi Auth gateway lỗi. Ba tình huống 526/network/table404 có regression; bổ sung cloud-script tests vào CI |

Không có migration mới hoặc ghi dữ liệu nghiệp vụ hosted trong lần review này. Lỗi RPC được giữ thông tin từ chối giao dịch để phân biệt với timeout, mất mạng hoặc parse response sau commit.

## Kiểm tra đã chạy

| Lớp | Actual | Giới hạn |
|---|---|---|
| Format / TypeScript / build | Đạt | Main JS ~676 kB là cảnh báo, không là lỗi build |
| Unit | 47/47 đạt | Vitest local |
| SQL/RLS | 115/115 đạt | PGlite; không phải kiểm thử write hosted |
| Script cloud | 17/17 đạt | Unit/stub; gồm lỗi gateway/network |
| E2E đầy đủ | 54/54 đạt; không skipped/flaky | Chromium, fixture local, 1440/768/375 |
| Hosted QA read-only | 17/17 đạt | Auth, role, profile, request/clinical/chat ownership qua project thật |
| Storage read-only | Doctor mở được tệp QA đã có; patient không liên quan bị chặn | Không upload/xóa tệp trong lần này |
| Realtime | Đăng ký SUBSCRIBED thành công | Chưa tạo sự kiện mới để kiểm tra delivery trong lần này |
| Dữ liệu family/medicine/dose QA | Query trả thực tế 0 dòng trong phạm vi A/B | Không suy ra toàn database rỗng hoặc ngày/constraint đã được kiểm thử bằng việc đọc tập rỗng |

Auth/Data API từng trả HTTP 526 ở lần thử đầu, sau đó trở lại 200 và các ca hosted trên đạt. Không xác nhận nguyên nhân hồi phục hoặc tự kết luận project đã bị pause. Ý nghĩa mã 526 tham khảo [Cloudflare](https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-526/).

## Giới hạn và quyết định
Đủ bằng chứng kỹ thuật để merge mã theo yêu cầu của người phụ trách khi CI đúng head đạt. Đây không phải phê duyệt đưa vào vận hành y tế hoặc ký đủ 84 AC.
Nghiên cứu/UAT người thật, email nhận thư/link/đổi mật khẩu, production smoke, kiểm thử tải và screen reader vẫn cần thực hiện. Migrations không đổi từ bằng chứng hosted cũ; ledger/định nghĩa function live chưa đọc lại trong lần này.
Nếu một save thực sự chưa commit và không còn giao dịch, tệp pending được giữ để quản trị đối chiếu; không tự xóa chỉ từ lookup rỗng. Tham chiếu khôi phục giữ trong tab theo tài khoản, không chứa nội dung bệnh án.
