# Giả định sản phẩm Healthcare Portal

## Căn cứ và cách đọc

- R1: yêu cầu của người phụ trách — project web cuối kỳ, bốn vai trò, hướng MediCare Plus, Supabase và ba người phát triển.
- R2: mã nguồn/migration/test trong repository — căn cứ kỹ thuật trong phạm vi đã kiểm tra.
- R3: [desk research và sổ nguồn](findings/competitor-analysis.md#phu-luc-nguon) — nội dung công bố có giới hạn.
- R4: Word, tài liệu ban đầu và AI nhập vai — ý tưởng/mô phỏng; không phải quan sát người dùng.
- **Suy luận mới:** cách nhóm liên hệ nguồn với phạm vi sản phẩm; cần kiểm chứng.

Tin tưởng thấp khi chưa có bằng chứng trực tiếp; trung bình khi đã có một phần bằng chứng nhưng thiếu bối cảnh; cao chỉ cho sự kiện/phạm vi được xác nhận, không suy sang hiệu quả sử dụng. Không có số điểm khảo sát hoặc xác suất thống kê.

## Danh mục theo tám nhóm rủi ro

| Mã / nhóm | Giả định | Căn cứ | Tin tưởng và lý do | Nếu sai | Kiểm chứng đề xuất |
|---|---|---|---|---|---|
| A01 — Value | Hành trình liền mạch giải quyết khó khăn có ý nghĩa cho người bệnh/cơ sở | Suy luận mới từ R1/R3; R4 chưa xác minh | Thấp: chưa phỏng vấn | Có sản phẩm nhưng không giải quyết ưu tiên thực tế | Hỏi tình huống gần nhất và cách hiện tại đã xử lý |
| A02 — Value | Hồ sơ gia đình/kết quả/chat đem lại giá trị ngoài việc đặt lịch | Suy luận mới từ phạm vi R1 | Thấp: có phạm vi, chưa có nhu cầu trực tiếp | Các màn phụ ít được dùng | Hỏi lần đặt hộ/tìm tài liệu/trao đổi sau khám |
| A03 — Usability | Người bệnh hiểu pending/accepted/confirmed và tự hoàn thành tác vụ | R2 có luồng; hiệu quả sử dụng là suy luận mới | Thấp: test kỹ thuật không thay test với người | Hiểu sai lịch hoặc bỏ tác vụ | Thử tác vụ và yêu cầu giải thích trạng thái |
| A04 — Usability | Quy trình từ lễ tân tới bác sĩ không làm tăng nhập lại/đối chiếu | Suy luận mới từ R1/R3 | Thấp: chưa quan sát công việc | Tăng việc hoặc bỏ sót bàn giao | Walkthrough một trường hợp thực theo từng vai trò |
| A05 — Viability | Phạm vi hiện tại phù hợp tiêu chí bài và năng lực hoàn thành | R1; suy luận mới về tính phù hợp | Trung bình: đã chọn hướng, thiếu rubric/lịch thật | Quá tải hoặc thiếu đầu ra chấm | Đối chiếu tiêu chí thầy và chia lát cắt nghiệm thu |
| A06 — Viability | Hạ tầng và hỗ trợ nằm trong nguồn lực nhóm | Suy luận mới; chưa có project/gói sử dụng thật | Thấp: chưa có mức sử dụng/chi phí | Không duy trì được môi trường | Chọn cấu hình, ghi giới hạn và chi phí phát sinh thực |
| A07 — Feasibility | ID, trạng thái và transaction đủ mô hình hóa luồng đã chọn | R2 có schema và test local | Trung bình: chưa đối chiếu quy trình thật/hosted | Sai liên kết, cần sửa domain | Chạy dữ liệu biên; đối chiếu ngoại lệ với cơ sở |
| A08 — Feasibility | Auth/RLS/RPC/Realtime/Storage hoạt động cùng nhau trên project thật | R2 có code/test local; chưa có hosted project | Trung bình cho nền kỹ thuật, chưa có bằng chứng cloud | Không dùng chung hoặc lộ/ghi đè dữ liệu | Hai tài khoản/hai trình duyệt; thử quyền, xung đột, tệp và reconnect |
| A09 — Ethics | Có thể nghiên cứu mà không thu dữ liệu bệnh án/nhận diện không cần thiết | Kế hoạch; suy luận mới về khả năng tuyển | Trung bình về phương pháp, chưa có phiên thật | Thu thừa dữ liệu nhạy cảm | Đồng ý tham gia, mã người tham gia, dừng khi có nội dung nhạy cảm |
| A10 — Ethics | Người dùng nhận biết giới hạn của thông tin hỗ trợ và dữ liệu mẫu | R2 có nhãn; mức hiểu là suy luận mới | Thấp: chưa thử với người | Hiểu hướng dẫn/mẫu như chỉ định điều trị | Hỏi họ giải thích nội dung; không thử tư vấn/chẩn đoán AI |
| A11 — Go-to-Market | Nhóm tiếp cận được đúng vai trò để nghiên cứu | Chưa có người nhận lời được xác minh | Thấp | Không đủ bằng chứng nhu cầu | Ghi kênh tuyển, điều kiện và phản hồi thực |
| A12 — Go-to-Market | Người tham gia có thể truy cập môi trường thử | Suy luận mới; đang có bản local | Thấp: chưa có URL dùng chung | Không tổ chức được phiên phù hợp | Kiểm tra thiết bị/mạng và môi trường trước phiên |
| A13 — Strategy & Objectives | Nhóm đánh giá sản phẩm bằng tác vụ và bằng chứng phù hợp học phần | R1; phương pháp đo đề xuất | Trung bình về định hướng, thiếu rubric chi tiết | Chỉ báo số trang/test mà không chứng minh mục tiêu | Đối chiếu rubric, journey, story, task và test |
| A14 — Strategy & Objectives | Nhóm giữ được ranh giới cho AI/thanh toán/camera/tích hợp ngoài | R1/R2; suy luận mới về kiểm soát phạm vi | Trung bình: có ranh giới trong PRD | Mở rộng ngoài khả năng | Ghi thay đổi, phụ thuộc và tiêu chí trước khi bổ sung |
| A15 — Team | Ba người phối hợp được trên file dùng chung | Kế hoạch; chưa có bàn giao người thật | Thấp về thực thi | Merge conflict, sửa chồng hoặc thiếu owner | Chọn nhánh/PR, owner, điểm bàn giao và review |
| A16 — Team | QA/sửa lỗi có thể truy vết từ yêu cầu tới code và bằng chứng | Có mã/test; quy trình là suy luận mới | Trung bình: còn cần nhận việc thực | Báo cáo đóng góp hoặc Done thiếu căn cứ | Gắn task/story/PR/test; ghi actual và retest |

Giữ giả định cho tới khi có bằng chứng tương ứng; việc có test qua không chuyển A01/A04 thành nhu cầu đã xác thực. [Ưu tiên](prioritized-assumptions.md).
