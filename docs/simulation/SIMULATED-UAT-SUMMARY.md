# PHÂN TÍCH UAT MÔ PHỎNG — không phải báo cáo chạy test

[12 dòng giả định](SIMULATED-UAT.csv) được tạo để tập phân biệt PASS / FAIL / PARTIAL / BLOCKED; mọi trạng thái đều có tiền tố SIMULATED. Không có thời gian đo, người dùng thật, screenshot hoặc test run.

## Bài học từ tình huống dựng

- SIM của UAT-02/04: có thể hiểu nhầm pending/accepted. Giả thuyết để quan sát, chưa là lỗi UI đã phát hiện.
- SIM của UAT-08: có thể khó tìm thao tác mở kết quả; cần tác vụ thật trước khi quyết định sửa.
- SIM của UAT-06: thiếu điều kiện đúng ngày là BLOCKED, không là thành công hay lý do nới rule.
- SIM của UAT-09: cần kiểm tra người dùng hiểu số đếm nhật ký không phải đánh giá điều trị.

## Quyết định luyện tập

Tạo câu hỏi đào sâu và cách thu evidence cho mỗi giả thuyết. Không tự triển khai tính năng chỉ từ dữ liệu dựng. Không tính tỷ lệ thành công hoặc đưa SIM vào nghiệm thu/biểu đồ tiến độ thật.
[UAT thật](../uat/UAT-RESULTS.md) vẫn NOT_RUN; [AC sign-off](../product-requirements/AC-SIGNOFF.csv) vẫn chưa ký.
