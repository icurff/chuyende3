# Đầu vào còn cần cho #20–#31
Người phụ trách đã chọn https://chuyende3.vercel.app và project dqtmyvhmziiqctrqgtmg cho kiểm thử kỹ thuật. #23/#27 đóng theo [phạm vi thu hẹp và Thiếu sót](../release/DELIVERY-SCOPE.md), có 41 API hosted + 4 public UI và cleanup. Email/recovery/UAT/AC chưa được xác nhận; không dùng trạng thái Done của hai task này để đóng các task nghiên cứu/nghiệm thu khác.

| Đầu vào thật | Ai cung cấp | Dùng cho task | Nơi ghi |
|---|---|---|---|
| Review OP-01/02/03, mục tiêu và phạm vi cần học | Nhóm/người có trách nhiệm quyết định | #20/#28 | DECISIONS.md, Opportunity Backlog; ghi lý do và phản chứng |
| Người phù hợp đồng ý trao đổi/thử tác vụ | Người tham gia và người điều phối | #22/#24 | Fieldwork/SESSION-TEMPLATE; ghi bằng mã ẩn danh, không nộp bệnh án |
| PO/SM, Goal, lịch/capacity và đóng góp tự khai | Từng thành viên; nhóm chọn vai trò | #21/#29/#31 | CHARTER-CONFIRMATION, CONTRIBUTION-CONFIRMATION; không ký thay |
| Email riêng/Auth URL config nếu muốn làm recovery tiếp | Người có quyền Auth/hộp thư | #25 hoặc follow-up; ngoài phạm vi đóng #23/#27 | test case REC và nguồn cấu hình, không gửi mật khẩu/token |
| Review AC, buổi tổng duyệt và Review/Retro có thật | Người review và người tham gia | #26/#30/#31 | AC-SIGNOFF, REHEARSAL-PREP, MEETING-LOG; dùng nguồn theo EVIDENCE-RECORDS |

## Trong lúc chờ
Đối chiếu sổ AC/AC-READINESS, kiểm cấu trúc hồ sơ và test fixtures, kiểm build identity, chuẩn bị dữ liệu theo scenario, rà input/output skill và các giới hạn demo. Những việc này có thể thực hiện bởi agent theo yêu cầu chủ tài khoản; không chuyển chúng thành hành vi hoặc phát biểu của người tham gia.

## Khi đầu vào đến
Chạy từng phiên theo kịch bản, giữ lần đầu và retest, liên kết nguồn, cập nhật task tương ứng và nhờ review. Không dùng tổng số file/test để đóng tất cả 12 task.
