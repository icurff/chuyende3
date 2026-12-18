# Business Goal và Expected Outcome

Phân biệt mục tiêu sản phẩm với mục tiêu nộp bài. Các outcome dưới đây là **đề xuất cần nhóm xác nhận và đo**, chưa phải hiệu quả đã đạt.

| Mã | Business goal dự kiến | Outcome mong muốn | Chỉ số / cách đo đề xuất | Hiện trạng |
|---|---|---|---|---|
| BG-01 | Người đặt và lễ tân phối hợp lịch rõ ràng | Người đặt hiểu đúng trạng thái và giờ đã chốt | Sau tác vụ, yêu cầu giải thích trạng thái/giờ và bước tiếp theo; ghi hiểu đúng/sai/chưa chắc | Chưa đo với người dùng thật |
| BG-02 | Bàn giao lịch → tiếp đón → khám rõ trách nhiệm | Nhân viên hoàn thành công việc mà không phải nhập lại ngoài dự kiến | Quan sát walkthrough hiện tại và tác vụ trên portal; ghi từng bước nhập lại, nguyên nhân, trợ giúp | Chưa có quan sát cơ sở |
| BG-03 | Theo dõi hồ sơ đúng người theo quyền | Người đặt tìm đúng người thân và đúng tài liệu | Tác vụ phân biệt hai hồ sơ; ghi nhầm chọn/không tìm được và cách phục hồi | Đã có kiểm tra kỹ thuật, chưa có UAT |
| BG-04 | Bản phần mềm dùng chung đáng tin cậy trong phạm vi thử | Giao dịch hợp lệ lưu nhất quán; thao tác trái quyền bị chặn | Ca kỹ thuật có positive control, trạng thái trước/sau, revision, quyền và log | Có bằng chứng tại commit 7b6c949; không đại diện outcome kinh doanh |

## Quy tắc đo

- Ghi baseline quy trình hiện tại trước khi so sánh với portal; cùng loại tác vụ và điều kiện có thể đối chiếu.
- Không đặt số phần trăm giảm chờ/giảm công sức như một thành tích khi chưa có phép đo.
- Nếu nhóm muốn dùng ngưỡng đạt, ghi rõ ngưỡng đề xuất, căn cứ và cách đo trước phiên; không chọn ngưỡng sau khi xem kết quả.
- Tách tỷ lệ test kỹ thuật, tỷ lệ tác vụ UAT và mức hiểu/giá trị người dùng. Không cộng các mẫu số này.

## Mục tiêu học phần

Bàn giao sản phẩm, bộ SDLC, Skills Kit và khả năng giải thích quyết định/Agile. Hoàn thành tài liệu và build là output học phần; không chứng minh BG-01..03 đã đạt.

[Đánh giá giá trị](../../showcase/PRODUCT-VALUE-ASSESSMENT.md) · [UAT](../../uat/README.md).

## Liên kết với cơ hội (đề xuất, chưa được nhóm xác nhận)

| Goal | Cơ hội |
|---|---|
| BG-01 | OP-01 |
| BG-02 | OP-03 |
| BG-03 | OP-02 |
| BG-04 | Ràng buộc chất lượng cho cả ba, không phải cơ hội riêng |

Căn cứ và các điểm chưa khớp: [rà soát 18/12](opportunity-review-2026-12-18.md).
