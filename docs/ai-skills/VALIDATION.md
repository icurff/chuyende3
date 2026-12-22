# Kiểm tra AI Skills Kit theo bằng chứng

Kiểm bộ nộp hiện hành không đếm bốn kit tự soạn nữa.

1. Mỗi mục manifest có trạng thái rõ: APPLIED_REPORTED, APPLIED_OBSERVED, REVIEW_ONLY hoặc REQUESTED_UNCONFIRMED.
2. Mỗi mục có nguồn và ít nhất một output/evidence tồn tại trong repository.
3. Với skill upstream, file SKILL.md tồn tại, đúng name và có checksum bản cục bộ. Với Presentations, path nền tảng và nhà cung cấp được ghi; không yêu cầu bản sao phân phối trong repo.
4. Usage log khớp manifest, không biến review-only hoặc thiếu trace thành đã chạy.
5. Skill cài sẵn không tự vào danh sách áp dụng. Tệp research/prototype không tự chứng minh người dùng thật đã xác nhận.
6. Bốn thư mục kit tự soạn đã được gỡ; file/log hiện hành không còn liên kết hỏng tới chúng.

Chạy: python tools/verify_course_deliverables.py.

Kiểm tự động xác minh cấu trúc, đường dẫn, trạng thái và checksum. Nó không xác thực thay transcript lịch sử, hiểu biết thành viên hoặc hiệu quả người dùng. Khi có log mới, cập nhật evidence và trạng thái bằng căn cứ, không chỉ tick checklist.

Checksum trong manifest chuẩn hóa xuống dòng về LF để đối chiếu được giữa Windows và GitHub CI. Không thay nội dung file skill gốc; đây là nhận diện bản bàn giao, không suy ngược phiên bản đã chạy trước đây.
