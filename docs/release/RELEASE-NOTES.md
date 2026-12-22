# Release Notes — phạm vi kỹ thuật đã đóng, chưa có tag phát hành

## Bản bàn giao học phần hiện hành
Mã nền hồ sơ main dd892c7d4d6cd82deaa7b67456c8fc526a208d7b (PR #73 đã merge). Các sửa ứng dụng tới PR #71 nằm trong mã nền; PR #72/#73 hoàn thiện tài liệu và slide. Đã có 9 migration, bổ sung tương phản patient/auth và focus modal với regression. [Summary kỹ thuật](../implementation/evidence/remaining-ac-accessibility/summary.json) giữ SHA từng phiên. [Bộ nộp cuối kỳ](../showcase/FINAL-SUBMISSION.md) cập nhật PPTX/PDF, báo cáo, giá trị và retrospective. Project 71/71 Done theo [snapshot](../showcase/PROJECT-FINAL-SNAPSHOT.json). Đợt hồ sơ không chạy lại test app và không tạo tag/phê duyệt vận hành.

## Lượt kiểm trên môi trường được chọn
Người phụ trách đã chốt URL/project và cho phép QA/cleanup theo manifest. [41 API hosted + 4 public UI](../implementation/evidence/selected-release-qa/README.md) đạt; Realtime có event INSERT mới. Dữ liệu phiên đã dọn sạch. #23/#27 đóng theo [phạm vi và Thiếu sót](DELIVERY-SCOPE.md); không công bố human UAT/AC hoặc phê duyệt vận hành.

## Các mốc lịch sử bên dưới
## Hiện trạng có nguồn
Candidate 753becd (PR #65) đã đối chiếu SHA/clean và public smoke 4/4. Lượt tiếp #23/#27 kiểm bundle→backend/Auth CORS, QA owner data, Storage và subscription: [evidence](../implementation/evidence/release-readiness/README.md). verify-cloud sửa cleanup scope local, có regression.
Chưa chọn môi trường UAT/đọc ledger/Auth allowlist mới, chưa kiểm email/mutation event/UAT, 84 AC chưa ký. Chưa có release/tag: [gate](RELEASE-GATE.md).

## Nguồn và kết quả lịch sử
Chưa tạo tag hay phê duyệt release. Nguồn: PR #19, mã đã test 7b6c949, migrations 001–008; không đồng nhất main.
## Khả năng triển khai
Web bốn vai trò: Auth, danh mục, đặt hộ, đề nghị/phản hồi/chốt/hủy, QR, tiếp đón, phiếu khám/đơn/tệp private, thuốc/nhật ký, chat/thông báo, quản trị và cập nhật theo quyền.
## Sửa lỗi có bằng chứng
Guard URL bác sĩ/thành viên sai không tự thay người; ngày sinh gia đình và ngày nhật ký bắt buộc chuẩn; giới hạn hủy sau tiếp đón; xử lý cleanup và ownership. Xem [báo cáo sau sửa](../implementation/evidence/2026-12-09/round-02-fix-verification/index.html).
## Kiểm chứng
Nguồn ghi 40 unit, 115 SQL local, 14 script stub, 51 E2E fixture và 22 cloud checks đạt; hosted chức năng 57 pass/1 partial email. Đây là kết quả lịch sử trên commit nguồn, không phải lần chạy mới của đợt tài liệu.
Chưa nghiệm thu đủ 84 AC/UAT, recovery email trọn luồng, production chứa bản sửa, tải cao, screen reader hoặc Safari/Firefox. Main chunk ~674 kB là cảnh báo build.
## GAP-01..05 đã sửa trong PR #57
Các mục dưới là lỗi trên bản 98f8462, được sửa trong #57 và có regression; đối chiếu trạng thái merge theo GitHub, không coi là xác nhận production đã cập nhật.
- #50: sửa tên người được khám vẫn giữ hồ sơ người thân cũ.
- #51: tóm tắt đặt lịch ghi cố định tên cơ sở.
- #52: cơ sở tạm dừng vẫn mở được ở chế độ local hoặc tài khoản nhân viên.
- #53: lỗi mở tệp kết quả hiện kèm "Chưa có tệp đính kèm".
- #54: thiếu trạng thái trống ở danh mục.

## Chưa tích hợp
Thanh toán online, AI y tế, push/email nhắc lịch, camera QR, video/eKYC/BHYT và PDF đơn ký số. Phí tham khảo/unpaid không phải giao dịch.
## Triển khai
Chọn SHA/URL, review PR, đối chiếu migration/backend, Auth redirect, [smoke](SMOKE-CHECKLIST.md) và [gate](RELEASE-GATE.md). Không sửa migration đã áp dụng. Tài liệu không phải lệnh merge hoặc thay đổi backend live.

## Kiểm thử và tích hợp tiếp theo
[Review PR #49–#59](../implementation/reviews/INTEGRATION-PR49-59.md) bổ sung kết quả unit/SQL/E2E, regression signed URL response/network và thử lại, recovery giả lập, CI trình duyệt và smoke chọn URL. Các lượt lịch sử ở trên giữ nguyên phạm vi nguồn. Email thật/UAT/84 AC/production sign-off vẫn chờ; chưa tạo tag phát hành.
