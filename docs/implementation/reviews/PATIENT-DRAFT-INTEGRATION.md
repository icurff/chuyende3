# Review và tích hợp 10 Draft patient
Người yêu cầu: nguyenthaison2408. Thực hiện đối chiếu/sửa/test: agent; tác giả các PR gốc: thuan09523. Không quy toàn bộ main hoặc code do agent sửa thành tự khai đóng góp của thành viên.

## Bản và cách tích hợp
Main trước lượt này: 976522b (đã có PR #61 SIM). PR #4 merge main riêng. Phần hữu ích #6/#9/#14/#15/#16 được merge vào nhánh #5, bản tổng hợp #5 qua strict required checks trước khi merge main. [Bằng chứng máy đọc](../evidence/patient-draft-integration/summary.json) ghi head/cây mã của bản đã kiểm, [99 case](../evidence/patient-draft-integration/browser-cases.csv) ghi từng actual.
Main sau tích hợp: 4f21e8d037e68a2ffd44d07ff766ccdd05877021. #4 và #5 đã merge main; #6/#9/#14/#15/#16 merge vào #5 trước đó. Cây mã main khớp bản đã test. Không suy SHA đang chạy trên URL alias từ SHA trong repo.

| PR | Phần đã có / loại bỏ | Phần giữ và cách xử lý |
|---|---|---|
| [#4](https://github.com/icurff/chuyende3/pull/4) | Static review không là visual acceptance | Báo cáo vào design-prototype/reviews; typography/zoom/contrast còn theo [#62](https://github.com/icurff/chuyende3/issues/62), thuan09523 |
| [#5](https://github.com/icurff/chuyende3/pull/5) | Giữ recovery/role hiện hành | Validation trước thiếu cấu hình, maxLength; điểm tích hợp bản tổng hợp |
| [#6](https://github.com/icurff/chuyende3/pull/6) | Main đã sửa inactive/empty states | aria-pressed và test favorites/search; sửa bước bỏ lưu trong Draft |
| [#8](https://github.com/icurff/chuyende3/pull/8) | Core identity/facility/slot đã có ở main; không lấy fallback bác sĩ sai | Đóng superseded, không merge nhánh cũ |
| [#9](https://github.com/icurff/chuyende3/pull/9) | Guard hủy và unpaid đã có | Nhãn hủy theo vai trò, hướng dẫn tài khoản, reset QR và case thanh toán |
| [#11](https://github.com/icurff/chuyende3/pull/11) | Family ID/self/date đã có | Đóng superseded; test hai hồ sơ cùng tên giữ trong #16 |
| [#12](https://github.com/icurff/chuyende3/pull/12) | Signed URL stale/error/retry đã có | Đóng superseded; test read-only/missing file giữ trong #16 |
| [#14](https://github.com/icurff/chuyende3/pull/14) | Không thay provider/validation ngày mới bằng mã cũ | Cảnh báo expiry, step, khóa dose; giữ test xóa thuốc có lịch sử và cập nhật accessible name |
| [#15](https://github.com/icurff/chuyende3/pull/15) | Giữ guard chat và marker max(server-event time) | Feedback/khóa nút đã đọc và regression lưu marker |
| [#16](https://github.com/icurff/chuyende3/pull/16) | Không thay config/tests hiện hành | Số chưa đọc cho screen reader; keyboard/form/cross-tab và test lấy từ #11/#12 |

## Kiểm chứng
- 99 E2E ở 1440/768/375 đạt, 0 fail/flaky/skipped. Lượt đầu bị dừng do locator tên nút cũ; không tính là pass.
- Storage error/retry mock 2 và recovery mock 5 đạt; không chứng minh email/tệp hosted trọn luồng.
- Format/build, unit 47 và cloud-script stub 17 đạt.
- SQL/RLS PGlite 115 đạt trong phiên trước thay đổi UI, cây supabase không đổi. Hosted verify:cloud 17 đạt, chỉ đọc; không seed/ghi/xóa hoặc thay cấu hình hosted.
- Cây apps/web và supabase của #5 tổng hợp khớp chính xác bản đã chạy 99 test. Không cần chuyển số liệu lịch sử thành một lần chạy mới.

## Task và phần còn thiếu
FE1-02..11 giữ cho thuan09523 theo phạm vi PR; tác giả/đóng góp lịch sử không đổi. Visual QA còn thiếu được tách #62, không đánh dấu hoàn thành theo static report.
#20–#31 thuộc nguyenthaison2408 theo yêu cầu mới nhất. PR #61 không hoàn tất #21/#24/#29/#31; chúng tiếp tục mở.
Research/UAT người thật, Charter/đóng góp/meeting, 84 AC sign-off, email thật, deployed alias SHA và release acceptance còn thiếu. Không lấy SIM hoặc CI xanh để đóng các task này.

## Bàn giao
[Phân công hiện hành](../../agile/ASSIGNMENTS.md), [brief cơ hội](../../research-discovery/findings/owner-opportunity-brief.md), [12 scenario→AC/dữ liệu](../../uat/SCENARIO-AC-HANDOFF.csv), [bảng nhận việc](../../team/TASK-TRACKER.md). Usage log giữ executor=agent, chưa có review độc lập của thành viên.
