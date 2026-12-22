# Báo cáo kiểm thử tổng hợp để nộp cuối kỳ

## Phạm vi

Tổng hợp các bằng chứng đã lưu; **không chạy lại ứng dụng trong lượt hoàn thiện hồ sơ SDLC**. Kết quả áp dụng theo commit, môi trường và ca của nguồn. Không cộng số ca khác lớp/khác phiên thành một tỷ lệ đạt chung.

## Các bộ bằng chứng chính

| Lớp kiểm | Kết quả trong nguồn | Phiên bản / phạm vi | Mở bằng chứng |
|---|---|---|---|
| Unit | 63 đạt | Local tại 4caa67b | [Summary](evidence/remaining-ac-accessibility/summary.json) |
| SQL/RLS | 134 đạt | PGlite local, giả lập ngữ cảnh Auth/Storage | [Summary](evidence/remaining-ac-accessibility/summary.json) |
| Browser E2E | 231 đạt | Chromium fixture, theo ba kích thước trong report | [Review AC](reviews/AC-REMAINING-57-REVIEW.md) |
| Accessibility tự động | 96 lượt quét, 0 vi phạm xác định, 39 lượt color-contrast chưa kết luận | Rule-scan occurrences, cần xem thủ công; không tuyên bố đạt mọi tiêu chí | [Evidence](evidence/remaining-ac-accessibility/README.md) |
| Hosted read-only | 17 đạt | QA Auth/role/read isolation tại thời điểm nguồn, không mutation | [Summary](evidence/remaining-ac-accessibility/summary.json) |
| Hosted nghiệp vụ | 41 ca API và 4 public UI đạt | Phiên riêng tại 3773b2e, có tạo QA/cleanup theo manifest | [Selected release QA](evidence/selected-release-qa/README.md) |
| Realtime | Nhận event message INSERT mới trong phiên hosted | Chứng minh trường hợp đã ghi, chưa suy mọi luồng reconnect | [Hosted QA](evidence/selected-release-qa/hosted-qa.json) |
| Hồ sơ/slide | Theo báo cáo kiểm hiện hành | Kiểm file, liên kết, manifest skill và xuất slide, không phải test app | [Document validation](../course/document-validation.json), [slide check](../showcase/FINAL-ARTIFACT-CHECK.json) |

Nguồn bổ trợ: [review tích hợp PR #49–#59](reviews/INTEGRATION-PR49-59.md), [defect log](../release/DEFECT-LOG.csv). Báo cáo cũ giữ thời điểm và SHA, không mô tả lỗi đã sửa là còn mở chỉ vì bản cũ từng ghi FAIL.

## Từ test case tới kết quả

[TEST-DATA](../product-requirements/TEST-DATA.md) liệt kê tình huống và mong đợi. [TRACEABILITY](../product-requirements/TRACEABILITY.md) liên kết nhu cầu/story/màn/task/test. [AC-READINESS](../product-requirements/reviews/AC-READINESS.csv) chỉ mức bằng chứng kỹ thuật; [AC-SIGNOFF](../product-requirements/AC-SIGNOFF.csv) lưu quyết định nghiệm thu riêng.

Mở TD-W03 và US-W05 để đối chiếu đúng danh tính người khám. Phần ca đồng thời, ownership, tệp riêng tư cần đọc rõ là PGlite, mock hay hosted trước khi kết luận.

## Sửa lỗi và kiểm lại

[Báo cáo tích hợp](reviews/INTEGRATION-PR49-59.md) và [review 57 AC](reviews/AC-REMAINING-57-REVIEW.md) dẫn tới regression, lỗi tham chiếu hồ sơ, trạng thái trống, xem tệp và cải thiện focus/tương phản. Các ca đã kiểm có nguồn theo phiên. Lượt lập báo cáo này không tạo test mới hoặc đổi dữ liệu hosted.

## Phần chưa được các báo cáo trên chứng minh đầy đủ

UAT/nghiên cứu với người dùng thật, chữ ký 84 AC, email khôi phục trọn luồng, screen reader và vận hành dài hạn chưa có đủ nguồn. 39 lượt axe chưa kết luận không được chuyển thành PASS hoặc gọi là 39 vi phạm xác định. Chi tiết theo [phạm vi bàn giao](../release/DELIVERY-SCOPE.md) và sổ gốc.

Việc Project Done là quyết định đóng phạm vi công việc, không tự thay UAT/AC. [Kết quả UAT](../uat/UAT-RESULTS.md) và các sổ nguồn giữ nguyên.
