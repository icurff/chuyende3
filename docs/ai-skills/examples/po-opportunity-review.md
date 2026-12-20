# Áp dụng PO — review cơ hội
**Tác giả: agent; áp dụng trên tài liệu dự án, không phải câu trả lời người dùng hoặc đóng góp được gán cho sinh viên.**

Skill: [healthcare-po-discovery](../../../.agents/skills/healthcare-po-discovery/SKILL.md).
Nguồn đã đọc: [Problem Statement](../../research-discovery/findings/problem-statement.md), [Opportunities](../../research-discovery/findings/opportunity-backlog.md), [priorities](../../research-discovery/prioritized-assumptions.md), [PRD](../../product-requirements/PRD.md), [hiện trạng](../../course/CURRENT-STATE.md).
Câu hỏi: kiểm chứng gì trước khi khẳng định giá trị?

| Cơ hội | Căn cứ | Tin cậy về nhu cầu |
|---|---|---|
| OP-01 hiểu trạng thái lịch | Khớp lựa chọn lịch hẹn của người phụ trách; code tách accepted/confirmed | Thấp: chưa có sự việc từ người dùng |
| OP-02 đúng người khi đặt hộ | Có ID/ownership, guard; nhầm người có hậu quả lớn | Chưa rõ tần suất/cách làm thực |
| OP-03 bàn giao không thêm việc | Journey liên kết lịch → khám → kết quả | Thấp: chưa quan sát vận hành |

Đề xuất kiểm chứng A01/A04: hỏi lần gần nhất đặt/nhận lịch, công cụ hiện tại và cả trường hợp đã đáp ứng tốt; sau đó thử tác vụ. Không tìm được khó khăn hoặc tăng nhập lại là phản chứng cần giữ và sửa giả thuyết. Chưa tiếp cận ai thì ghi research chưa thực hiện.
[BG-01..04](../../research-discovery/findings/business-goals-outcomes.md) là outcome dự kiến. Output đã có là phần mềm và test, chưa đo giảm chờ/lỗi hoặc hài lòng. Không chấm điểm số khi thiếu dữ liệu.
Cần nhóm xác nhận cơ sở/đối tượng, người ưu tiên backlog và quyết định sau feedback. Chưa tự đổi phạm vi hay chốt nhu cầu.
