# Phối hợp nghiên cứu và đưa bằng chứng vào yêu cầu

Phân công triển khai dành cho [ba thành viên](../../../team/README.md); bạn phụ trách QA/sửa lỗi. Kế hoạch nghiên cứu đang dùng ở [Research Plan](../../research-plan.md).

- TV1 rà người bệnh/người đặt hộ, P01 và các bước tìm/đặt/đọc kết quả.
- TV2 rà lễ tân, bác sĩ, quản trị và các bước bàn giao/thăm khám.
- TV3 rà khả thi dữ liệu dùng chung, quyền và điều kiện môi trường.
- Mỗi người ghi loại nguồn/giới hạn; nhóm đối chiếu kết luận trước khi sửa yêu cầu.

Chưa có người tham gia hoặc kết quả phỏng vấn thật được xác minh. Mẫu ghi chép và các CSV trống chỉ là công cụ chuẩn bị.

## Đưa một nhận định vào PRD

1. Ghi mã nguồn/bằng chứng, bối cảnh, điều thực sự thấy và điều chưa chứng minh.
2. Đối chiếu [giả định](../../assumptions.md) và phản chứng.
3. Nhóm quyết định tiếp tục/điều chỉnh/chưa đủ dữ liệu với lý do.
4. Nếu thay nghiệp vụ, sửa [PRD](../../../product-requirements/PRD.md), rules, story/AC, backlog và task liên quan cùng nhau.
5. Kiểm tra kỹ thuật theo yêu cầu mới, không dùng phỏng vấn để thay chứng minh RLS/transaction hoặc test để thay nhu cầu người dùng.
