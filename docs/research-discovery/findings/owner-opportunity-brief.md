# Brief đối chiếu cơ hội — đầu ra agent cho #20
Câu hỏi: ưu tiên kiểm chứng vấn đề nào trong Healthcare Portal đã phát triển? Nguồn: [Problem Statement](problem-statement.md), [Opportunity Backlog](opportunity-backlog.md), [Goals](business-goals-outcomes.md), [giả định ưu tiên](../prioritized-assumptions.md) và [PRD](../../product-requirements/PRD.md).
Chủ trì nguyenthaison2408; người phân tích/sinh tài liệu: agent. Chưa có người thật hoặc quyết định review của nhóm mới.

| Cơ hội | Người/bối cảnh dự kiến | Căn cứ và mức tin cậy | Phản chứng / kiểm chứng tiếp |
|---|---|---|---|
| OP-01 lịch rõ ràng | Người đặt và lễ tân | N01/N03, A01; lịch hẹn là ưu tiên người phụ trách đã nêu. Tin cậy thấp về mức đau thực tế vì chưa có phỏng vấn | Hỏi lần gần nhất phải hỏi lại giờ/trạng thái và cách xử lý. Tìm cả trường hợp điện thoại/sổ hiện tại đã đủ tốt |
| OP-02 đúng người/hồ sơ | Người đặt hộ, người bệnh, bác sĩ | N02/N04, định danh patientProfileId và rule quyền. Tin cậy kỹ thuật trong phạm vi test; chưa xác nhận tần suất nhầm thực tế | Hỏi sự việc đặt hộ/tìm kết quả đã xảy ra; sau đó quan sát phân biệt hai hồ sơ. Không xin bệnh án |
| OP-03 bàn giao | Lễ tân, bác sĩ, quản trị | N03/N04/N06, A04 và journey; tin cậy thấp về quy trình cơ sở vì chưa quan sát | Walkthrough một lần thực, nguồn lịch chuẩn, các chỗ nhập lại. Nếu portal tăng việc, giữ phản chứng và xem lại luồng |

Đề xuất định tính: OP-01 là điểm vào; OP-02 là rủi ro định danh xuyên luồng, OP-03 cần người vận hành. Không chấm số khi thiếu thang/căn cứ.
Bàn giao #22: tuyển người đúng trải nghiệm và đồng ý; hỏi hành vi trước demo. Cần nhóm xác nhận ưu tiên này, chưa coi là đã chốt.
BG-01..03 chưa có baseline/outcome. BG-04 có test kỹ thuật, không chứng minh nhu cầu, giảm chờ hoặc hài lòng. Không mở rộng tính năng từ bảng này.
