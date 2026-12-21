# Prompt chạy lại các skill đã có minh chứng

Các prompt dưới đây rút gọn để tái sử dụng, không phải transcript nguyên văn của phiên trước. Agent cần đọc SKILL.md và kiểm nguồn đầu vào trước khi thực hiện.

## identify-assumptions-new

Đọc skill .agents/skills/identify-assumptions-new/SKILL.md và tài liệu ý tưởng Healthcare Portal. Phân tích đủ tám nhóm rủi ro. Với mỗi giả định, ghi căn cứ, độ tin tưởng, hậu quả nếu sai và cách kiểm chứng. Không biến nhập vai AI thành nghiên cứu thật.

## prioritize-assumptions

Đọc skill .agents/skills/prioritize-assumptions/SKILL.md và docs/research-discovery/inputs/01-assumptions.md. Ưu tiên theo Impact × Risk, giải thích thang đánh giá, chọn tối đa ba giả định và đề xuất bằng chứng/tiêu chí quyết định. Không tự tạo số khảo sát.

## interview-script

Đọc skill .agents/skills/interview-script/SKILL.md, giả định và ưu tiên. Soạn hai kịch bản 20–30 phút cho lễ tân/quản lý và người từng đặt/đi khám. Hỏi hành vi đã xảy ra, tránh dẫn dắt, có consent và mẫu ghi chép. Không tự trả lời phỏng vấn.

## enhance-prompt và generate-design

Đọc hai SKILL.md tương ứng, DESIGN.md và báo cáo lỗi giao diện. Viết prompt chỉ rõ màn, trạng thái và điều kiện cần sửa. Trước thao tác Stitch, xác nhận đúng project/tài sản hiện có. Chỉ báo cáo thay đổi sau khi quan sát kết quả. Nếu dùng trình duyệt thay MCP, ghi đúng cách đã dùng.

## Presentations

Dùng skill Presentations của môi trường có hỗ trợ để đọc hồ sơ sản phẩm và thiết kế lại slide. Giữ số liệu theo nguồn, dùng ảnh QA có nhãn, sơ đồ/bảng chỉnh sửa được và notes có nguồn. Xuất PPTX/PDF, kiểm chữ tiếng Việt và bố cục. Không gọi việc xuất slide là UAT.
