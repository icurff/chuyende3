# Gate release — đề xuất để nhóm xác nhận
1. Xác định SHA/URL/migration; PR được review, CI đúng SHA đạt; phân biệt main/preview.
2. Đối chiếu và ký 84 AC bằng test case/evidence cụ thể; không ký hàng loạt theo tổng số test.
3. Không còn lỗi mở về nhầm người, lộ dữ liệu, quyền, chốt trùng hoặc thành công giả trong phạm vi release; có defect/retest.
4. Smoke môi trường mục tiêu hoàn tất. Recovery có evidence thư/link/đổi mật khẩu hoặc quyết định xử lý phạm vi minh bạch, không giấu lỗi.
5. UAT phù hợp vai trò, phản chứng được review; usage/release notes khớp bản bàn giao.
6. Dữ liệu QA/secrets được quản lý, người vận hành biết giới hạn/phục hồi.

Đây là gate đề xuất, chưa được nhóm ký; bằng chứng kỹ thuật không chứng minh nhu cầu hay phù hợp vận hành y tế.
## Đánh giá
[Review cuối PR #19](../implementation/reviews/PR19-FINAL-REVIEW.md) có bằng chứng mới cho mã 48fcb43: local và hosted read-only được ghi riêng. UAT NOT_RUN, 84 AC chưa ký, recovery email trọn luồng và production smoke vẫn chưa được xác nhận. Trạng thái merge nguồn theo GitHub; merge mã không thay release gate. **Chưa đủ cơ sở xác nhận release toàn bộ.**
Có thể chuẩn bị trình bày học phần bằng dữ liệu giả và nêu giới hạn; không đổi nhãn thành chấp nhận dùng thực tế.
## Mẫu quyết định
SHA/URL: …; evidence: …; AC/gap/defect: …; quyết định/lý do: …; người có quyền: …; follow-up: ….
Không tự điền tên/ngày ký thay nhóm.

## Đánh giá sau rà Draft patient
PR #61 chỉ thêm SIM; các task #21/#24/#29/#31 chưa hoàn thiện và người phụ trách đã nhận lại. Bản bổ sung UI/test không tự cung cấp research/UAT/sign-off/email thật hoặc quyết định release. Tiếp tục chưa đủ cơ sở xác nhận bàn giao toàn bộ.
Nguồn kiểm kỹ thuật và phiên bản sẽ ghi ở [báo cáo tích hợp Draft](../implementation/reviews/PATIENT-DRAFT-INTEGRATION.md); không dùng CI xanh hoặc số PR đã merge để thay các gate còn thiếu.
