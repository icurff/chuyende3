# Dữ liệu và tình huống kiểm tra

Tất cả fixture dưới đây dành cho phát triển/QA, không phải người tham gia nghiên cứu hoặc bệnh nhân thật. Trạng thái “cần kiểm tra” khác kết quả trong báo cáo local.

## Chuẩn bị

- Mỗi ca độc lập, không dùng số đếm của một dataset cho dataset đã bị thay đổi.
- Local dùng kho antam.portal.local.v2 và công cụ xem vai trò; cloud dùng tài khoản Auth riêng.
- Cloud chuẩn bị patient A/B, reception, doctor được phân công/doctor khác, admin; gán UUID theo môi trường, không đưa mật khẩu/token vào Git.
- Seed cloud chỉ danh mục; hồ sơ/booking/phiếu kiểm thử được tạo bằng tài khoản QA và ghi nguồn.
- Ngày/giờ trong fixture phục vụ tái hiện. Browser test hiện cố định đồng hồ riêng; SQL test chọn ngày từ môi trường kiểm tra. Không dùng ngày mẫu như lịch hoạt động thật.

## Danh sách kịch bản

| Mã | Fixture / thao tác | Mong đợi | Story |
|---|---|---|---|
| TD-W01 | Tài khoản mới gửi metadata role admin; thử đăng nhập/khôi phục và đổi user | Mặc định patient; không tăng quyền; không giữ dữ liệu user trước | US-W01/21/23 |
| TD-W02 | Bác sĩ active, tạm dừng, ngày không làm và giờ bị chặn | Chỉ slot hợp lệ; đổi lựa chọn xóa giờ cũ | US-W02/04/22 |
| TD-W03 | Hai người thân cùng tên nhưng ID khác; đặt hộ một người | Phiếu/lịch liên kết đúng ID, tách liên hệ; không gộp bằng tên | US-W05/16 |
| TD-W04 | Tên/số liên hệ trắng; gửi hợp lệ và retry cùng lượt | Chặn thiếu sau trim; một request/sự kiện, không nhân đôi | US-W05/26 |
| TD-W05 | pending, accepted, declined, reschedule, confirmed, cancelled; tìm theo tên/mã | Nhóm/count theo BR-W19 sau keyword, trước status; phân biệt trống/không khớp | US-W06/07 |
| TD-W06 | Đề nghị → đồng ý/từ chối; gửi phản hồi proposalId/revision cũ | Không tự confirmed; giữ requestedTime; chặn vòng cũ | US-W08/09 |
| TD-W07 | Hai yêu cầu cùng slot; hai xác nhận cạnh tranh; accepted bị chiếm giờ | Một confirmed, lượt kia conflict; đề nghị vòng mới phải xin phản hồi | US-W08/09/26 |
| TD-W08 | Hủy hợp lệ; hủy sau tiếp đón/khám hoặc qua ngày | Giữ lịch sử, giải phóng slot khi hợp lệ; chặn trường hợp khóa | US-W10 |
| TD-W09 | QR confirmed; mã lạ/hủy/sai ngày; quét/lưu tiếp đón hai lần | Không nhận sai lượt; một check-in; số server cấp | US-W11/12 |
| TD-W10 | Doctor đúng/sai phân công; lưu trước/sau gọi khám; đổi requestId phiếu | Chặn sai quyền/thời điểm/liên kết; lưu đúng người và hoàn tất hàng chờ | US-W13/14 |
| TD-W11 | PDF/PNG/JPG hợp lệ, quá 2MB, loại khác, upload/lưu lỗi | Chỉ nhận loại/size/quyền; không báo kết quả giả; xử lý tệp thừa | US-W15 |
| TD-W12 | Owner/doctor được phép, patient khác, reception mở ghi chú/tệp | Chỉ người được quyền đọc; reception không đọc nội dung lâm sàng riêng tư | US-W13/14/15/26 |
| TD-W13 | Gia đình/thuốc/nhật ký thuộc A; B truy cập; ghi thuốc/ngày lặp | Đúng sở hữu, không trùng lượt; không suy ra chỉ định điều trị | US-W16/17/18 |
| TD-W14 | Chat đầu tiên, hai chiều, người thứ ba và mất mạng | Hai phía thấy hội thoại; riêng tư; không sinh trả lời tự động | US-W19/26 |
| TD-W15 | Thay đổi sự kiện, đánh dấu đọc, đổi tài khoản | Đúng thông báo và tùy chọn; không coi như gửi email/push | US-W20/21 |
| TD-W16 | Hai quản trị sửa cùng revision; tự cấp quyền; hạ admin cuối | Chặn stale/escalation/hạ admin cuối; danh mục giữ lịch sử | US-W22/23/26 |
| TD-W17 | Người chưa/đã có phiếu gửi đánh giá; tự approved; quản trị duyệt | Đúng điều kiện và trạng thái công bố | US-W24 |
| TD-W18 | Dataset trống, lỗi JSON local, lỗi schema/cloud, request lạ | Không tự seed/mở người khác; khóa lỗi, khôi phục local cần xác nhận | US-W25/26/27 |
| TD-W19 | Local chưa cấu hình, cloud connecting/error; thử payment/help | Ghi đúng trạng thái; unpaid; không giả AI/email/online payment | US-W26/28 |
| TD-W20 | 375/768/1440px, bàn phím/modal, thao tác chính và lỗi | UI dùng được; ghi phạm vi accessibility đã/chưa thử | US-W27 |

## Mẫu kết quả thực chạy

| Ca / AC | Môi trường / phiên bản | Dữ liệu đã tạo | Bước thực hiện | Mong đợi | Actual | Đạt/chưa đạt/chưa chạy | Bằng chứng / người kiểm tra |
|---|---|---|---|---|---|---|---|
| [trống] | [trống] | [trống] | [trống] | [trống] | [trống] | Chưa chạy | [trống] |

Ghi thời điểm thực chạy vào bằng chứng khi cần truy vết.

Local đã có test tại [mã kiểm tra](../../apps/web/README.md) và [báo cáo](../implementation/reviews/WEB-REVIEW-2026-12-04.md). Test trên một PostgreSQL local không thay ca tranh chấp giữa nhiều kết nối/thiết bị trên Supabase hosted.
