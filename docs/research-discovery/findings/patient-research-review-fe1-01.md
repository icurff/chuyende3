# FE1-01 — Rà soát nghiên cứu phía người bệnh

**Trạng thái:** rà soát tài liệu bàn giấy; chưa có phỏng vấn/quan sát người dùng thật trong bộ tài liệu được kiểm tra.  
**Phạm vi:** N01/N02/N07; A01/A02/A03; J01–J03/J09; proto-persona P01.  
**Nguyên tắc:** phân biệt nội dung nguồn công bố, căn cứ dự án/kỹ thuật, suy luận và giả thuyết. Không tạo câu trả lời, trích dẫn hoặc số liệu người tham gia.

## 1. Kết luận điều hành

1. Bộ tài liệu hiện tại đã ghi rõ các giới hạn quan trọng: CP-01, N01/N02/N07, A01/A02/A03 và P01 vẫn là giả thuyết/proto-persona; J01–J03/J09 là hành trình giải pháp dự kiến, không phải hành vi đã quan sát.
2. Desk research cung cấp ví dụ về cách một số nhà cung cấp công bố quy trình đặt lịch, đặt hộ, thay đổi/hủy và lưu thông tin. Đây là **nội dung do nhà cung cấp công bố**, không chứng minh nhu cầu, mức độ phổ biến hay trải nghiệm của người dùng Healthcare Portal.
3. Chưa có dữ liệu người tham gia đã được xác minh, nên không có cơ sở để viết feedback/phỏng vấn, định lượng mức độ đau, hoặc tuyên bố một tính năng đã được người bệnh xác nhận.
4. **Không đề xuất sửa Vision, P01 hoặc Journey trong PR này.** Giữ nguyên trạng thái giả thuyết và thu thập bằng chứng hành vi trước khi thay đổi. Các câu hỏi kiểm chứng được cụ thể hóa ở mục 4.

## 2. Quy ước loại nguồn và giới hạn

| Nhãn | Loại nguồn | Có thể hỗ trợ | Không thể tự chứng minh |
|---|---|---|---|
| R1 | Yêu cầu/định hướng dự án của người phụ trách | Phạm vi bài cuối kỳ, vai trò, hướng sản phẩm | Nhu cầu thực tế của người bệnh/cơ sở |
| R2 | Mã nguồn, migration, seed và test trong repository | Hành vi kỹ thuật đã được triển khai/kiểm thử trong phạm vi cụ thể | Quy trình thực tế, khả năng dùng dễ dàng, hiệu quả hosted nếu chưa thử |
| R3 / CB | Desk research; nội dung công bố của nhà cung cấp | Ví dụ về tính năng/chính sách được trang nguồn mô tả tại thời điểm ghi nhận | Nhu cầu tại cơ sở mục tiêu, chất lượng thực tế, thị phần hoặc hiệu quả độc lập |
| SL | Suy luận của nhóm từ R1/R2/R3 | Câu hỏi và hướng thiết kế cần kiểm tra | Sự thật đã được người dùng xác nhận |
| H | Giả thuyết | Điều cần nghiên cứu/kiểm chứng | Kết luận về hành vi hoặc nhu cầu |
| R4 | Word/tài liệu đầu vào hoặc AI nhập vai/mô phỏng | Ý tưởng đầu vào để hình thành giả thuyết | Phỏng vấn, quan sát hoặc lời nói của người thật |
| CX | Chưa xác định/chưa kiểm chứng | Ghi nhận khoảng trống và bước kiểm tra tiếp theo | Không được diễn giải thành “đã có” |

**Lưu ý:** nhãn tin tưởng trong `assumptions.md` là đánh giá định tính, không phải điểm khảo sát hay xác suất thống kê. Một test kỹ thuật đạt không xác thực giả định giá trị hoặc usability.

## 3. Đối chiếu ba tình huống người bệnh

### 3.1 Tự đặt lịch

- **Hành trình dự kiến:** J01 tìm bác sĩ/chuyên khoa/cơ sở → J03 chọn ngày/giờ và gửi yêu cầu ở trạng thái pending. J04–J06 cần lễ tân xử lý/chốt trước khi có lịch confirmed.
- **Nguồn/căn cứ:** [Journey](customer-journey-map.md) (H/SL về luồng dự kiến); [Problem Statement](problem-statement.md) (N01, H); [Assumptions](../assumptions.md) (A01/A03, tin tưởng thấp); [Interview Guide](../interview-guide.md) (câu hỏi hành vi); [Competitor Analysis](competitor-analysis.md) (R3/CB).
- **Điều đã có căn cứ:** tài liệu dự án mô tả luồng sản phẩm và các trạng thái dự kiến. Desk research ghi lại một số cách nhà cung cấp công bố việc chọn nơi/bác sĩ, gửi thông tin, xác nhận và thay đổi lịch.
- **Chưa được xác minh:** người bệnh mục tiêu có gặp khó khăn khi tự đặt hay không; thông tin nào họ cần trước khi chọn; họ có hiểu pending khác confirmed không; phải hỏi lại bao nhiêu lần; cách hiện tại có hệ quả gì.
- **Câu hỏi kiểm chứng:** “Lần gần nhất anh/chị tự sắp xếp một lịch khám diễn ra thế nào?”; “Sau khi gửi yêu cầu, anh/chị biết lịch đã được chốt bằng cách nào?”; “Có lần nào phải hỏi lại hoặc kế hoạch thay đổi không? Anh/chị đã làm gì tiếp theo?”
- **Không kết luận:** không khẳng định hành trình mới giảm chờ, giảm thao tác hoặc người bệnh hiểu đúng trạng thái.

### 3.2 Đặt lịch cho người thân

- **Hành trình dự kiến:** J02 chọn hồ sơ người khám và tách người liên hệ/người khám; tiếp tục J03 gửi yêu cầu. P01 mô tả cả tự đặt và đặt hộ như một JTBD giả thuyết.
- **Nguồn/căn cứ:** [Personas](user-personas.md) (P01, proto-persona); [Problem Statement](problem-statement.md) (N02, H); [Assumptions](../assumptions.md) (A02, tin tưởng thấp); [Journey](customer-journey-map.md) (J02, H); [Competitor Analysis](competitor-analysis.md) (R3/CB, ví dụ nội dung nhà cung cấp); [PRD](../../product-requirements/PRD.md) (FR-W08, yêu cầu sản phẩm).
- **Điều đã có căn cứ:** dự án dự kiến hỗ trợ hồ sơ gia đình và đặt hộ bằng định danh hồ sơ; desk research có ghi nhận một số nhà cung cấp công bố chức năng hồ sơ người thân.
- **Chưa được xác minh:** người tham gia có thường đặt hộ không; ai thao tác; họ xác định đúng người khám ra sao; có trùng tên/thiếu thông tin/khó tìm hồ sơ không; ai cần được phép xem thông tin sau khám.
- **Câu hỏi kiểm chứng:** “Lần gần nhất anh/chị đặt lịch cho người khác, ai thao tác và anh/chị xác định đúng người khám bằng cách nào?”; “Thông tin nào phải hỏi hoặc kiểm tra?”; “Sau khám, ai giữ và ai cần xem tài liệu?”
- **Không kết luận:** sự tồn tại của tính năng hồ sơ người thân ở sản phẩm khác không chứng minh nhu cầu hoặc cách dùng của nhóm mục tiêu; không suy ra gộp hồ sơ theo tên.

### 3.3 Tìm lại kết quả sau khám

- **Hành trình dự kiến:** J08 bác sĩ lưu phiếu/đơn/tệp; J09 người bệnh đọc kết quả, trao đổi và theo dõi thuốc theo quyền.
- **Nguồn/căn cứ:** [Journey](customer-journey-map.md) (J09, H); [Personas](user-personas.md) (P01, nhu cầu dự kiến N02/N07); [Problem Statement](problem-statement.md) (N02/N07, H); [Assumptions](../assumptions.md) (A02, tin tưởng thấp); [Vision](product-vision-v2.md) và [PRD](../../product-requirements/PRD.md) (định hướng/phạm vi dự án, R1); [Competitor Analysis](competitor-analysis.md) (R3/CB).
- **Điều đã có căn cứ:** tài liệu sản phẩm đặt mục tiêu có màn đọc phiếu, đơn thuốc và tệp kết quả; journey xác định đây là bước sau khám. Một số trang nhà cung cấp được ghi nhận có công bố chức năng hồ sơ.
- **Chưa được xác minh:** người bệnh hiện nhận kết quả bằng giấy, tệp hay kênh nào; có gặp khó khăn khi tìm lại không; ai cần truy cập; định dạng và thời điểm nào hữu ích; họ có muốn dùng chat hay không.
- **Câu hỏi kiểm chứng:** “Sau lần khám gần nhất, anh/chị nhận và lưu kết quả ở đâu?”; “Khi cần tìm lại, anh/chị đã tìm như thế nào?”; “Có ai khác cần xem không và anh/chị quyết định chia sẻ ra sao?”
- **Không kết luận:** chưa có bằng chứng người bệnh cần một “tủ hồ sơ” tập trung hoặc chat; không suy diễn nhu cầu điều trị, tuân thủ thuốc hay hiệu quả lâm sàng.

## 4. Đề xuất nghiên cứu tiếp theo

Ưu tiên giữ theo [Prioritized Assumptions](../prioritized-assumptions.md): A01 (giá trị hành trình) và A04 (bàn giao vận hành) là nghiên cứu nhu cầu/quy trình; A08 là kiểm chứng kỹ thuật song song, không thay thế phỏng vấn.

| Chủ đề | Người phù hợp | Bằng chứng cần ghi | Phản chứng cần giữ |
|---|---|---|---|
| Tự đặt / theo dõi trạng thái (A01/A03) | Người từng tự đặt hoặc đi khám | Sự việc gần nhất, kênh, ai thao tác, cách biết lịch đã chốt, bước hỏi lại và hệ quả | Không gặp khó khăn; quy trình hiện tại đã rõ |
| Đặt hộ / hồ sơ gia đình (A02) | Người từng đặt hộ hoặc người được đặt hộ | Ai thao tác, cách nhận diện người khám, thông tin phải kiểm tra, cách tìm lại hồ sơ | Không đặt hộ; dùng cách khác hiệu quả; không cần lưu hồ sơ |
| Kết quả sau khám (A02/A09) | Người từng nhận kết quả | Kênh nhận, cách lưu/tìm lại, người được phép xem, điểm bất tiện đã xảy ra | Không cần tìm lại; giấy/tệp hiện tại đáp ứng |
| Bàn giao (A04) | Lễ tân và bác sĩ, phỏng vấn riêng theo vai trò | Một trường hợp cụ thể, nguồn đọc/ghi, người quyết định, ngoại lệ, bước nhập lại | Vai trò khác nhau; không thể suy quy trình toàn cơ sở từ một người |

Thực hiện theo [Interview Guide](../interview-guide.md): xin đồng ý trước; hỏi hành vi đã xảy ra trước khi giới thiệu giải pháp; không yêu cầu bệnh án, tên bệnh nhân hoặc dữ liệu sức khỏe riêng tư; không ghi âm nếu chưa có đồng ý riêng. Mã INT-* trong guide là mã trống mẫu, không phải người tham gia đã tuyển.

Sau mỗi phiên thật, chỉ cập nhật khi có ghi chép được phép sử dụng: mã người/role, bối cảnh, lời kể hoặc quan sát, giả định liên quan, phản chứng, suy luận tách riêng và giới hạn. Không đưa bản ghi thô hoặc dữ liệu nhận diện lên GitHub.

## 5. Khuyến nghị đối với Vision, P01 và Journey

| Tài liệu | Khuyến nghị FE1-01 | Lý do |
|---|---|---|
| [Product Vision](product-vision-v2.md) | Giữ nguyên; tiếp tục gắn nhãn giá trị dự kiến | Vision đã nói rõ giá trị là định hướng cần kiểm chứng và không tuyên bố giảm chờ/chi phí hay cải thiện kết quả |
| [P01](user-personas.md#p01) | Giữ nguyên proto-persona; không thêm tuổi, tên, trích dẫn hoặc tần suất | Persona hiện đã ghi rõ là giả thuyết và có mục “điểm cần kiểm chứng” |
| [Customer Journey](customer-journey-map.md) | Giữ nguyên như hành trình giải pháp dự kiến; chưa đổi thành “hiện trạng” | Journey hiện đã nêu rõ quy trình thực tế cần phỏng vấn/quan sát và các điểm cần kiểm chứng |

**Điều kiện để đề xuất sửa:** có bằng chứng từ người tham gia phù hợp với đúng vai trò; mô tả sự việc đã xảy ra; phân biệt lời kể/quan sát với suy luận; ghi cả phản chứng và giới hạn. Nếu dữ liệu mới mâu thuẫn, cập nhật giả thuyết và giải thích lý do thay vì làm cho bằng chứng khớp với thiết kế sẵn có.

## 6. Trạng thái và giới hạn bàn giao

- [x] Đọc task FE1-01, findings, assumptions, interview guide và PRD liên quan.
- [x] Phân biệt nguồn công bố, căn cứ dự án/kỹ thuật, suy luận và giả thuyết.
- [x] Đối chiếu tự đặt, đặt hộ và tìm kết quả.
- [x] Ghi câu hỏi kiểm chứng và phản chứng; không bịa dữ liệu người tham gia.
- [x] Đề xuất giữ Vision/P01/Journey cho đến khi có bằng chứng phù hợp.
- [ ] Phỏng vấn/quan sát người thật: chưa thực hiện, chưa có người tham gia được xác minh.
- [ ] UAT hoặc kiểm chứng hành vi trên môi trường thật: chưa thực hiện trong task này.

**Kết luận nghiệm thu FE1-01:** hoàn tất phần rà soát desk research và truy vết giả thuyết trong tài liệu. Phần nghiên cứu người thật vẫn mở; không được báo là đã phỏng vấn hoặc xác thực nhu cầu.
