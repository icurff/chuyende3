# Phạm vi đóng #23 và #27
Theo quyết định của người phụ trách trong trao đổi hiện tại: phần kỹ thuật đã làm được đóng Done; phần chưa làm hoặc thiếu điều kiện được ghi vào Thiếu sót/chưa kiểm chứng và bỏ khỏi phạm vi đóng lần này. Không xóa lịch sử, không đổi dữ liệu AI/test thành người thật.
Đây là quyết định thu hẹp phạm vi task của người phụ trách, không phải chữ ký UAT/AC hoặc tuyên bố đủ điều kiện vận hành y tế.

## Bao gồm trong Done
- #23: môi trường URL/Supabase đã được người phụ trách chọn; build identity, ledger 9 migration, RLS/private Storage/RPC, dữ liệu tổng hợp đúng ngày cho kiểm kỹ thuật và cleanup đúng ID phiên đã thực hiện.
- #27: CI/integration, public smoke và 41 ca API hosted gồm concurrency, queue/record, private files, Realtime event delivery; lưu evidence/giới hạn, release notes và bàn giao công cụ tái kiểm.
- [Bằng chứng của lượt được chọn](../implementation/evidence/selected-release-qa/README.md); [hardening](../implementation/evidence/advisor-hardening/README.md).
- Dữ liệu phiên đã dọn; không còn fixture của phiên để làm một demo/UAT sau này. Muốn chạy lại phải chọn SHA hiện hành và tạo phiên QA mới được phép.

## Thiếu sót/chưa kiểm chứng — ngoài phạm vi đóng lần này
1. Email thử riêng, Site URL/Redirect allowlist, thư→link→đổi mật khẩu→login: chưa có nguồn/case thật. Không gửi thư hoặc đổi mật khẩu cá nhân thay nhóm.
2. UAT/research với người thật, xác nhận 84 AC và outcome: chưa thực hiện; RESULTS/MEETING/AC records giữ đúng trạng thái, không điền kết quả hoặc chữ ký.
3. Authenticated UI logout/account switch, UI toàn luồng QR/booking/clinical/reconnect, screen reader, tải cao, rollback và cleanup rehearsal bởi người vận hành: chưa kết luận từ API/local fixtures.
4. Leaked password protection: gói Free chưa hỗ trợ, cần Pro nếu chủ tài khoản muốn bật; chưa nâng gói. Thông tin unused index giữ vì phục vụ owner/peer/FK.
5. Chưa có phê duyệt bàn giao vận hành thực, tag phát hành hoặc xác nhận dùng cho bệnh nhân thật.

Các mục trên không còn chặn trạng thái Done của #23/#27 theo phạm vi đã thu hẹp. Nếu cần làm về sau, mở follow-up có phạm vi/đầu vào riêng; không tự coi là đã hoàn thành.
