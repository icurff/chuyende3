# Product Value Assessment — Healthcare Portal

## Phương pháp

Đối chiếu [Business Goals](../research-discovery/findings/business-goals-outcomes.md), mã nguồn và báo cáo kỹ thuật để đánh giá khả năng đã xây và mức bằng chứng. Đây là đánh giá định tính từ artifact, chưa phải khảo sát hoặc phép đo vận hành.

## Đánh giá theo mục tiêu

| Goal | Khả năng đã xây | Nguồn | Kết luận giá trị |
|---|---|---|---|
| BG-01: lịch rõ ràng | Tách pending, giờ đề nghị, đồng ý và confirmed. | Business Rules, stories, [báo cáo AC](../implementation/reviews/AC-REMAINING-57-REVIEW.md). | Có trạng thái/hành vi được kiểm kỹ thuật. Chưa đo người dùng hiểu đúng hoặc giảm liên hệ lại. |
| BG-02: bàn giao công việc | Liên kết request với tiếp đón, lượt khám và kết quả theo phân công. | [Contract](../implementation/SUPABASE-CONTRACT.md), [hosted QA](../implementation/evidence/selected-release-qa/README.md). | Có chuỗi dữ liệu theo quyền. Chưa quan sát nhân viên để kết luận giảm nhập lại/công sức. |
| BG-03: đúng hồ sơ | Chọn người bằng ID, chặn tham chiếu sai, tệp riêng tư. | [Review tích hợp](../implementation/reviews/INTEGRATION-PR49-59.md), SQL/RLS và hosted theo nguồn. | Có cơ chế giảm rủi ro nhầm/lộ dữ liệu trong ca đã kiểm. Chưa có outcome tác vụ người thật. |
| BG-04: tin cậy kỹ thuật | Quyền server, revision, idempotency, kiểm lịch hợp lệ. | 134 SQL/RLS, 231 E2E local tại [summary](../implementation/evidence/remaining-ac-accessibility/summary.json), hosted phiên riêng. | Có bằng chứng theo ca/môi trường. Chưa kết luận tải cao hoặc vận hành dài hạn. |

## Giá trị học phần

Đã có web tích hợp Supabase, kho SDLC, lịch sử PR/review và bộ skill nguồn có minh chứng áp dụng. Story, mã và test giúp giải thích quyết định/lỗi. [Snapshot](PROJECT-FINAL-SNAPSHOT.json) ghi 71 mục Done theo phạm vi người phụ trách đóng. Số task/test mô tả output, không dùng thay chỉ số khách hàng.

## Đánh đổi định tính

- Supabase cung cấp dữ liệu chung và nhiều dịch vụ, đồng thời yêu cầu quản lý quyền, migration và cấu hình từng môi trường.
- Bốn vai trò mô tả rõ bàn giao nhưng tăng số trạng thái và lượng kiểm liên quan.
- AI hỗ trợ tạo/kiểm artifact nhưng cần con người đối chiếu nguồn và hiểu thay đổi.
- Chưa có dữ liệu chi phí, giờ công hay doanh thu xác nhận, nên không tính ROI/tỷ lệ tiết kiệm.

## Phản chứng và cách đo tiếp đề xuất

| Rủi ro giá trị không đạt | Bằng chứng nên thu |
|---|---|
| Hiểu đồng ý giờ là đã confirmed | Cho giải thích trạng thái sau tác vụ, ghi đúng/sai và lời giải thích. |
| Cơ sở vẫn nhập lại vào công cụ khác | Quan sát quy trình hiện tại và walkthrough cùng loại tác vụ. |
| Chọn nhầm người thân/tài liệu | Tác vụ với hai hồ sơ tổng hợp, ghi thao tác, trợ giúp và phục hồi. |
| Cập nhật đồng thời gây lệch lịch | Ca đồng thời đúng environment/SHA, có trạng thái trước/sau. |

Các phương pháp trên là đề xuất. Chưa có cỡ mẫu, ngưỡng đạt đã thống nhất hoặc kết quả người tham gia. [Phiếu outcome](OUTCOME-EVIDENCE-SHEET.md) ghi kết luận hiện có.

## Kết luận

Sản phẩm và bằng chứng kỹ thuật hỗ trợ đánh giá mức hoàn thành triển khai trong học phần. BG-01..03 có giá trị kỳ vọng từ thiết kế nhưng chưa đủ dữ liệu xác nhận hiệu quả sử dụng. BG-04 có bằng chứng theo ca đã lưu. Chưa kết luận giảm chờ, tăng doanh thu hoặc hài lòng.
