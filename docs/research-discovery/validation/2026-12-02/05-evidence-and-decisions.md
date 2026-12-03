# 05 — Sổ bằng chứng và quyết định

Ngày lập: 02/12/2026. **Chưa có bằng chứng người dùng mới được thu thập trong đợt này.** Theo người phụ trách, nhóm chưa tiếp cận được ai. Các bảng dưới đây không chứa kết quả giả.

## Phân biệt bằng chứng hiện có

| Loại | Hiện có trong hồ sơ | Dùng được để kết luận gì? | Không dùng để kết luận gì? |
|---|---|---|---|
| Tài liệu ý tưởng, nhận định nhóm, AI nhập vai | Có, được phân loại trong giả định gốc | Tạo câu hỏi và giả thuyết | Không chứng minh người thật có khó khăn hoặc sẵn sàng dùng |
| Desk research S01–S14 trong hồ sơ nền | Có danh mục nguồn; đợt này không kiểm tra lại nội dung/thời điểm | Chỉ tham chiếu điều nguồn đã công bố theo giới hạn cũ | Không chứng minh trải nghiệm của phân khúc mục tiêu |
| Kiểm thử kỹ thuật prototype và luồng click | Có báo cáo ngày 01/12 | Hành vi prototype đạt các ca đã thử | Không phải nghiên cứu nhu cầu, usability với người thật hay vận hành thật |
| Phỏng vấn/quan sát người thật của đợt này | Chưa thực hiện | Chưa có kết luận mới | Không được nâng tin tưởng hoặc ghi “validated” |

## Đăng ký bằng chứng mới

Dùng `evidence-register.csv`. Bảng nguồn cần tối thiểu: mã bằng chứng; mã người/phiên thật; nhóm vai trò; bối cảnh; giả định; loại nguồn; file/vị trí; nội dung có nhãn nguyên văn/tóm tắt; hỗ trợ/phản bác; giới hạn; người rà.

Một người có nhiều câu nói vẫn là một người, không đếm mỗi trích dẫn thành một khách hàng độc lập. Dữ liệu nhóm không thu được thì ghi chưa rõ; không nhập số 0 để thay cho thiếu dữ liệu. Chỉ xuất bản bản đã loại nhận diện và có quyền sử dụng; giữ source gốc riêng để truy vết.

## Trạng thái ba giả định trước thu thập

| Giả định | Điều được hỗ trợ hiện nay | Điều còn thiếu | Trạng thái cho nghiên cứu nhu cầu |
|---|---|---|---|
| VAL-01 | Có vấn đề giả thuyết để hỏi | Sự việc thật, ảnh hưởng, cách khắc phục, lý do giữ/đổi công cụ | Chưa được kiểm chứng |
| USE-03 | Có luồng prototype được nhóm mô hình hóa | Tác vụ và công cụ thực tế của lễ tân; việc phát sinh khi thử cách mới | Chưa được kiểm chứng |
| FEA-01 | Có mô hình và kiểm thử logic prototype trong phạm vi demo | Quy tắc được người vận hành/cơ sở phù hợp xác nhận; giới hạn vận hành thật | Chưa xác nhận phù hợp nghiệp vụ thực tế |

Không thay mức tin tưởng trong tài liệu gốc chỉ vì đã viết kế hoạch hoặc đã có giao diện.

## Cách phân tích sau khi có dữ liệu

1. Kiểm tra đồng ý, vai trò, câu hỏi và vị trí nguồn; loại diễn tập khỏi mẫu thực địa.
2. Tách người đặt/đi khám khỏi người vận hành, và tách cơ sở/bối cảnh khác nhau. Không gộp dữ liệu hai vai trò thành một tỷ lệ.
3. Mã hóa công việc, cách làm hiện tại, ảnh hưởng, hành động và thông tin trái giả thuyết bằng nội dung nguồn. Suy luận của AI cần người rà soát.
4. Lập bảng trường hợp, ghi cả chuyện thuận lợi; không chỉ trích lời phàn nàn hoặc lời khen prototype.
5. Đối chiếu tiêu chí đã thống nhất trước nghiên cứu. Nếu dùng chỉ dấu 60% đề xuất, ghi tử số/mẫu số thực, tiêu chí đủ điều kiện và số ca thiếu thông tin. Mẫu thuận tiện nhỏ chỉ cho tín hiệu định hướng, không ước lượng toàn thị trường.
6. Mỗi quyết định nối với mã bằng chứng và phản chứng. Thiếu phía lễ tân thì USE-03/FEA-01 vẫn mở, dù người đặt có nhiều ý kiến tích cực.

## Mẫu quyết định — chưa có quyết định nghiên cứu mới

| Mã quyết định thực tế | Vấn đề/phạm vi | Bằng chứng hỗ trợ | Phản chứng | Giới hạn | Tiếp tục/điều chỉnh/dừng/chưa đủ dữ liệu | Ảnh hưởng tới PRD | Người quyết định và ngày |
|---|---|---|---|---|---|---|---|

Các lựa chọn không đồng nghĩa nhau:

- **Hỗ trợ sơ bộ:** có sự việc và hành động phù hợp trong bối cảnh được nghiên cứu; chưa được nói “thị trường đã xác nhận”.
- **Điều chỉnh:** vấn đề, vai trò hoặc quy tắc thật khác mô hình; sửa phát biểu và rà lại prototype/PRD.
- **Phản bác trong bối cảnh:** cách hiện tại đã đáp ứng hoặc giải pháp thêm việc; ghi thật, không đổi câu hỏi để tìm đồng thuận.
- **Chưa đủ dữ liệu:** chưa tuyển được người, chỉ có một phía, không có sự việc cụ thể hoặc không truy được nguồn.

## Câu kết luận được phép dùng ở thời điểm hiện tại

“Nhóm đã hoàn thiện prototype cho demo và chuẩn bị nghiên cứu nhu cầu. Nhóm chưa tiếp cận người tham gia nên chưa có bằng chứng thực địa để kết luận nhu cầu. VAL-01, USE-03 và tính phù hợp nghiệp vụ của FEA-01 tiếp tục là các điểm cần kiểm chứng.”

Chưa viết báo cáo “insights từ phỏng vấn”, số người hài lòng, tỷ lệ có nhu cầu, NPS, thời gian tiết kiệm hoặc chi phí khi chưa có dữ liệu tương ứng.