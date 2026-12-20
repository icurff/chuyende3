# Ưu tiên giả định cần kiểm chứng

Dùng Impact × Risk theo định tính. **Impact** là ảnh hưởng nếu sai tới giá trị/luồng/quyền; **Risk** xét mức thiếu bằng chứng và điều kiện chưa thử. Cao/trung bình/thấp là nhãn thảo luận, không phải điểm khảo sát hoặc xác suất. Không tính tích số khi chưa có thang đo định lượng phù hợp.

## Ba ưu tiên

| Ưu tiên | Giả định | Impact / Risk | Lý do |
|---|---|---|---|
| 1 | A01 — Giá trị của hành trình liền mạch | Cao / Cao | Nếu không phải vấn đề đáng giải quyết, số màn không chứng minh giá trị; chưa có nghiên cứu người thật |
| 2 | A04 — Bàn giao không tăng việc | Cao / Cao | Lễ tân và bác sĩ quyết định tính khả dụng của luồng; chưa quan sát quy trình |
| 3 | A08 — Cloud dùng chung theo quyền | Impact cao; rủi ro kỹ thuật đã giảm trong phạm vi thử | Hosted đã có bằng chứng Auth/RPC/RLS/Storage/Realtime; xem CURRENT-STATE. Không còn mô tả là chưa có project; tải/thiết bị khác và release vẫn cần kiểm chứng |

A01/A04 là nghiên cứu nhu cầu/quy trình. A08 là kiểm chứng kỹ thuật, cần làm sớm song song; thứ tự bảng không yêu cầu chờ phỏng vấn mới tạo môi trường.

## Cách kiểm chứng và quyết định

| Mã | Phương pháp đề xuất | Bằng chứng cần thu | Tiêu chí quyết định đề xuất, chưa phải kết quả |
|---|---|---|---|
| A01 | Phỏng vấn người từng đặt/đi khám và người xử lý lịch về việc đã xảy ra | Mã người, bối cảnh, sự việc, công cụ, khó khăn/phản chứng và cách khắc phục | Có vấn đề cụ thể với hệ quả và cách hiện tại chưa đáp ứng: tiếp tục nghiên cứu; chỉ có ý kiến chung/lời khen: chưa đủ; không gặp vấn đề: điều chỉnh giả thuyết |
| A04 | Walkthrough một lượt thực và bàn giao lễ tân → bác sĩ; thử tác vụ sau phỏng vấn | Các nguồn đọc/ghi, người thực hiện, dữ liệu chuyển giao, bước nhập lại, lý do và ngoại lệ | Luồng phù hợp quyền và không thêm bước bắt buộc không được tính: tiếp tục; có khác biệt: sửa journey/rules; thiếu một vai trò: chưa kết luận cho cả cơ sở |
| A08 | Dựng Supabase và thử hai tài khoản/hai trình duyệt với dữ liệu giả | Migration/schema, tài khoản/role, thao tác, actual, lỗi, thay đổi nhận ở máy khác, ảnh/log đã loại bí mật | Đọc/ghi đúng quyền, không chốt trùng, không ghi đè revision cũ và nhận thay đổi ở bên được phép: đạt kịch bản đã thử; lỗi bất kỳ: sửa/retest; chưa có project: chưa kiểm chứng cloud |

Không tự tạo số người, mức chi phí, tỷ lệ đạt hoặc thời gian phản hồi. Nếu nhóm muốn đặt ngưỡng định lượng, cần ghi là **ngưỡng đề xuất**, cách đo và căn cứ trước khi chạy. Không suy ra nên triển khai một tính năng chỉ từ nhãn ưu tiên.

[Assumptions](assumptions.md) · [Interview Guide](interview-guide.md) · [Cloud checklist](../../supabase/README.md).
