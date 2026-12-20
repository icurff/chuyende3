# Phiếu xác nhận Team Charter (SPR-02, issue #21)

**Chưa điền.** Ô trống nghĩa là chưa ai xác nhận. Người điều phối không điền thay người khác.

Đọc trước: [Team Charter](TEAM-CHARTER.md), [Sprint Plan](SPRINT-PLAN.md), [Definition of Done](DEFINITION-OF-DONE.md).

## 1. Quyết định chung

| Câu hỏi | Đề xuất hiện có | Nhóm quyết định | Người đồng ý | Ngày |
|---|---|---|---|---|
| Product Owner là ai? | Chưa đề xuất người | | | |
| Scrum Master là ai? | Chưa đề xuất người | | | |
| Sprint Goal | "Đưa bản RC đã kiểm tra kỹ thuật tới trạng thái có thể bàn giao có trách nhiệm" (bản đầy đủ trong Sprint Plan) | | | |
| Ngày bắt đầu và kết thúc Sprint | Chưa đề xuất | | | |
| Cách review PR | PR nhỏ, có bằng chứng, người khác tác giả review | | | |
| Người duyệt release | Chưa đề xuất | | | |
| Kênh làm việc | Chưa đề xuất | | | |
| Duyệt Charter và DoD | Bản trong repo | | | |

Ghi chú: snapshot chuẩn bị ban đầu chưa có GitHub review. Lượt review tích hợp tiếp theo do agent thực hiện theo yêu cầu người phụ trách; xem [báo cáo tích hợp](../implementation/reviews/INTEGRATION-PR49-59.md). Review agent không thay quyết định Charter hoặc nghiệm thu của nhóm.

## 2. Từng thành viên (9 người)

| Mã | Tên | GitHub | Vai trò tự nhận | Thời gian có thể tham gia | Việc nhận | Đã đồng ý Charter |
|---|---|---|---|---|---|---|
| TV01 | | thuan09523 | | | | |
| TV02 | | il2dottore | | | | |
| TV03 | | icurff | | | | |
| TV04 | | nguyenthaison2408 | Phụ trách task và QA; PO/SM chưa chỉ định | | #20–#31 (tự nhận qua yêu cầu chủ tài khoản) | |
| TV05 | | | | | | |
| TV06 | | | | | | |
| TV07 | | | | | | |
| TV08 | | | | | | |
| TV09 | | | | | | |

## Mô phỏng (SIM) — agent đóng vai minh họa, KHÔNG phải xác nhận thật

Tên tài khoản, lịch, vai trò và task trong ví dụ bên dưới chỉ là giá trị minh họa; phân công hiện hành theo GitHub Project, không được dùng ví dụ này để gán việc hoặc xác nhận đóng góp.

Ngày 19/12, theo yêu cầu il2dottore: agent đóng vai từng thành viên để minh họa form hoạt động thế nào. Bảng này không phải chữ ký thật, không dùng để đóng issue #21, không ghi vào Charter/Sprint Plan chính thức.

| Câu hỏi | Trả lời mô phỏng (SIM) |
|---|---|
| Product Owner là ai? | SIM: thuan09523 |
| Scrum Master là ai? | SIM: il2dottore |
| Sprint Goal | SIM: đồng ý bản đề xuất trong Sprint Plan |
| Ngày bắt đầu và kết thúc Sprint | SIM: 19/12/2026 – 26/12/2026 |
| Cách review PR | SIM: đồng ý, PR nhỏ + review chéo |
| Người duyệt release | SIM: icurff |
| Kênh làm việc | SIM: nhóm Zalo lớp |
| Duyệt Charter và DoD | SIM: đồng ý bản trong repo |

| Mã | Vai trò tự nhận (SIM) | Thời gian có thể tham gia (SIM) | Việc nhận (SIM) | Đã đồng ý Charter (SIM) |
|---|---|---|---|---|
| TV01 (thuan09523) | FE người bệnh | SIM: tối T3/T5/CN | #20, #22, #28, #30 | SIM-Có |
| TV02 (il2dottore) | FE chuyên môn/quản trị, điều phối | SIM: linh hoạt | #21, #24, #26, #29, #31 | SIM-Có |
| TV03 (icurff) | Supabase/tích hợp | SIM: tối các ngày trong tuần | #23, #25, #27, #7, #10, #13 | SIM-Có |
| TV04 (nguyenthaison2408) | QA/sửa lỗi | SIM: cuối tuần | QA/sửa lỗi | SIM-Có |
| TV05 | Hỗ trợ research | SIM: chưa rõ lịch | Hỗ trợ #22 | SIM-Có |
| TV06 | Hỗ trợ UAT | SIM: chưa rõ lịch | Hỗ trợ #24 | SIM-Có |
| TV07 | Hỗ trợ tài liệu | SIM: chưa rõ lịch | Hỗ trợ #26/#29 | SIM-Có |
| TV08 | Hỗ trợ demo | SIM: chưa rõ lịch | Hỗ trợ #31 | SIM-Có |
| TV09 | Hỗ trợ kiểm chứng bằng chứng | SIM: chưa rõ lịch | Hỗ trợ #26 | SIM-Có |

Trước khi nộp/trình bày thật: thay toàn bộ ô SIM bằng trả lời thật của từng người, hoặc xóa mục này nếu không dùng.

## Tin nhắn gửi nhóm (bản nháp)

> Nhóm mình cần chốt Charter trước khi tổng duyệt. Mọi người đọc `docs/agile/TEAM-CHARTER.md`, rồi trả lời: (1) bạn nhận vai trò gì, (2) mỗi tuần tham gia được lúc nào, (3) nhận việc nào, (4) đề cử PO và SM. Buổi chốt: … (ngày giờ).

## Xong khi

Có người cụ thể cho PO và SM, Sprint Goal và ngày được đồng ý, thành viên tự xác nhận dòng của mình. Sau đó cập nhật Charter, Sprint Plan và ghi một dòng vào [MEETING-LOG.csv](MEETING-LOG.csv).
