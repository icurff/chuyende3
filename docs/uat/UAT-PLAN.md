# Kế hoạch UAT — đề xuất để nhóm duyệt
## Mục tiêu
Đánh giá hiểu trạng thái, đúng người khi đặt hộ và bàn giao lịch → tiếp đón → khám → kết quả; gắn A01/A04 và các US-W01–28 liên quan. Không dùng lời khen giao diện để xác nhận nhu cầu.
## Người và môi trường
Mời người từng đặt/đi khám, người trực tiếp nhận lịch, bác sĩ và quản trị phù hợp nhiệm vụ. Chưa có người nhận lời; chưa chốt số người, lịch hoặc cơ sở. Thiếu vai trò thì ghi phạm vi chưa kiểm chứng. Bạn học nhập vai không được đổi nhãn thành UAT người dùng mục tiêu.
Ghi SHA, URL, migration ledger, thời điểm, trình duyệt và dữ liệu trước phiên. Dùng tài khoản QA tách vai trò và dữ liệu giả; không ghi secrets hoặc thông tin bệnh thật.
## Thực hiện
1. Xin đồng ý; giải thích đang thử sản phẩm, không đánh giá năng lực người tham gia. Ghi âm phải xin phép riêng.
2. Cho bối cảnh và mục tiêu trong SCENARIOS.csv, không chỉ từng nút; quan sát lần thử đầu. Ghi trợ giúp nếu có.
3. Mỗi phiên 20–30 phút là **đề xuất**; chọn kịch bản phù hợp vai trò, không ép chạy cả 12 trong một phiên.
4. Ghi actual, hiểu nhầm, trở ngại, lỗi và evidence được phép. Tách lỗi phần mềm với khác biệt quy trình.
5. Hỏi bước nào thêm việc, điều chưa khớp và điều nên giữ. Không hứa sửa trước review.
## Quyết định đề xuất
PASS khi đạt mục tiêu đúng dữ liệu/quyền và không có trợ giúp làm thay; FAIL khi không đạt; BLOCKED khi thiếu điều kiện; NOT_RUN khi chưa thử. Ghi mức trợ giúp riêng. Sau hướng dẫn phải có retest, không sửa actual lần đầu.
Lộ dữ liệu, nhầm người, chốt trùng hoặc thành công giả: dừng thao tác liên quan, ghi defect và retest. Đây là **gate đề xuất**, chưa phải kết quả thống kê. Không đặt tỷ lệ đạt giả.
## Sau phiên
Liên kết session → scenario → AC → actual → defect → retest. Người có trách nhiệm review và ký trên đúng bản. Mã người P-UAT-xxx, bản ghi thô ngoài Git; thời hạn lưu/xóa và rút đồng ý theo thỏa thuận. Chưa tự điền số người hay kết quả.
