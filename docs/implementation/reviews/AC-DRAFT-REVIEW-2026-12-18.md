# Đối chiếu 84 AC và 10 Draft PR (SPR-07, issue #26)

Ngày 18/12/2026. Mã đối chiếu: `main` **98f8462**. Người thực hiện: agent, theo yêu cầu người phụ trách. Đây **không** phải chữ ký nghiệm thu: sổ AC giữ `NOT_SIGNED_OFF`, cột reviewer và decision để trống.

## Đã chạy

| Lớp | Kết quả | Giới hạn |
|---|---|---|
| Unit | 47/47 | Local |
| SQL/RLS | 115/115 | PGlite, không phải hosted |
| Script cloud | 17/17 | Stub |
| E2E | 54/54 | Chromium, fixture local, 1440/768/375 |
| Build | Đạt | |
| `format:check` | Đạt với `--end-of-line auto` | Lệnh mặc định báo lỗi trên bản checkout Windows do CRLF (`core.autocrlf=true`) |

Không chạy lại hosted, email hay UAT. Bằng chứng hosted được dẫn kèm ngày cũ.

## Kết quả 84 AC

Chi tiết từng dòng ở [AC-SIGNOFF.csv](../../product-requirements/AC-SIGNOFF.csv), cột `actual`.

| Kết luận | Số AC | Nghĩa |
|---|---|---|
| ĐẠT (test) | 47 | Có test tự động chạy ngày 18/12 |
| MỘT PHẦN | 22 | Còn mệnh đề thiếu bằng chứng, hoặc cần hosted/email |
| CHỈ ĐỌC MÃ | 10 | Chưa có test tự động |
| CÓ LỖI | 5 | `main` làm khác tiêu chí |

"ĐẠT (test)" nghĩa là có test liên quan đạt, người review vẫn phải xác nhận test đó đủ cho AC.

## Gap và issue theo dõi

| Mã | AC | Vấn đề | Vị trí | Draft có sẵn bản sửa | Đề xuất người nhận |
|---|---|---|---|---|---|
| GAP-01 [#50](https://github.com/icurff/chuyende3/issues/50) | W05-AC2, W16-AC2 | Chọn hồ sơ người thân rồi sửa tên: yêu cầu vẫn gắn ID hồ sơ cũ | `apps/web/src/pages/Booking.tsx:96,325` | #8 | thuan09523 |
| GAP-02 [#51](https://github.com/icurff/chuyende3/issues/51) | W02-AC3 | Tóm tắt đặt lịch ghi cố định tên cơ sở | `Booking.tsx:351` | #8 | thuan09523 |
| GAP-03 [#52](https://github.com/icurff/chuyende3/issues/52) | W02-AC2 | Trang chi tiết vẫn mở cơ sở đã tạm dừng (chế độ local và tài khoản nhân viên; với Supabase, RLS đã ẩn khỏi người bệnh/khách) | `portal/CatalogPages.tsx:362` | #6 | thuan09523 |
| GAP-04 [#53](https://github.com/icurff/chuyende3/issues/53) | W15-AC3 | Lỗi mở tệp vẫn hiện "Chưa có tệp đính kèm" | `portal/HealthPages.tsx:440` | #12 | thuan09523 |
| GAP-05 [#54](https://github.com/icurff/chuyende3/issues/54) | W27-AC2 | Thiếu trạng thái trống ở Trang chủ, Dịch vụ, bác sĩ tại cơ sở | `Home.tsx:159,183`; `CatalogPages.tsx:388,400` | #6 | thuan09523 |

Lỗi chữ, không chặn AC: người bệnh thấy nút "Hủy yêu cầu **thay người đặt**" (`components/RequestDetail.tsx:432`); câu "tìm lại trên cùng trình duyệt" (`:558`) không còn đúng khi dùng tài khoản cloud. Cả hai đã sửa trong #9, thuộc thuan09523.

## Hướng xử lý 10 Draft PR

Cách kiểm: chép test mới của từng Draft sang mã `main`, chạy desktop (file tạm, đã xóa), rồi đọc diff mã. Cả 10 Draft đều `CONFLICTING` với `main`.

| PR | Test của Draft trên `main` | Đã có trong `main` | Còn thiếu | Hướng xử lý |
|---|---|---|---|---|
| #4 design review | Không có test | Không | Checklist review UI (tài liệu) | Rebase, mở review |
| #5 auth/account | 1 đạt, 1 rớt | Lưu hồ sơ; kiểm trường trống khi có Supabase | Kiểm trường trống trước thông báo thiếu cấu hình; `maxLength` | Rebase, giữ phần nhỏ còn thiếu |
| #6 catalog | 3 rớt | Lọc bác sĩ/cơ sở tạm dừng khỏi danh sách; chống bấm đúp | GAP-03, GAP-05, `aria-pressed` (test tìm/lọc rớt ở thuộc tính này) | **Ưu tiên** rebase |
| #8 booking | UI: 2 rớt; unit: 6/6 đạt | Kiểm cơ sở hoạt động, giờ đã qua | GAP-01, GAP-02 | **Ưu tiên** rebase. **Bỏ** hành vi tự chọn bác sĩ khác khi URL sai: trái với bản sửa ROUND02-01 |
| #9 lịch hẹn/QR | 1 rớt (ở bước cuối, do nhãn nút) | Ẩn hủy sau tiếp đón; thanh toán `unpaid` | Nhãn nút và câu hướng dẫn cho người bệnh | Rebase, chỉ giữ phần chữ và test |
| #11 gia đình | 1 đạt | Chặn hai hồ sơ "Bản thân"; tách hồ sơ trùng tên | Chỉ test và tài liệu | Đề nghị đóng là trùng, hoặc chỉ lấy test |
| #12 phiếu/kết quả | 1 đạt | Bỏ qua phản hồi signed URL cũ, trạng thái đang mở | GAP-04, nút thử lại | Rebase |
| #14 thuốc | 1 rớt do dữ liệu mẫu khác (1/2 thay vì 1/1) | Chặn xóa thuốc có nhật ký, validation, nhãn ngày | Cảnh báo quá hạn, khóa nút khi đang lưu | Rebase, sửa test theo fixture hiện tại |
| #15 tin nhắn/thông báo | 1 đạt, 1 rớt | Đánh dấu đã đọc được lưu | Thông báo "đã đánh dấu" (chỗ test rớt), khóa nút | Ưu tiên thấp |
| #16 tích hợp | 3 đạt, 1 rớt do khác nhãn trường | Chuông chưa đọc, giữ query khi đăng nhập lại | Số chưa đọc trong `aria-label`; test responsive/bàn phím | Rebase, lấy test và sửa nhãn |

Việc đóng, rebase hay mở review do tác giả Draft và người quản lý repo quyết định. Đợt này chưa đổi PR nào.

## Còn lại để đóng #26

- Người được nhóm chọn review và ký từng AC.
- thuan09523 xác nhận hướng xử lý 10 Draft; icurff kiểm ảnh hưởng BE.
- Xử lý và kiểm lại GAP-01..05 (issue #50–#54).
- Bằng chứng hosted/email/UAT cho các AC "MỘT PHẦN" (issue #23, #24, #25).
