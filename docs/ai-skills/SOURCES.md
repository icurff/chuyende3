# Nguồn và quyền sử dụng skill

## Product Discovery

Nguồn: [phuryn/pm-skills](https://github.com/phuryn/pm-skills), thư mục pm-product-discovery/skills. Ba skill có minh chứng: identify-assumptions-new, prioritize-assumptions, interview-script.

Bản gốc nằm trong .agents/skills theo tên tương ứng. Giữ [MIT License](../../.agents/skills/PM-SKILLS-LICENSE) và [ghi nguồn](../../.agents/skills/PM-SKILLS-SOURCE.md). License được đối chiếu với [upstream](https://github.com/phuryn/pm-skills/blob/main/LICENSE). Không gán tác giả cho nhóm.

## Thiết kế Stitch

Nguồn: [google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills). [Ghi nguồn cài đặt](../../.agents/skills/STITCH-SKILLS-SOURCE.md) và [Apache-2.0](../../.agents/skills/STITCH-SKILLS-LICENSE) đã được giữ trong repo. Log ghi generate-design/enhance-prompt đã áp dụng theo phạm vi; manage-design-system mới review; design-md chưa đủ trace.

Không thay file skill cục bộ bằng phiên bản upstream hiện tại để suy ngược lịch sử. Lần cài trước chưa lưu commit upstream chính xác. Manifest ghi SHA-256 file cục bộ để nhận diện bản đang bàn giao, không khẳng định đó là hash bản đã chạy trong mọi phiên trước.

## Skill nền tảng tạo slide

Tên: Presentations. Nguồn cung cấp: OpenAI bundled runtime 26.1218.11356.

Đường dẫn đã đọc trong phiên:
C:/Users/ACER/.codex/plugins/cache/openai-primary-runtime/presentations/26.1218.11356/skills/presentations/SKILL.md

Đầu ra có thể kiểm: [công cụ Artifact Tool](../../tools/update_final_deck.mjs), [PPTX](../showcase/Healthcare-Portal-Final.pptx), [PDF](../showcase/Healthcare-Portal-Final.pdf), [báo cáo kiểm](../showcase/FINAL-ARTIFACT-CHECK.json).

Lượt đồng bộ sau merge #73 tiếp tục dùng Presentations bản runtime 26.1221.11919, tại cùng cây plugin với phiên bản tương ứng. Bản 26.1218.11356 phía trên giữ nguồn của lượt thiết kế trước; không suy đổi phiên bản thành lịch sử đã chạy lại.

Đây là tài nguyên nền tảng trong môi trường của agent, không phải repo công khai của nhóm. Không sao chép/phân phối lại file skill và helper nền tảng khi chưa có quyền phân phối. Mã công cụ trong repo yêu cầu runtime phù hợp để dựng lại.

## Phân biệt các loại nguồn

Yêu cầu của người phụ trách cho biết ý định sử dụng. Artifact/log tự ghi tên skill hỗ trợ truy vết việc đã báo cáo thực hiện. Tool execution trong phiên hỗ trợ kiểm trực tiếp. Tài liệu trùng tên với mục tiêu skill, tự nó, chưa chứng minh lượt chạy skill.

Checksum trong manifest chuẩn hóa xuống dòng về LF để đối chiếu được giữa Windows và GitHub CI. Không thay nội dung file skill gốc; đây là nhận diện bản bàn giao, không suy ngược phiên bản đã chạy trước đây.
