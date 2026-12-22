# Chuẩn bị tổng duyệt và retrospective (SPR-12, issue #31)

**Chưa tổng duyệt, chưa họp retro.** Đây là phần chuẩn bị. Dùng cùng [kịch bản demo](DEMO-SCRIPT.md) và [bản chuẩn bị retro](TEAM-RETROSPECTIVE.md).

## Bản dùng để tổng duyệt hiện tại

Mã nền hồ sơ dd892c7 sau PR #73; mở [checklist bàn giao](SUBMISSION-READINESS.md), slide và demo script cùng nhánh. Môi trường đã chọn: chuyende3.vercel.app với Supabase của nhóm. [Hosted QA](../implementation/evidence/selected-release-qa/README.md) có phiên 3773b2e kiểm 41 API/4 public UI, Realtime và cleanup; phiên đó không phải tổng duyệt của nhóm hoặc chứng minh runtime alias hiện tại. Tên người trình bày trong bảng lịch sử là đề xuất, nhóm cần chốt lại.

## Lịch sử kiểm trước theo kịch bản (agent, 18/12, mã 98f8462, local)

Nguồn là test tự động đã chạy, không phải một lượt trình diễn của người.

| Bước demo | Test liên quan đạt | Rủi ro khi trình bày | Người trình bày (đề xuất theo #31) |
|---|---|---|---|
| 1. Người bệnh đặt lịch cho hồ sơ gia đình | E2E family create/edit and member booking | Đừng sửa tên sau khi chọn hồ sơ (#50). Tóm tắt ghi cố định tên cơ sở (#51) | thuan09523 |
| 2–4. Đề nghị giờ, đồng ý, chốt, phiếu QR | E2E booking, rescheduling, QR ticket | Nút huỷ phía người bệnh ghi "thay người đặt" | il2dottore |
| 5. Tiếp đón | E2E check-in; SQL duplicate check-in rejected | Chỉ chạy live nếu lịch đúng hôm nay | il2dottore |
| 6. Phiếu khám và tệp | E2E clinical record; SQL quyền tệp | Doctor phải liên kết đúng UID | il2dottore |
| 7. URL sai, quyền, xung đột | E2E boundary regression; SQL RLS | | icurff |
| 8. Quản trị | E2E catalog và role | Phí tham khảo không phải doanh thu | il2dottore |
| Giới hạn và test | | Chưa có UAT, email trọn luồng, smoke có đăng nhập | nguyenthaison2408 |

Trên `https://chuyende3.vercel.app` mới [kiểm ẩn danh](../implementation/evidence/2026-12-18/hosted-anon-smoke.json): 45 lượt mở trang đạt, không đăng nhập, không ghi dữ liệu. Các bước cần đăng nhập trên URL **chưa thử**.

## Nhật ký tổng duyệt (chưa điền)

```text
Ngày giờ / người tham gia:
URL / SHA:
Thời lượng thực tế:
Bước lỗi và cách dự phòng:
Phần dùng bằng chứng ghi sẵn (gắn nhãn):
Việc sửa | người nhận | hạn:
```

## Retrospective (chưa điền)

| Người | Điều giữ | Điều vướng | Đề xuất cải tiến |
|---|---|---|---|
| | | | |

| Action | Người tự nhận | Mốc đồng ý | Cách kiểm lại |
|---|---|---|---|
| | | | |

## Mô phỏng (SIM) — agent đóng vai minh họa, KHÔNG phải tổng duyệt/retro thật

Ngày 19/12, theo yêu cầu il2dottore: agent đọc kịch bản và soạn lời phát biểu giả định, chỉ để minh họa định dạng; chưa có lượt demo trực tiếp hoặc phản hồi từ thành viên. Không ghi vào MEETING-LOG.csv chính thức, không dùng để đóng issue #31.

```text
Nhật ký tổng duyệt (SIM):
Ngày giờ: 19/12/2026 (agent, không có người thật tham gia)
URL/SHA: <URL môi trường cần chọn> / <SHA deployed cần xác minh> (placeholder SIM)
Thời lượng: không áp dụng — agent đọc kịch bản, không demo trực tiếp có người xem
Bước lỗi/dự phòng (SIM): chưa thử các bước cần đăng nhập trên URL hosted — giữ nguyên giới hạn đã nêu ở trên
```

| Người (SIM) | Điều giữ (SIM) | Điều vướng (SIM) | Đề xuất cải tiến (SIM) |
|---|---|---|---|
| thuan09523 | SIM: PR nhỏ, có test | SIM: research/UAT người thật chưa có | SIM: chốt lịch sớm hơn |
| il2dottore | SIM: điều phối rõ task | SIM: nhiều việc chờ người khác | SIM: tách việc độc lập làm trước |
| icurff | SIM: môi trường ổn định | SIM: email/recovery thật chưa kiểm hết | SIM: ưu tiên chuẩn bị môi trường sớm |
| nguyenthaison2408 | SIM: review kỹ | SIM: khối lượng QA dồn cuối | SIM: review rải đều theo PR nhỏ |

| Action (SIM) | Người tự nhận (SIM) | Mốc đồng ý (SIM) | Cách kiểm lại (SIM) |
|---|---|---|---|
| Thu phản hồi Charter thật | il2dottore | SIM: trong tuần | SIM: xem CHARTER-CONFIRMATION.md |
| Chạy UAT thật | il2dottore + thuan + icurff | SIM: khi đủ người/môi trường | SIM: xem RESULTS.csv |

Trước khi nộp/trình bày thật: thay bằng buổi tổng duyệt và retro có người thật tham gia, hoặc xóa mục này nếu không dùng.

Sau phiên thật: ghi vào [MEETING-LOG.csv](../agile/MEETING-LOG.csv). Theo [định dạng nguồn thực](../uat/EVIDENCE-RECORDS.md); validator không còn bắt log trống nhưng vẫn cần nguồn và người review.

## Chuẩn bị theo phân công hiện hành
Người phụ trách #31 hiện là nguyenthaison2408; chưa tự ghi đã tổng duyệt. PR #61 là ví dụ SIM chưa thực thi và không cung cấp chữ ký/thời lượng thực tế.
Bảng rủi ro tại 98f8462 phía trên là lịch sử: GAP #50/#51/#53 đã sửa ở main, không tiếp tục dùng cảnh báo tránh sửa tên/summary sai/không phân biệt lỗi tệp làm hiện trạng. Rà nhãn hủy và kiểm thử mới theo [báo cáo tích hợp Draft](../implementation/reviews/PATIENT-DRAFT-INTEGRATION.md).
Lúc chuẩn bị phiên thật vẫn phải ghi URL-SHA, doctor UID, dữ liệu giả và lịch hợp lệ hôm nay; email/UAT/AC/release còn mở. Một người trình diễn đổi qua các vai trò không được tính là buổi Review/Retro có đủ thành viên.
