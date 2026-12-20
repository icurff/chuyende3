# Rà soát OP-01..03 và Business Goals (SPR-01, issue #20)

**Bản nháp do agent soạn ngày 18/12 để nhóm review. Chưa có ý kiến hay quyết định của thành viên nào.**

Đối chiếu: [Opportunity Backlog](opportunity-backlog.md), [Problem Statement](problem-statement.md), [Business Goals](business-goals-outcomes.md), [giả định](../assumptions.md), [ưu tiên](../prioritized-assumptions.md), [Decision Log](../../agile/DECISIONS.md).

## Ma trận liên kết (đề xuất)

| OP | Nhu cầu | Giả định | Business goal | Kịch bản UAT | Phạm vi đã có trong sản phẩm |
|---|---|---|---|---|---|
| OP-01 trạng thái lịch | N01, N03 | A01, A03 | BG-01 | UAT-02, 04, 05 | Đặt, đề nghị, đồng ý, chốt, huỷ, phiếu |
| OP-02 đúng người thân | N02, N04 | A02 | BG-03 | UAT-03, 08 | Hồ sơ gia đình, đặt hộ, hồ sơ và tệp theo quyền |
| OP-03 bàn giao | N03, N04, N06 | A04 | BG-02 | UAT-06, 07 | Tiếp đón, phiếu khám, tệp kết quả |

## Điểm chưa khớp

1. Business Goals không ghi mã OP, nên không truy được mục tiêu nào phục vụ cơ hội nào. Đã thêm bảng liên kết đề xuất vào Business Goals.
2. BG-04 là ràng buộc chất lượng kỹ thuật (A08), không ứng với cơ hội người dùng nào. Không nên xếp ngang với BG-01..03 khi ưu tiên.
3. OP-02 dựa trên A02 (tin tưởng thấp) nhưng A02 không nằm trong ba ưu tiên nghiên cứu. Nhóm cần quyết định có hỏi A02 cùng đợt phỏng vấn hay không.
4. N05 (quản trị) và N07 (trao đổi riêng) không thuộc OP nào, dù sản phẩm đã có hai phần này. Đó là phạm vi đã làm, chưa có cơ hội được nêu để biện minh.
5. BG-04 còn dẫn bằng chứng ở commit 7b6c949; bằng chứng local mới hơn là main 98f8462.

## Ưu tiên định tính đề xuất

| Thứ tự | Cơ hội | Vì sao | Phản chứng cần tìm |
|---|---|---|---|
| 1 | OP-01 | Khớp hướng ưu tiên lịch hẹn (DEC-02, DEC-07); trình diễn được xuyên vai trò | Người đặt và lễ tân đã rõ trạng thái qua điện thoại hoặc tin nhắn |
| 2 | OP-02 | Sai người là rủi ro nặng; hiện có lỗi giữ nhầm hồ sơ khi sửa tên (#50) | Người dùng hiếm khi đặt hộ, hoặc cơ sở tự đối chiếu được |
| 3 | OP-03 | Giá trị rộng nhất nhưng phải có nhân viên cơ sở xác nhận quy trình | Cơ sở đã có hệ thống lịch chuẩn, portal làm tăng nhập lại |

Thứ tự này là suy luận từ tài liệu, không phải dữ liệu nghiên cứu.

## Câu hỏi cần kiểm chứng

- Lần gần nhất bạn phải gọi lại để hỏi lịch đã chốt chưa là khi nào?
- Bạn đã đặt khám hộ ai? Có lần nào nhầm người hoặc nhầm giấy tờ không?
- Lễ tân đang ghi lịch ở đâu, và bác sĩ biết ai tới lượt bằng cách nào?

## Ý kiến nhóm (chưa điền)

| Người | Đồng ý thứ tự trên? | Ý kiến và căn cứ | Ngày |
|---|---|---|---|
| thuan09523 (phụ trách) | | | |
| il2dottore | | | |
| nguyenthaison2408 | | | |

Sau khi chốt, ghi quyết định thật vào Decision Log (DEC-07).
