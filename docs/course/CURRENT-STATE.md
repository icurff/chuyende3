# Hiện trạng và nguồn kiểm chứng

## Bàn giao cuối kỳ hiện hành
[FINAL-SUBMISSION](../showcase/FINAL-SUBMISSION.md) và [snapshot Project](../showcase/PROJECT-FINAL-SNAPSHOT.json) là điểm đọc hiện tại: 71/71 mục Done, 0 PR mở tại thời điểm snapshot sau merge #73 (mã nền dd892c7). Snapshot là ảnh chụp thời điểm kiểm, không phải bộ đếm realtime. Các bước/chờ phía dưới giữ phạm vi và lịch sử nguồn, không phải task đang Blocked trên Project. Đợt hồ sơ không chạy thêm test app.


## Phạm vi đóng mới của #23/#27
Chủ task đã chọn môi trường và cho phép QA/cleanup theo ID phiên. [41 API hosted + 4 public UI](../implementation/evidence/selected-release-qa/README.md) đạt; đã nhận event Realtime mới và xác minh cleanup hết dữ liệu phiên. Hai task đóng theo [DELIVERY-SCOPE](../release/DELIVERY-SCOPE.md), ghi Thiếu sót và bỏ phần chưa làm khỏi phạm vi lần này. Human UAT/email/84 AC vẫn chưa được chứng minh, không ký thay hoặc tạo kết quả giả. Các mục bên dưới là lịch sử của từng lượt review.

## Lịch sử tích hợp và mã nền hiện tại

PR #19 đã squash-merge vào main 98f8462554e785bb0fe7b1e08469bfe38f18790a. Sáu PR #49/#55/#56/#57/#58/#59 bổ sung đối chiếu AC, hồ sơ, sửa GAP-01..05, regression Storage, recovery và công cụ smoke. [Review tích hợp](../implementation/reviews/INTEGRATION-PR49-59.md) ghi đúng bản đã test và các giới hạn. Mã nền hồ sơ sau PR #73 là dd892c7; URL chuyende3.vercel.app và Supabase dqtmyvhmziiqctrqgtmg đã được chọn. Runtime QA 3773b2e trong deployment register là bằng chứng của phiên cũ; chưa suy alias hiện tại đang chạy cùng SHA. Phần bên dưới lưu lịch sử từng lượt.

## Bằng chứng PR #19 (lịch sử)
Mã ứng dụng được review mới nhất: **48fcb437fa5d60996dadf1ba6bc43dbfd0569536**.
Nhánh: docs/team-follow-up-3160836; [PR #19](https://github.com/icurff/chuyende3/pull/19) là nguồn trạng thái merge trực tiếp.
Main trước lượt merge này: fa72a63b3f87742edddd82a165a770b9aa65e1d1. [Snapshot cũ](verified-evidence.json) giữ làm lịch sử, không là giám sát realtime.
Frontend React/TypeScript/Vite; backend Supabase Auth, PostgreSQL/RLS, RPC, Storage private và Realtime. Migrations 001–008: SQL local đã chạy lại; bằng chứng ledger hosted trước đó được giữ, không có migration mới trong review cuối.

## Kiểm chứng của lượt review PR #19
Nguồn: [review cuối PR #19](../implementation/reviews/PR19-FINAL-REVIEW.md), [summary](../implementation/evidence/2026-12-13/pr19-final-review/summary.json), [hosted read-only](../implementation/evidence/2026-12-13/pr19-final-review/hosted-readonly.json).

| Lớp | Kết quả | Phạm vi |
|---|---|---|
| Format / build | Đạt | TypeScript/Vite; cảnh báo chunk ~676 kB |
| Unit | 47 đạt | Local |
| SQL/RLS | 115 đạt | PGlite local |
| Cloud script | 17 đạt | Unit/stub |
| E2E | 54 đạt, không skipped/flaky | Chromium fixture, ba kích thước |
| Hosted QA | 17 đạt | Read-only Auth/role/quyền và dữ liệu QA đã có |
| Storage | Positive download + cross-owner denial đạt | Tệp QA đã có, không tạo/xóa mới |
| Realtime | SUBSCRIBED | Không kiểm chứng lại event delivery bằng mutation |

Auth/API gặp HTTP 526 tạm thời ở lần đầu, sau đó truy cập lại được. Các kiểm tra hosted sau hồi phục đạt trong phạm vi trên. Query family/medicine/dose của hai QA owner trả 0 dòng thực tế; không suy thành toàn database rỗng hoặc kiểm chứng constraint qua tập rỗng.

## Bằng chứng lịch sử
[Báo cáo 09/12](../implementation/evidence/2026-12-09/round-02-fix-verification/index.html) tại mã 7b6c949 ghi 22 cloud write checks đạt, 285 lượt trang/quyền trên 53 mẫu route, 57 ca chức năng đạt và 1 email partial. Không đổi các kết quả này thành lượt thực thi mới.

## Giới hạn còn mở
Chưa có nghiên cứu/UAT người thật hoặc ký đủ 84 AC. Recovery email trọn luồng, runtime SHA/smoke của bản bàn giao hiện tại và tải/screen reader/Safari/Firefox chưa được xác nhận. Môi trường đã chọn và hosted QA lịch sử xem deployment register; không dùng nhận định của lượt PR #19 để phủ nhận phiên QA sau.
Thanh toán online, AI y tế, push/email nhắc lịch, camera QR và chữ ký số chưa tích hợp. QA data và bộ SIM không là bằng chứng khách hàng thật.
Merge mã nguồn không tự đóng các mục nghiệm thu sản phẩm. [Release gate](../release/RELEASE-GATE.md) · [Việc nhóm còn thực hiện](OPEN-ACTIONS.md).
