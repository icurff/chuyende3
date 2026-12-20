# Bàn giao phần còn lại #23 và #27
## Kiểm lại ngay — chỉ đọc
Tại root sau npm setup, cấu hình public key/QA password trong môi trường riêng:
~~~powershell
python tools/inspect-public-release.py https://chuyende3.vercel.app 753becd10539cf1e9b5343667650c9f2746ea830
$env:EVIDENCE_SOURCE_SHA = '753becd10539cf1e9b5343667650c9f2746ea830'
node tools/inspect-release-readonly.mjs
npm --prefix apps/web run verify:cloud
~~~
Chọn SHA có nguồn khi kiểm bản mới. Inspector xuất tổng hợp, không email/UUID/tệp/signed URL; verify-cloud stdout có chi tiết QA nên chỉ chia sẻ summary đã loại nhận diện. Auth đăng nhập và cleanup scope local không đóng phiên khác.
Public inspector so cấu hình literal trong script entry với public config cục bộ; không đọc env quản trị, không chứng minh không có mọi loại secret hay allowlist recovery.
Hosted inspector dùng existing QA owners A/B, doctor/admin. Thiếu positive control hoặc subscription thì không báo đạt phần kiểm. SUBSCRIBED không chứng minh event delivery.

## Thứ tự phần còn chờ
1. Nhóm chọn URL/SHA, Supabase QA project, account/mailbox và dữ liệu được phép dùng.
2. Ledger hiện đã đối chiếu 8/8 bằng Supabase; [management review](../implementation/evidence/release-readiness/MANAGEMENT-REVIEW.md). Người có quyền tái kiểm trên môi trường được chọn bằng [SQL SELECT-only](VERIFY-HOSTED-LEDGER.sql), ghi project ref/thời gian và review cùng schema/migrations. Thiếu quyền/ledger thì UNAVAILABLE; không apply/repair/reset.
3. Đối chiếu dashboard Auth Site URL/Redirect URLs với origin/route recovery của app; người có quyền kiểm email provider/SMTP. HTTP 200/CORS không chứng minh allowlist hoặc thư đến.
4. Chốt ngày hợp lệ theo Asia/Ho_Chi_Minh/lịch cơ sở. QA hiện không có confirmed hôm nay/tương lai; tạo lượt mới sau khi được phép, không sửa ngày request lịch sử.
5. Trước ghi dữ liệu: lập manifest cục bộ ID do phiên tạo, người tạo và phạm vi cleanup. SELECT đúng ID đối chiếu manifest trước khi xóa/hoàn tác được phép; giữ audit history theo hợp đồng. Không DELETE toàn bộ QA hoặc reset hosted.
6. Kiểm hosted mutation/role switch, Realtime event và recovery bằng tài khoản phù hợp. Chưa chạy thì NOT_RUN/BLOCKED.
7. Người tham gia chạy UAT; reviewer quyết định 84 AC và release gate. Agent không tự ký thay.

Đầu ra: nguồn ledger/Auth config đã loại secrets; môi trường nhóm chọn; manifest ID-ngày/cleanup được cho phép; event/role/email evidence; UAT/AC/quyết định thật. Cập nhật #23/#27, [deployment](../release/DEPLOYMENT-REGISTER.md) và [gate](../release/RELEASE-GATE.md). Chưa thực hiện cleanup, rollback hoặc gửi thư trong lượt này.
