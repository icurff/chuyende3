# Tái kiểm kỹ thuật sau khi đóng #23/#27
Môi trường đã được chủ task chọn: https://chuyende3.vercel.app, project dqtmyvhmziiqctrqgtmg. [Phạm vi Done và Thiếu sót](../release/DELIVERY-SCOPE.md) là nguồn trạng thái hiện hành; không yêu cầu người tham gia/email để hoàn tất lần đóng đã thu hẹp này.

## Chạy chỉ đọc
~~~powershell
python tools/inspect-public-release.py https://chuyende3.vercel.app <full-sha-can-kiem>
node tools/inspect-release-readonly.mjs
npm --prefix apps/web run verify:cloud
~~~
Cấu hình public key/QA password riêng trong môi trường; không công bố stdout chứa account/ID. verify-cloud cleanup Auth scope local. Ledger hiện 9 migration, có [SQL SELECT để tái kiểm](VERIFY-HOSTED-LEDGER.sql).
Không đưa portal_private vào Data API; các công cụ dùng public facade giữ guard.

## Chạy một phiên QA mới có ghi dữ liệu giả
Chỉ chạy khi SHA identity khớp, tài khoản QA đúng role và có ít nhất 2 slot hợp lệ hôm nay theo Việt Nam. Runner kiểm preflight; thiếu slot thì dừng, không đổi đồng hồ hoặc nới rule.
~~~powershell
node tools/run-hosted-release-qa.mjs --allow-qa-writes --origin https://chuyende3.vercel.app --sha <full-sha>
~~~
Lệnh tạo request/entry/file QA tổng hợp và lưu manifest trước/sau mutation trong local-only/remaining-release/<run-id>. Đầu ra là AGENT_TECHNICAL_QA_NOT_HUMAN_UAT. Runner không tự nhận cleanup đạt: trạng thái PENDING cho tới khi dọn và xác minh.

## Cleanup bắt buộc đúng phiên
~~~powershell
python tools/prepare-qa-session-cleanup.py local-only/remaining-release/<run-id>/manifest.json --confirm-run-id <run-id>
~~~
Lệnh chỉ sinh cleanup.sql, không tự chạy. Người có quyền review manifest/SQL trên đúng project rồi thực thi: guard owner/kind/run prefix, chặn request child/operation không thuộc manifest, dose trước medicine, entry trước operation/request. Không tắt trigger hoặc xóa rộng nếu guard dừng.
Sau khi lab row đã dọn, dùng đúng manifest:
~~~powershell
node tools/cleanup-qa-session-files.mjs local-only/remaining-release/<run-id>/manifest.json --confirm-run-id <run-id>
~~~
Công cụ chỉ xóa file PNG đúng prefix doctor/run-id của runner này và kiểm lại không còn. Không dùng DELETE storage.objects trực tiếp. SELECT đếm từng tập ID request/entry/operation phải bằng 0, Storage phải không còn file, rồi mới ghi cleanup PASS.
Nếu mất response mutation hoặc có dữ liệu ngoài manifest, giữ PENDING, đối soát planned IDs bằng người có quyền trước khi chỉnh manifest. Không suy không có bản ghi từ lỗi mạng hoặc phạm vi RLS sai.

## Thiếu sót ngoài phạm vi đóng
Email/redirect/recovery thật, human UAT/research, 84 AC ký, authenticated UI toàn luồng/QR/logout/reconnect, accessibility/performance đầy đủ và phê duyệt vận hành chưa thực hiện. Có thể mở follow-up nếu nhóm muốn làm tiếp; không đổi kết quả chưa có thành PASS.
