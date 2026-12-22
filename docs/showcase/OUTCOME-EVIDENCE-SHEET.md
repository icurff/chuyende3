# Bảng bằng chứng giá trị — Healthcare Portal

Đọc cùng [Product Value Assessment](PRODUCT-VALUE-ASSESSMENT.md), các trường hợp PV-01..03. Đây là tổng hợp kết luận theo nguồn, chưa phải kết quả khảo sát.

| Goal | Trường hợp | Đầu ra/bằng chứng | Kết luận hiện có | Bằng chứng cần thu tiếp |
|---|---|---|---|---|
| BG-01: lịch rõ ràng | PV-01: đề nghị, phản hồi và chốt | Rules, E2E fixture, hosted pending/proposal/concurrency | Có cơ chế hiệu lực lịch trong ca đã kiểm | Lời giải thích trạng thái/giờ sau tác vụ của người dùng |
| BG-02: bàn giao | PV-03: check-in, record và kết quả | Contract, hosted queue/record/Storage | Có chuỗi dữ liệu theo quyền | Quan sát quy trình cơ sở, bước nhập lại và trợ giúp |
| BG-03: đúng hồ sơ | PV-02, PV-03: danh tính và tệp | Regression tham chiếu sai, SQL/RLS, hosted quyền tệp | Có bảo vệ trong ca kiểm; chưa có outcome tác vụ thật | Chọn/tìm đúng hồ sơ, lỗi chọn nhầm và phục hồi |
| BG-04: tin cậy | PV-01/PV-03 và kiểm server | 63 unit, 134 SQL/RLS PGlite, 231 E2E tại 4caa67b; hosted riêng | Theo ca/phiên nguồn, chưa suy vận hành dài hạn | Phạm vi nghiệm thu, môi trường/SHA và người review rõ |

## Nguồn

[Summary local/readonly](../implementation/evidence/remaining-ac-accessibility/summary.json), [Hosted QA/cleanup](../implementation/evidence/selected-release-qa/README.md), [review tích hợp](../implementation/reviews/INTEGRATION-PR49-59.md), [Test Data](../product-requirements/TEST-DATA.md), [Business Goals](../research-discovery/findings/business-goals-outcomes.md).

[Sổ nghiên cứu](../research-discovery/validation/2026-12-02/evidence-register.csv) và [UAT](../uat/UAT-RESULTS.md) giữ nguồn người thật riêng.

## Cách bổ sung khi có dữ liệu thực

Ghi vai trò/bối cảnh, cách tuyển, baseline có thể đối chiếu, tác vụ, actual, trợ giúp, phản chứng và người review. Ngưỡng/cỡ mẫu là đề xuất tới khi nhóm thống nhất trước phiên. Không dùng QA hoặc số test thay người tham gia, thời gian tiết kiệm hay hài lòng.
