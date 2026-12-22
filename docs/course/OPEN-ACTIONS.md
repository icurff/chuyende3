# Các bước nhóm còn phải thực hiện

## Bàn giao cuối kỳ hiện hành
[FINAL-SUBMISSION](../showcase/FINAL-SUBMISSION.md) và [snapshot Project](../showcase/PROJECT-FINAL-SNAPSHOT.json) là điểm đọc hiện tại: 71/71 mục Done, 0 PR mở tại thời điểm snapshot sau merge #73 (mã nền dd892c7). Snapshot là ảnh chụp thời điểm kiểm, không phải bộ đếm realtime. Các bước/chờ phía dưới giữ phạm vi và lịch sử nguồn, không phải task đang Blocked trên Project. Đợt hồ sơ không chạy thêm test app.


Đây là danh sách hoạt động/xác nhận thực tế còn thiếu, không mở lại các task đã Done trên Project. [Checklist trước khi nộp](../showcase/SUBMISSION-READINESS.md) gom các bước bàn giao có thể thực hiện ngay.

| Mã | Hành động | Đầu ra phải thu | Người nhận đề xuất / điều kiện đóng |
|---|---|---|---|
| G01 | Nhóm review ba vấn đề ứng viên và mục tiêu outcome | Ý kiến/decision có người xác nhận | PO được nhóm chọn; không gán ngược lịch sử |
| G02 | Tiếp cận người phù hợp, xin đồng ý và phỏng vấn | Bản ghi đã loại nhận diện, sự việc cụ thể và phản chứng | Người phụ trách research; cập nhật sổ evidence |
| G03 | Chốt PO/SM và người nhận việc của cả nhóm 9 người | Team Charter được xác nhận | Cả nhóm; ba developer và QA hiện có vẫn giữ phạm vi |
| G04 | Tổ chức planning/review/retro cho phần việc còn lại | Ngày thực tế, người tham gia và quyết định | SM được nhóm chọn; không tạo biên bản quá khứ |
| G05 | Chạy UAT với người đại diện bối cảnh sử dụng | Kết quả tác vụ, lỗi, feedback và quyết định | QA điều phối; người nghiệm thu có thật |
| G06 | Kiểm tra email bằng hộp thư được phép | Nhận thư, link đúng domain, đổi mật khẩu tài khoản thử | QA + TV3; không thay mật khẩu tài khoản có sẵn |
| G07 | Xác nhận bản bàn giao dựa trên main dd892c7 và hồ sơ đồng bộ | URL đã chọn; bổ sung xác nhận commit bàn giao và quyết định phát hành nếu nhóm cần tag | Người quản lý repo; đối chiếu SHA/URL; PR #19 đã merge, không thay quyết định release |
| G08 | Chạy smoke test trên đúng URL bàn giao | Phiếu có môi trường/commit/người chạy/actual | QA + TV3; không lấy test localhost thay URL deploy |
| G09 | Điền ma trận AC và đóng defect theo phạm vi | 84 dòng được review với bằng chứng phù hợp | QA + owner story; không ký thay |
| G10 | Điền nhận xét retro và đóng góp thật của thành viên | Dẫn chứng PR/tài liệu/phiên làm việc đã có | Mỗi người tự xác nhận; agent không tính công cho người khác |
| G11 | Tổng duyệt slide và kịch bản demo | Một lượt rehearsal, lỗi gặp và phương án dự phòng | Nhóm; dùng dữ liệu QA, không bệnh án thật |
| G12 | Hoàn thiện đánh giá giá trị từ dữ liệu thu được | Outcome có nguồn hoặc kết luận chưa đủ bằng chứng | PO + research; không suy từ test pass thành nhu cầu |

[Research](../research-discovery/validation/fieldwork-pack.md) · [UAT](../uat/README.md) · [Release gate](../release/RELEASE-GATE.md).

Người điều phối thực hiện từng việc xem [phân công Backlog](../agile/ASSIGNMENTS.md). Vai trò quyết định ở bảng trên vẫn cần đúng người có trách nhiệm; gán assignee không tự bổ nhiệm PO/SM hoặc ký nghiệm thu.
