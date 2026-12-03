# Kiểm chứng nhu cầu Healthcare Portal

Ngày chuẩn bị: 02/12/2026, Asia/Saigon. **Trạng thái: chưa tuyển được người tham gia, chưa thực hiện nghiên cứu người thật.** Người phụ trách đã xác nhận trong trao đổi ngày 02/12 rằng nhóm chưa tiếp cận được ai. Không có kết quả phỏng vấn mới trong bộ này.

Mục tiêu là tìm bằng chứng để biết vấn đề đặt/điều phối lịch có đáng giải quyết, cho ai và trong bối cảnh nào. Việc prototype chạy đúng không tự trả lời câu hỏi này. Bối cảnh hiện tại là nhóm 9 người làm demo học phần; mở rộng thành sản phẩm vận hành thật vẫn cần nghiên cứu riêng.

## Dùng bộ này theo thứ tự

1. Đọc [kế hoạch và tiêu chí](01-validation-plan.md), thống nhất bối cảnh muốn tìm hiểu.
2. Dùng [lời mời và sàng lọc](02-recruitment.md) để nhóm tự tuyển người thật tự nguyện. Agent chưa gửi tin hoặc liên hệ ai.
3. Chạy [kịch bản phỏng vấn](03-session-guide.md), hỏi về trải nghiệm trước khi cho xem giao diện.
4. Mỗi buổi có một bản [ghi chép](04-session-notes-template.md). Mẫu trống không phải người tham gia đã có.
5. Chuyển từng bằng chứng có nguồn vào [sổ bằng chứng và quyết định](05-evidence-and-decisions.md).
6. Đối chiếu [phân công và điều kiện đưa vào PRD](06-team-and-prd-gate.md).

`recruitment-tracker.csv` và `evidence-register.csv` chỉ có hàng tiêu đề, chưa có người, câu trả lời hay kết quả giả. Các con số và ngưỡng xuất hiện trong kế hoạch đều là **đề xuất chưa kiểm chứng**, không phải kết quả thu được.

## Căn cứ và skills

- [Giả định ban đầu](../../inputs/01-assumptions.md), [ưu tiên](../../inputs/02-prioritized-assumptions.md), [kịch bản nền](../../inputs/03-interview-guide.md), [kế hoạch nền](../../inputs/05-research-plan.md).
- [Problem Statement](../../findings/problem-statement.md) và [User Personas](../../findings/user-personas.md): nguồn định hướng và giả thuyết, không phải phát hiện thực địa.
- [Nghiệm thu prototype](../../../design-prototype/reviews/COMPLETION-2026-12-01.md): bằng chứng kỹ thuật; không được nhập như bằng chứng nhu cầu.
- Skill `interview-script`: `C:/Users/ACER/.codex/skills/interview-script/SKILL.md`; [bản trong repo](../../../../.agents/skills/interview-script/SKILL.md).
- Skill `brainstorm-experiments-new`: `C:/Users/ACER/.codex/skills/brainstorm-experiments-new/SKILL.md`; [bản trong repo](../../../../.agents/skills/brainstorm-experiments-new/SKILL.md).
- Repository nguồn: [phuryn/pm-skills](https://github.com/phuryn/pm-skills), thư mục `pm-product-discovery/skills/`.

Đã áp dụng quy trình hỏi hành vi quá khứ, thử nghiệm ít công sức, bằng chứng hành động và tiêu chí tiếp tục/điều chỉnh. Chưa chạy các thử nghiệm; không tự tạo báo cáo kết quả. Bộ tài liệu này bổ sung giai đoạn sau prototype, không sửa lại bảy đầu vào lịch sử.

## Phần cần người thật cung cấp

Nhóm cần tự tuyển, xin đồng ý và thực hiện buổi trao đổi; người tham gia kể việc đã xảy ra và người vận hành rà quy trình. Khi có bản ghi đã loại tên/số điện thoại và thông tin khám, agent có thể tổng hợp, liên kết giả định và đề xuất sửa PRD. Nếu vẫn chưa có ai, kết quả hợp lệ là “chưa đủ bằng chứng”, không phải “nhu cầu đã được xác nhận”.