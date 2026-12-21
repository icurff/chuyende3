# QA kỹ thuật trên môi trường đã được chọn
Người phụ trách đã chốt https://chuyende3.vercel.app với Supabase dqtmyvhmziiqctrqgtmg và cho phép tạo/dọn dữ liệu QA theo ID phiên trong trao đổi hiện tại.
Runtime SHA 3773b2ef2e8d2a909725341dfb62f21c05267860; [hosted report](hosted-qa.json) có thời gian và code từng ca. Agent thực hiện kiểm kỹ thuật, không có người tham gia UAT hoặc chữ ký AC.

## Đã chạy thật
- 41/41 ca API hosted: Auth/role, ownership, family, pending/idempotency, hai lệnh confirm đồng thời chỉ một thành công, đề nghị/đồng ý/chốt/hủy và giải phóng slot.
- Confirmed đúng ngày Việt Nam; số hàng chờ/state do server cấp, duplicate check-in bị chặn, gọi vào khám, doctor lưu record và hoàn tất queue, patient đúng owner đọc được, lễ tân/owner khác bị chặn.
- Upload PNG QA private, patient owner tải qua signed URL, owner khác bị từ chối; gửi message mới và doctor nhận được INSERT qua Realtime, kiểm đọc đúng peer.
- Medicine/dose đúng owner; ngày thiếu/tương lai bị chặn; payment server giữ at_clinic/unpaid.
- [4/4 public UI route/reload](public-smoke.txt) trên URL được chọn. Không biến API test thành authenticated UI test.

## Cleanup và giới hạn
Phiên tạo 2 request, 8 entry và 1 file. Manifest/UUID/path/operation IDs giữ trong local-only; bản chia sẻ không có token, email, signed URL hoặc nội dung hồ sơ.
SQL cleanup kiểm owner/kind/run prefix và chặn child/operation ngoài manifest. Lượt đầu bị integrity guard chặn xóa medicine còn dose và rollback; đã sửa thứ tự dose trước medicine, không tắt guard. Sau đó dọn entry→operation→request, rồi Storage API remove đúng file orphan.
SELECT theo ID manifest xác nhận 0 request, 0 entry, 0 operation; Storage API xác nhận 0 file còn lại. Không xóa dữ liệu ngoài phiên hoặc giữ lịch QA để giả UAT.
Human UAT/research, 84 AC sign-off, recovery email/Site URL allowlist, authenticated UI logout/switch user, UI QR/reconnect và đánh giá accessibility/performance đầy đủ chưa được thực hiện trong lượt này. Xem [phạm vi đóng](../../../release/DELIVERY-SCOPE.md); các phần này không được báo PASS.
