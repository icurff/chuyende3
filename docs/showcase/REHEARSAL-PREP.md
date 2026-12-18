# Chuẩn bị tổng duyệt và retrospective (SPR-12, issue #31)

**Chưa tổng duyệt, chưa họp retro.** Đây là phần chuẩn bị. Dùng cùng [kịch bản demo](DEMO-SCRIPT.md) và [bản chuẩn bị retro](TEAM-RETROSPECTIVE.md).

## Kiểm trước theo kịch bản (agent, 18/12, mã 98f8462, local)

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

Sau phiên thật: ghi vào [MEETING-LOG.csv](../agile/MEETING-LOG.csv). Công cụ kiểm hồ sơ đang yêu cầu file này trống; cập nhật quy tắc đó trong cùng PR.
