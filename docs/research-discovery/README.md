# Research & Discovery

Cập nhật mục lục: **03/12/2026**. Chia thành ba nhóm tài liệu để phân biệt đầu vào, tổng hợp hiện hành và việc kiểm chứng còn cần làm.

## Trạng thái

Nhóm có bộ giả định, desk research và các artifact tổng hợp, nhưng chưa tiếp cận người tham gia nghiên cứu theo xác nhận ngày 02/12. Prototype đã có kiểm tra kỹ thuật riêng; điều đó không xác nhận nhu cầu. Bối cảnh hiện tại là demo học phần, chưa phải hệ thống vận hành cơ sở thật.

## Findings — tổng hợp nghiên cứu đang tham chiếu

| Tài liệu | Nội dung |
|---|---|
| [Problem Statement](findings/problem-statement.md) | CP-01, SP-01–SP-04, nhu cầu N01–N05 và trạng thái giả định |
| [Competitor Analysis](findings/competitor-analysis.md) | Giải pháp hiện có và phụ lục nguồn S01–S14 |
| [User Personas](findings/user-personas.md) | Vai trò P01/P02/P03 và JTBD giả thuyết |
| [Customer Journey Map](findings/customer-journey-map.md) | Hành trình tham chiếu, hiện trạng giả thuyết và luồng prototype |
| [Product Vision v2](findings/product-vision-v2.md) | Tầm nhìn và ranh giới giá trị |
| [Lean Canvas v2](findings/lean-canvas-v2.md) | Mô hình giá trị và các giả thuyết cần kiểm chứng |

“Findings” là tên nhóm file tổng hợp, không đồng nghĩa toàn bộ nội dung đã được xác thực. Giữ các nhãn thông tin có căn cứ, suy luận, giả thuyết, phương án đề xuất và chưa xác định theo từng tài liệu.

## Validation — chuẩn bị kiểm chứng người thật

[Bộ ngày 02/12/2026](validation/2026-12-02/README.md) gồm kế hoạch, lời mời/sàng lọc, kịch bản phỏng vấn hai vai trò, mẫu ghi chép, sổ bằng chứng và phân công đề xuất cho 9 người. Hai CSV hiện chỉ có tiêu đề; chưa có câu trả lời hoặc kết quả phỏng vấn.

Ba giả định trọng tâm là VAL-01 (vấn đề đủ quan trọng), USE-03 (không tăng việc cho lễ tân), FEA-01 (mô hình quy tắc phù hợp). Đọc [kế hoạch](validation/2026-12-02/01-validation-plan.md) trước khi tuyển. Không dùng AI nhập vai hay lời khen giao diện thay bằng chứng nhu cầu.

## Inputs — bảy đầu vào lịch sử

| Tài liệu | Vai trò |
|---|---|
| [01-assumptions.md](inputs/01-assumptions.md) | 24 giả định thuộc tám nhóm |
| [02-prioritized-assumptions.md](inputs/02-prioritized-assumptions.md) | Ma trận định tính và kế hoạch kiểm chứng |
| [02-product-vision.md](inputs/02-product-vision.md) | Tầm nhìn ban đầu |
| [03-lean-canvas.md](inputs/03-lean-canvas.md) | Canvas ban đầu |
| [03-interview-guide.md](inputs/03-interview-guide.md) | Kịch bản nền |
| [04-proto-personas.md](inputs/04-proto-personas.md) | Vai trò giả thuyết ban đầu |
| [05-research-plan.md](inputs/05-research-plan.md) | Kế hoạch nền |

Nội dung các file này giữ vai trò lịch sử; lần sắp xếp chỉ cập nhật đường dẫn/tham chiếu để tìm đúng tài liệu, không biến kế hoạch thành kết quả. Đọc ngày/nhãn trong từng file. Các đoạn nhắc nguồn lực hoặc tiến độ cũ không tự là trạng thái mới nhất của nhóm.

## Nguồn và tên đầu ra cũ

D1/E01–E09 là dấu vết tài liệu ý tưởng; các nhân vật và số liệu AI role-play là mô phỏng. S01–S14 được giữ trong [phụ lục nguồn](findings/competitor-analysis.md#phu-luc-nguon), không được kiểm tra lại nguồn bên ngoài trong lần sắp xếp thư mục này.

| Tên trước khi gộp | Nội dung hiện hành |
|---|---|
| evidence-log.md | Phụ lục nguồn trong Competitor Analysis |
| research-findings.md, discovery-review.md | Problem Statement và trạng thái giả định |
| research-summary.md | Mục lục này và các findings |
| value-proposition.md | Product Vision v2 |

Skills liên quan nằm trong `.agents/skills/` ở gốc repo: identify-assumptions-new, prioritize-assumptions, interview-script, brainstorm-experiments-new và các skills tổng hợp research. Đầu ra của agent cần được nhóm rà soát, không tự là bằng chứng khách hàng.

Tiếp theo: [Product Requirements](../product-requirements/README.md). Trước khi có người tham gia, PRD vẫn là bản nháp cho demo có nhãn giả định.