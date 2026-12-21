# AI Skills Kit — Các skill đã có dấu vết sử dụng

Bộ nộp tập hợp skill nguồn, cách áp dụng và minh chứng đầu ra trong Healthcare Portal. Nhóm không nhận các skill tham khảo là tự viết. Bốn kit quy trình tự soạn trước đây đã được gỡ theo yêu cầu người phụ trách; lịch sử vẫn truy được qua Git.

## Danh sách có bằng chứng áp dụng

| Skill | Nguồn / file gốc | Minh chứng đầu ra | Mức bằng chứng |
|---|---|---|---|
| identify-assumptions-new | [phuryn/pm-skills](https://github.com/phuryn/pm-skills), [SKILL.md](../../.agents/skills/identify-assumptions-new/SKILL.md) | [01-assumptions](../research-discovery/inputs/01-assumptions.md), mục 1 | Artifact tự ghi rõ skill và phân tích tám nhóm rủi ro. |
| prioritize-assumptions | [phuryn/pm-skills](https://github.com/phuryn/pm-skills), [SKILL.md](../../.agents/skills/prioritize-assumptions/SKILL.md) | [02-prioritized-assumptions](../research-discovery/inputs/02-prioritized-assumptions.md) | Artifact ghi skill, ma trận Impact × Risk và ưu tiên. |
| interview-script | [phuryn/pm-skills](https://github.com/phuryn/pm-skills), [SKILL.md](../../.agents/skills/interview-script/SKILL.md) | [03-interview-guide](../research-discovery/inputs/03-interview-guide.md), mục 1 | Có tên skill, nguồn, đầu vào và kịch bản. Chưa phỏng vấn. |
| generate-design | [google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills), [SKILL.md](../../.agents/skills/generate-design/SKILL.md) | [Implementation log](../design-prototype/reviews/IMPLEMENTATION-LOG.md), [báo cáo sửa](../design-prototype/reviews/FIX-VERIFICATION-2026-12-01.md), [prototype](../design-prototype/prototype/index.html) | Log ghi áp dụng qua Opera GX/Stitch Agent. Không nhận là chạy MCP. |
| enhance-prompt | [google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills), [SKILL.md](../../.agents/skills/enhance-prompt/SKILL.md) | [Báo cáo sửa](../design-prototype/reviews/FIX-VERIFICATION-2026-12-01.md), mở đầu | Log ghi đọc để cụ thể hóa prompt sửa. Chưa có transcript riêng từng prompt. |
| Presentations | Skill nền tảng OpenAI, [hồ sơ nguồn](SOURCES.md) | [PPTX](../showcase/Healthcare-Portal-Final.pptx), [PDF](../showcase/Healthcare-Portal-Final.pdf), [công cụ dựng](../../tools/update_final_deck.mjs), [kiểm artifact](../showcase/FINAL-ARTIFACT-CHECK.json) | Đã quan sát đọc skill và dùng Artifact Tool trong phiên làm slide. Không phân phối lại skill nền tảng. |

Năm mục đầu dựa trên lời ghi trong artifact/log đã lưu, chưa có transcript tool đầy đủ để kiểm độc lập mọi thao tác lịch sử. Presentations có hoạt động trực tiếp trong phiên hiện tại. Các lượt do agent thực hiện theo yêu cầu người phụ trách; chưa suy thành từng thành viên đã tự đọc/chạy/review.

## Phần chuẩn bị hoặc chưa đủ dấu vết

| Skill | Trạng thái đúng với bằng chứng |
|---|---|
| [manage-design-system](../../.agents/skills/manage-design-system/SKILL.md) | [Review](../design-prototype/reviews/DESIGN-SYSTEM-REVIEW.md) ghi đã đọc và chuẩn bị phương án, chưa tạo/cập nhật Design System từ xa. |
| [design-md](../../.agents/skills/design-md/SKILL.md) | Có yêu cầu trong trao đổi và [DESIGN.md](../design-prototype/DESIGN.md), nhưng thiếu log trực tiếp nối lượt chạy với bản xuất gốc. Không tính vào sáu mục có dấu vết áp dụng ở trên. |

Các skill khác trong [.agents/skills](../../.agents/skills/README.md) mới là danh sách cài sẵn/tham khảo nếu chưa có minh chứng. Không suy việc dùng product-vision, personas hoặc canvas chỉ từ tên file đầu ra. summarize-interview chưa được coi là đã dùng khi chưa có bản ghi phỏng vấn.

## Cách kiểm tra bộ nộp

[Manifest](manifest.json) giữ trạng thái, nguồn, file gốc, checksum bản cục bộ và liên kết evidence. [Usage log](USAGE-LOG.csv) là bảng tổng hợp, không phải transcript nguyên thủy. [Nguồn và license](SOURCES.md), [prompt để chạy lại](PROMPTS.md), [quy tắc kiểm](VALIDATION.md).

Mở file evidence trước, tìm tên skill và bước đã ghi, rồi đối chiếu đầu ra. Người trong nhóm bổ sung lời giải thích/correction và xác nhận phần mình đã thực hiện. Không tạo người tham gia, khảo sát, thời gian tiết kiệm hoặc chữ ký để chứng minh hiệu quả skill.
