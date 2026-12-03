# 06 — Phân công nhóm 9 người và điều kiện đưa vào PRD

**ĐỀ XUẤT để nhóm điền tên và xác nhận; chưa giao việc cho người cụ thể, chưa đặt lịch phỏng vấn.** Người phụ trách đã xác nhận chưa tiếp cận được người tham gia. Ưu tiên đầu tiên là tuyển được người phù hợp, không phải sản xuất thêm kết quả mô phỏng.

## Phân công có thể dùng ngay

| Thành viên | Trách nhiệm đề xuất | Việc cụ thể | Đầu ra thực tế cần có |
|---|---|---|---|
| TV01 — người phụ trách nhóm | Điều phối và quyết định | Chọn bối cảnh, duyệt lời mời, thống nhất tiêu chí trước thu thập, theo dõi tuyển, giữ bảng mã–danh tính riêng | Kế hoạch đã nhóm xác nhận; quyết định có nguồn, không tự nâng mức tin tưởng |
| TV02 | Tuyển người đặt/đi khám | Tự liên hệ qua kênh nhóm có quyền dùng; sàng lọc cả trải nghiệm tốt/chưa tốt; chỉ ghi trạng thái đã xảy ra | Tracker không chứa danh tính; lịch có người thật đồng ý |
| TV03 | Phỏng vấn người đặt | Chạy ND01–ND07, hỏi hành vi quá khứ, không trình diễn app trước | Bản ghi theo mã phiên, phân biệt trích dẫn và diễn giải |
| TV04 | Ghi chép phía người đặt | Ghi vị trí nguồn, bối cảnh, sự việc, ảnh hưởng và phản chứng; rà lại với TV03 | Phiên ghi chép đủ nguồn, không điền phần chưa biết |
| TV05 | Tuyển lễ tân/người điều phối | Xin đầu mối và tự gửi lời mời; xác minh vai trò trực tiếp; không thay người vận hành bằng người chỉ đóng vai | Tracker, tiêu chí phù hợp và lịch được đồng ý |
| TV06 | Phỏng vấn phía phòng khám | Chạy PK01–PK07; nhờ người vận hành chỉ chỗ mô hình không đúng | Bản ghi nghiệp vụ và điều chưa thống nhất |
| TV07 | Ghi chép và dựng quy trình | Ghi bước/nguồn đọc/ghi, công cụ còn duy trì, quyền xử lý; đối chiếu EXP-02 nếu có người đồng ý | Sơ đồ hiện trạng được gắn nguồn; phần đề xuất để riêng |
| TV08 | Phân tích bằng chứng | Tổng hợp sau từng phiên, nối VAL-01/USE-03/FEA-01; giữ từng nhóm và cơ sở riêng | Evidence register, ma trận hỗ trợ/phản bác và giới hạn |
| TV09 | Rà độc lập trong nhóm | So nhận định với nguồn, kiểm tra câu hỏi dẫn dắt/đếm trùng, tìm phản chứng; bảo đảm dữ liệu công khai đã loại nhận diện | Ghi chú review và danh sách điểm cần sửa trước cập nhật PRD |

Không cần người tham gia gặp cả nhóm. Người tuyển không được báo “đã đồng ý” khi mới gửi lời mời. Khi chưa có phiên, TV03/04/06/07 có thể tập cách hỏi bằng tình huống tự đóng vai, nhưng ghi rõ DIỄN TẬP và để ngoài sổ bằng chứng thực địa.

## Các mốc phụ thuộc việc tiếp cận

1. **Trước tuyển:** TV01 chọn bối cảnh, nhóm thống nhất lời mời/tiêu chí; xác định cách giữ bản ghi và quyền truy cập. Chưa có ngân sách/quà thì không hứa hỗ trợ.
2. **Khi có phản hồi:** TV02/05 sàng lọc, chỉ xếp lịch sau khi họ đồng ý. Dùng mục tiêu mẫu đề xuất trong kế hoạch để định hướng, không tạo danh sách người giả cho đủ số.
3. **Sau mỗi phiên thật:** cặp người hỏi/ghi hoàn thiện bản ghi; TV08 trích bằng chứng, TV09 rà nguồn. Ghi kết quả thực tế, kể cả không thấy vấn đề.
4. **Khi có thể rà quy trình:** chạy EXP-02/03 với người thật tự nguyện; chưa có nhân viên thì ghi rõ còn thiếu USE-03/FEA-01.
5. **Trước cập nhật PRD:** nhóm quyết định điều được hỗ trợ, điều cần sửa và điều vẫn là giả định. Không hoàn tất bước này chỉ vì đã đủ số trang tài liệu.

Nếu đến mốc nhóm tự thống nhất vẫn chưa tuyển được ai: lưu các lần tiếp cận và giới hạn thật; báo chưa thực hiện nghiên cứu, xin thầy đánh giá phần chuẩn bị và PRD giả thuyết. Có thể đổi kênh/tiêu chí với lý do rõ, không thay người thật bằng AI rồi gọi là đã xác thực.

## Điều kiện sử dụng kết quả cho PRD

| Mức dữ liệu thật | Cách viết PRD được phép | Phần phải giữ mở |
|---|---|---|
| Chưa có người tham gia — hiện tại | Viết **PRD nháp cho demo**, ghi rõ dựa trên giả định/quyết định nhóm và prototype | Không đặt nhãn “validated”, không khẳng định giảm chờ/giảm việc, không báo research đã hoàn thành |
| Có trải nghiệm người đặt nhưng chưa có người vận hành | Dẫn nguồn cho vấn đề của những người đã hỏi và phạm vi bối cảnh | USE-03 và chính sách FEA-01 chưa được xác nhận; người đặt không xác nhận thay nghiệp vụ lễ tân |
| Có câu chuyện phù hợp ở hai phía, quy trình được người trực tiếp làm rà, phản chứng đã được xử lý | Soạn PRD được hỗ trợ bước đầu bởi bằng chứng; liên kết từng yêu cầu quan trọng với mã nguồn hoặc nhãn quyết định nhóm | Mẫu nhỏ/thuận tiện không xác nhận thị trường; hiệu quả và vận hành thật vẫn chưa được chứng minh |
| Chỉ người thật thử prototype và nói dễ dùng/thích giao diện | Viết phát hiện usability cụ thể, có tác vụ và quan sát | Không dùng thay bằng chứng nhu cầu hoặc sẵn sàng chuyển/mua sản phẩm |

Các mức trên là tiêu chí điều hành **đề xuất**, không phải chứng nhận nghiên cứu đủ mẫu. Trường hợp khó khăn/đánh đổi chỉ xuất hiện ở một bối cảnh thì thu hẹp phát biểu thay vì khái quát. Chưa chốt MVP, backlog hay tính năng dựa trên kế hoạch này.

## Mẫu nối bằng chứng tới yêu cầu — chỉ điền khi có dữ liệu

| Yêu cầu PRD dự kiến | Vấn đề người dùng | Mã bằng chứng thật | Vai trò/bối cảnh | Phản chứng/giới hạn | Cách xử lý | Trạng thái: giả thuyết / có hỗ trợ một phần / quyết định nhóm |
|---|---|---|---|---|---|---|

Không có hàng yêu cầu được coi là đã chứng minh. Các quy tắc như “gửi xong phải chờ nhân viên xác nhận” hiện là mô hình demo của nhóm; cần chỉ rõ đâu là quy tắc phòng khám đã rà và đâu là quyết định thiết kế.

## Bước sau khi nhóm có ghi chép thật

Gửi nội dung đã loại tên, số điện thoại và thông tin khám cho agent, kèm mã vai trò/phiên, câu hỏi và sự đồng ý sử dụng. Dùng `summarize-interview` để tổng hợp có nguồn; yêu cầu giữ phản chứng và chỗ chưa biết. Agent có thể hỗ trợ phân tích và chỉnh tài liệu, nhưng không tự bổ sung lời nói hoặc quan sát còn thiếu.