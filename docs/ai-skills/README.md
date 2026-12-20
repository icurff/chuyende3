# AI Skills Kit — Healthcare Portal

Bốn skill do agent hỗ trợ soạn theo quy tắc dự án, để nhóm hiểu, review và tái sử dụng. Không coi các file này là đóng góp tự làm của một thành viên khi người đó chưa review/thực hành.

| Vai trò | Skill gốc trong repo | Minh họa áp dụng trong đợt này |
|---|---|---|
| PO | [healthcare-po-discovery](../../.agents/skills/healthcare-po-discovery/SKILL.md) | [PO review](examples/po-opportunity-review.md) |
| BA | [healthcare-ba-requirements](../../.agents/skills/healthcare-ba-requirements/SKILL.md) | [BA traceability](examples/ba-date-and-booking-review.md) |
| Developer | [healthcare-dev-change](../../.agents/skills/healthcare-dev-change/SKILL.md) | [Dev handoff plan](examples/dev-handoff-plan.md) |
| QA | [healthcare-qa-evidence](../../.agents/skills/healthcare-qa-evidence/SKILL.md) | [QA release assessment](examples/qa-release-assessment.md) |

[Manifest](manifest.json) · [Kiểm tra kit](VALIDATION.md) · [Prompt chạy](PROMPTS.md) · [Usage log](USAGE-LOG.csv).

## Cách dùng

Mở repository trong môi trường có hỗ trợ project skills ở .agents/skills. Nếu công cụ không tự nhận, yêu cầu agent đọc đúng file SKILL.md và làm theo cho task đã chỉ định; không cần chép toàn bộ skills vào file báo cáo. Không thay bộ skill chung mà nhóm đã tải.

Mỗi lần dùng cần ghi task, input, skill/source, output, điều đã được kiểm chứng và người review. Với nhóm, hãy đọc file và giải thích các bước bằng lời của mình. Ví dụ hiện có là lần áp dụng do agent làm trên artifact thật; chưa phải một nghiên cứu người dùng hay đánh giá độc lập tính hiệu quả của kit.

## Nguồn và tái sử dụng

Các file healthcare-* là quy trình riêng của project. Bộ tham khảo PM [phuryn/pm-skills](https://github.com/phuryn/pm-skills) và các skill thiết kế đã cài có thể dùng bổ trợ theo phạm vi, không được nhận là do nhóm tự viết. Giữ license/nguồn của file tham khảo, không chép nguyên rồi đổi tên tác giả.

Không có skill nào tự cấp quyền áp dụng database live, gửi tin cho người khác hoặc merge. Dùng lại trong project khác phải điều chỉnh paths/contract và xác minh lại các bất biến.

## Lượt thực hiện task hiện hành
Theo yêu cầu nguyenthaison2408, agent đã đọc cả bốn SKILL.md và áp dụng vào brief cơ hội, bàn giao scenario→AC, xử lý các PR và kiểm kỹ thuật. Usage log ghi executor=agent; chưa thay các lượt thực hành/review độc lập của thành viên. Xem [báo cáo tích hợp](../implementation/reviews/PATIENT-DRAFT-INTEGRATION.md).
