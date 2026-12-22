# Hồ sơ học phần Healthcare Portal

[Mục lục dành cho giảng viên](../SUBMISSION-INDEX.md) là điểm bắt đầu khi chấm/nộp bài.

| Cần xem | Nơi đọc |
|---|---|
| Có đủ đầu ra và file chưa | [Kiểm kê SDLC](SDLC-AUDIT.md), [dữ liệu kiểm kê](SDLC-AUDIT.json) |
| Từng mục của sáu tuần | [36 đầu ra](SYLLABUS-CHECKLIST.md), [CSV nguồn](SYLLABUS-CHECKLIST.csv) |
| Sản phẩm và kiến trúc | [Hiện trạng](CURRENT-STATE.md), [database/ERD](../implementation/DATABASE-DESIGN.md) |
| Kết quả kiểm kỹ thuật | [Báo cáo tổng hợp](../implementation/TEST-EXECUTION-REPORT.md) |
| Skill nguồn và bằng chứng | [AI Skills Kit](../ai-skills/README.md) |
| Sáu đầu ra cuối kỳ và slide | [Bộ bàn giao](../showcase/FINAL-SUBMISSION.md) |
| Phần cần hoạt động/xác nhận thật | [Sổ UAT](../uat/UAT-RESULTS.md), [AC](../product-requirements/AC-SIGNOFF.csv), [hành động nguồn](OPEN-ACTIONS.md) |

[Checklist trước khi nộp](../showcase/SUBMISSION-READINESS.md) ghi những bước nhóm có thể thực hiện ngay và đầu ra cần thu.

## Cách đọc bộ hồ sơ

Ma trận chỉ nơi lưu và trạng thái từng đầu ra. Kiểm kê xác nhận file không rỗng/liên kết nội bộ, đọc số dòng các sổ gốc; không tạo kết quả nghiên cứu, UAT hoặc chữ ký.

Bằng chứng kỹ thuật giữ môi trường/SHA của từng phiên. Các snapshot GitHub cũ giữ thời điểm của chúng. Project Done không tự biến đề xuất, biên bản trống hoặc input AI mô phỏng thành hoạt động đã thực hiện.

## Kiểm tra và tái dựng

[Document validation](document-validation.json) và [hướng dẫn công cụ](../../tools/README-docs.md). Chạy python tools/audit_sdlc_repository.py --write để dựng lại kiểm kê; chạy python tools/verify_course_deliverables.py để kiểm liên kết và cấu trúc.

[Bộ AI mô phỏng](../simulation/README.md) chỉ để tập phân tích, không thay nguồn thật.
