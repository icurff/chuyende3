# 01 — Kế hoạch kiểm chứng nhu cầu

**Trạng thái: ĐỀ XUẤT, CHƯA THỰC HIỆN.** Mẫu, mốc và ngưỡng dưới đây chưa được kiểm chứng; nhóm cần thống nhất trước khi thu dữ liệu và không đổi ngưỡng sau khi thấy kết quả chỉ để đạt.

## Câu hỏi cần trả lời

| Giả định gốc | Câu hỏi nghiên cứu | Bằng chứng cần tìm | Điều không được suy ra |
|---|---|---|---|
| VAL-01 | Vấn đề lịch hẹn có đủ quan trọng trong những trải nghiệm gần đây? | Một sự việc cụ thể, cách làm, ảnh hưởng và cách xử lý/đánh đổi thực tế; cả trường hợp thuận lợi | Lời khen app không chứng minh nhu cầu hay đổi công cụ |
| USE-03 | Cách phối hợp dự kiến có tạo thêm việc cho lễ tân? | Bản tác vụ được người trực tiếp làm kể/đi lại; nguồn đọc/ghi, nhập lại, trách nhiệm và công cụ còn phải duy trì | Luồng demo ngắn hơn không chứng minh giảm tải trong ca làm thật |
| FEA-01 | Quy tắc của phòng khám thực tế có khớp với mô hình nhóm? | Cách xác nhận, đổi/hủy, sức chứa và xử lý ngoại lệ được người có vai trò phù hợp giải thích | Không suy ra chống trùng lịch đồng thời hay chính sách chung cho mọi cơ sở |

Đối tượng ban đầu đề xuất: người tự đặt/đặt hộ hoặc đến khám tại phòng khám tư; nhân viên từng trực tiếp tiếp nhận/điều phối tại cơ sở tương tự. Chưa có cơ sở mục tiêu được xác nhận. Nếu chỉ tìm được trải nghiệm bệnh viện, giữ riêng và nêu giới hạn, không gộp như cùng phân khúc.

## Ba thử nghiệm ít công sức

### EXP-01 — Phỏng vấn sự việc thật trước khi giới thiệu giải pháp

- Giả định: VAL-01; bổ trợ USE-03/FEA-01 ở phía nhân viên.
- Mục tiêu tuyển **đề xuất** cho đợt thăm dò đầu: 5 người từng đặt/đi khám và 3 người trực tiếp tiếp nhận/điều phối. Đây là số người định tìm, chưa phải số người đã có và không phải mẫu đại diện.
- Phương pháp: phỏng vấn riêng khoảng 25 phút theo kịch bản; hỏi lần gần nhất, công cụ hiện tại, hậu quả, cách khắc phục và điều đang hoạt động tốt. Chưa mở prototype trong phần này.
- Đơn vị ghi nhận: một người và một sự việc có bối cảnh. Hai người kể cùng một sự việc không tự trở thành hai bằng chứng độc lập. Nhân viên cùng một cơ sở có thể chia sẻ cùng chính sách; ghi cả số cơ sở, không chỉ số người.
- Giả thuyết XYZ **đề xuất để điều hành thử nghiệm**, không phải dự báo: “Ít nhất 60% người đặt/đi khám trong mẫu thăm dò hợp lệ kể được một sự việc liên quan lịch hẹn có ảnh hưởng cụ thể và việc họ thực sự làm để xử lý.” Nếu có đúng 5 phiên hợp lệ thì chỉ dấu tương ứng là ít nhất 3 trường hợp. Không gộp người đặt với nhân viên để tính tỷ lệ.
- Vì chưa có baseline, mốc 60% chỉ là quy ước thăm dò do agent đề xuất; không có căn cứ coi đó là ngưỡng xác nhận thị trường. Chưa đủ mẫu thì báo số thực tế và “chưa đủ cho mốc đề xuất”, không coi người chưa tham gia là người không có nhu cầu.
- “Có ảnh hưởng và cách xử lý” phải có bằng chứng về một việc như liên hệ lại, sắp xếp lại công việc, ghi/cập nhật thêm hoặc giữ cách hiện tại vì có lý do cụ thể. Không bắt buộc phải có tiền hay thời gian đo được; không gợi sẵn thiệt hại. Nếu không nhớ thì ghi chưa rõ.
- Quyết định: có tín hiệu thì xác định vấn đề hẹp để nghiên cứu tiếp; không đủ thì thu hẹp/đổi phát biểu hoặc tiếp tục hỏi. Không chọn tính năng chỉ vì đạt tỷ lệ này.

### EXP-02 — Đi lại quy trình hiện tại với người vận hành

- Giả định: USE-03, FEA-01.
- Phương pháp: xin một phiên bổ sung khoảng 15–20 phút **đề xuất**, dùng sơ đồ trống và dữ liệu giả để người vận hành giải thích cách họ xử lý một trường hợp đã xảy ra. Không truy cập hệ thống thật, không tạo lịch hay gọi cho bệnh nhân.
- Vẽ hiện trạng trước; sau đó mới đối chiếu một luồng prototype tương đương. Ghi từng bước `tác nhân → nguồn đọc → quyết định → nơi ghi → ai được báo`, và bước nào vẫn phải làm ngoài portal.
- Chỉ đo thời gian/số bước nếu thực sự quan sát, ghi điều kiện và thao tác tương đương; không so thời gian lời kể ước lượng với thời gian click đo bằng đồng hồ. Buổi giải thích trên giấy chỉ xác nhận mô hình được kể lại, không chứng minh hiệu suất ca làm.
- Tiêu chí định tính **đề xuất**: mọi thao tác phát sinh đã có người chịu trách nhiệm và lý do; nếu bắt buộc nhập hai nơi hoặc chính sách thực tế mâu thuẫn prototype thì USE-03/FEA-01 cần điều chỉnh, không báo “đạt”. Nếu chưa có nhân viên thật thì để nguyên chưa thực hiện.

### EXP-03 — Theo dõi hành động tham gia bước nghiên cứu tiếp theo

- Giả định: vấn đề đủ liên quan để người phù hợp dành thêm thời gian nghiên cứu; đây là giả thuyết bổ sung cho VAL-01, không thay thế giả định về sử dụng sản phẩm.
- Phương pháp: cuối buổi, hỏi họ có cho phép liên hệ lại về một phiên ngắn để rà cách nhóm hiểu câu chuyện không. Nếu đồng ý, nhóm tự thống nhất lịch; chỉ ghi “đã tham gia” khi phiên đó thực sự diễn ra. Không gửi tin từ agent, không thu tiền/đặt cọc, không lập danh sách chờ giả.
- Bằng chứng mạnh hơn lời khen: đã thực sự tham gia phiên tiếp theo hoặc đã cùng rà một quy trình sau khi tự nguyện đồng ý. “Đồng ý sẽ tham gia” và “đã tham gia” phải là hai trạng thái khác nhau.
- Tiêu chí định tính **đề xuất**: hành động này chỉ bổ trợ mức liên quan của chủ đề. Không tham gia có thể do lịch hoặc cách tuyển, không tự chứng minh không có nhu cầu. Có tham gia không chứng minh mua, chuyển công cụ hoặc duy trì sử dụng.

## Tách nghiên cứu nhu cầu với thử khả năng sử dụng

Sau EXP-01, nếu người tham gia đồng ý và còn thời gian, có thể có **phiên riêng** xem prototype với tên giả. Việc hiểu “Chờ xác nhận”, tìm giờ hoặc bấm đúng nút thuộc usability. Nó không được cộng vào số người có vấn đề thật trong EXP-01. Không chạy demo trước phỏng vấn rồi dùng cách họ nhắc lại giao diện như bằng chứng nhu cầu đã tồn tại.

## Quy tắc dừng và thay đổi kế hoạch

Dừng khi người tham gia muốn dừng hoặc câu chuyện bắt đầu cần tiết lộ dữ liệu khám/nhận diện không cần thiết. Nếu chỉ tuyển được một phía, báo giới hạn theo vai trò; không dùng người bệnh xác nhận quy trình lễ tân. Không đặt ngày hoàn tất cứng khi chưa có người nhận lời. Chỉ chuyển từ “chuẩn bị” sang “đã thực hiện” khi có phiên thật và bản ghi có nguồn.
