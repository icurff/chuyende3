# Test case SPR-06 — Khôi phục mật khẩu qua email

**Phạm vi:** [Issue #25](https://github.com/icurff/chuyende3/issues/25), [US-W01-AC3](../product-requirements/AC-SIGNOFF.csv). Bộ ca dành cho QA và người phụ trách Auth; đây là kế hoạch kiểm thử, không phải kết quả nghiệm thu. Theo dõi kết quả đã có tại [phiếu evidence SPR-06](../implementation/reviews/SPR-06-EMAIL-RECOVERY.md).

**Test tự động:** chạy `npm --prefix apps/web run test:recovery`. Playwright dùng Auth giả lập và cổng local riêng, kiểm tra gửi yêu cầu/redirect, cập nhật mật khẩu và đăng xuất với phiên giả lập, lỗi Auth, email không hợp lệ, mật khẩu ngắn và thiếu phiên. Không chứng minh nhận email, link thật, thời hạn token hoặc đăng nhập hosted; những bước đó vẫn cần kiểm tra thực tế bên dưới.

## Chuẩn bị chung

- Ghi URL ứng dụng, commit/deployment, project Supabase, ngày giờ, trình duyệt, người chạy và người review vào phiếu kết quả. Đối chiếu môi trường với #23 và Auth URL Configuration.
- `QA-A`: tài khoản riêng cho kiểm thử, có thể đăng nhập, gắn với hộp thư QA được phép truy cập. Xác nhận trước khi thay mật khẩu; không dùng tài khoản cá nhân đang sử dụng. `QA-B`: tài khoản thử khác, chỉ cần cho ca cô lập tài khoản. `EMAIL-KHONG-TON-TAI`: địa chỉ thử được xác nhận không thuộc tài khoản trong project, không dùng email của người khác.
- Người chạy có quyền xem thư của `QA-A`. Ghi bằng chứng đã che địa chỉ, token, link đầy đủ và mật khẩu. Dùng cửa sổ riêng khi ca yêu cầu; không chụp thanh địa chỉ chứa token. Mỗi ca dùng link mới khi cần; lưu ý giới hạn gửi email của môi trường.
- Chỉ thay cấu hình, tạo tài khoản, gây lỗi hoặc giả lập hết hạn trong môi trường thử được phép. Nếu không có môi trường phù hợp, đánh dấu **BLOCKED**, không tự sửa hosted. Kết quả mỗi ca: **NOT_RUN / PASS / FAIL / BLOCKED**, kèm actual, evidence và mã lỗi nếu có.

## Các ca kiểm thử

### REC-01 — Gửi yêu cầu và nhận email

- **Ưu tiên:** P0. **Vai trò:** QA. **Điều kiện:** `QA-A` và hộp thư sẵn sàng; ứng dụng đã cấu hình Auth; xác nhận URL được chọn.
- **Bước:** (1) Mở `/quen-mat-khau`. (2) Nhập email của `QA-A` và gửi. (3) Quan sát phản hồi. (4) Kiểm tra inbox và spam trong thời gian thực tế, ghi thời điểm.
- **Mong đợi:** Form gửi được; thông báo có điều kiện, không khẳng định tài khoản tồn tại. Thư recovery đến hộp thư được phép; template có đường dẫn khôi phục. HTTP 200 hoặc thông báo trên UI không đủ để kết luận thư đã đến.
- **Actual / evidence / trạng thái:** …

### REC-02 — Link dẫn đúng ứng dụng

- **Ưu tiên:** P0. **Vai trò:** QA. **Điều kiện:** Thư mới từ REC-01; URL đích và quyền truy cập deployment đã xác nhận.
- **Bước:** (1) Mở link trong thư trên trình duyệt được phép. (2) Quan sát các bước chuyển trang và domain cuối. (3) Ghi trang xuất hiện, không sao chép token.
- **Mong đợi:** Link còn hiệu lực dẫn tới đúng môi trường và `/dat-lai-mat-khau`; trang cho nhập mật khẩu mới. Nếu gặp Vercel login, ghi blocker/quyền truy cập, không kết luận recovery thành công.
- **Actual / evidence / trạng thái:** …

### REC-03 — Đổi mật khẩu và đăng nhập lại

- **Ưu tiên:** P0. **Vai trò:** QA. **Điều kiện:** REC-02 thành công, xác nhận `QA-A` là tài khoản thử; có mật khẩu mới do QA tự quản lý.
- **Bước:** (1) Nhập mật khẩu mới hợp lệ và gửi. (2) Quan sát thông báo. (3) Đăng nhập bằng mật khẩu mới. (4) Kiểm tra đúng tài khoản `QA-A`; thử mật khẩu cũ một lần sau khi đã đăng xuất.
- **Mong đợi:** Cập nhật thành công, ứng dụng yêu cầu đăng nhập lại; mật khẩu mới đăng nhập đúng `QA-A`, mật khẩu cũ bị từ chối. Không ghi mật khẩu vào evidence.
- **Actual / evidence / trạng thái:** …

### REC-04 — Email rỗng hoặc sai định dạng

- **Ưu tiên:** P1. **Vai trò:** QA. **Điều kiện:** Trang `/quen-mat-khau` mở được.
- **Bước:** (1) Gửi form để trống. (2) Nhập địa chỉ không hợp lệ, ví dụ `abc`, rồi gửi.
- **Mong đợi:** Trình duyệt/form yêu cầu địa chỉ hợp lệ; không hiển thị thông báo đã gửi yêu cầu thành công.
- **Actual / evidence / trạng thái:** …

### REC-05 — Email không thuộc tài khoản

- **Ưu tiên:** P1. **Vai trò:** QA. **Điều kiện:** Có `EMAIL-KHONG-TON-TAI` được xác nhận trong môi trường thử.
- **Bước:** Nhập địa chỉ và gửi yêu cầu; so sánh thông báo hiển thị với REC-01, không gửi lặp không cần thiết.
- **Mong đợi:** Không tiết lộ địa chỉ có tài khoản hay không; không tuyên bố chắc chắn đã gửi thư đến địa chỉ đó. Ghi lỗi/rate limit thực tế nếu có; không suy ra việc gửi thư từ mã HTTP.
- **Actual / evidence / trạng thái:** …

### REC-06 — Mật khẩu mới quá ngắn

- **Ưu tiên:** P1. **Vai trò:** QA. **Điều kiện:** Link hợp lệ của `QA-A`; đã mở trang reset.
- **Bước:** Nhập mật khẩu dưới 8 ký tự và gửi, sau đó thử lại với mật khẩu đáp ứng chính sách thực tế.
- **Mong đợi:** Form không chấp nhận mật khẩu dưới 8 ký tự; không báo đổi thành công. Mật khẩu hợp lệ vẫn được xử lý; nếu chính sách server yêu cầu thêm, ghi phản hồi thực tế.
- **Actual / evidence / trạng thái:** …

### REC-07 — Link đã dùng hoặc hết hạn

- **Ưu tiên:** P1. **Vai trò:** QA. **Điều kiện:** Tài khoản thử; link đã hoàn tất REC-03 hoặc link được xác nhận hết hạn; cửa sổ riêng không có phiên đăng nhập.
- **Bước:** Mở lại link đã dùng hoặc link hết hạn trong cửa sổ riêng; thử gửi mật khẩu mới nếu form cho phép.
- **Mong đợi:** Link không hợp lệ không tạo phiên recovery có thể dùng để đổi mật khẩu; không báo đổi thành công. Ghi rõ đã thử loại link nào; không thay đổi thời hạn trên hosted để tạo ca này.
- **Actual / evidence / trạng thái:** …

### REC-08 — Không có phiên recovery

- **Ưu tiên:** P1. **Vai trò:** QA. **Điều kiện:** Cửa sổ riêng, không đăng nhập và không mở link recovery.
- **Bước:** Mở trực tiếp `/dat-lai-mat-khau`, nhập mật khẩu hợp lệ và gửi.
- **Mong đợi:** Không cập nhật được mật khẩu; hiển thị lỗi thay vì thông báo thành công. Không suy ra trạng thái phiên từ việc trang hiển thị.
- **Actual / evidence / trạng thái:** …

### REC-09 — Thiếu cấu hình hoặc Auth không khả dụng

- **Ưu tiên:** P1. **Vai trò:** QA/dev. **Điều kiện:** Môi trường local/test được phép, không trỏ hosted; một lượt thiếu cấu hình Supabase, một lượt giả lập lỗi kết nối Auth.
- **Bước:** Với từng tình huống, mở trang quên mật khẩu, nhập email thử và gửi.
- **Mong đợi:** Hiển thị lỗi phù hợp; không báo rằng hướng dẫn đã được gửi. Không sửa cấu hình hosted để chạy ca.
- **Actual / evidence / trạng thái:** …

### REC-10 — Giới hạn gửi lại

- **Ưu tiên:** P2. **Vai trò:** QA. **Điều kiện:** `QA-A`; biết giới hạn thực tế của môi trường và được phép gửi thêm thư.
- **Bước:** Gửi yêu cầu rồi gửi lại trong khoảng chờ cấu hình; ghi phản hồi. Nếu phù hợp, gửi sau khoảng chờ.
- **Mong đợi:** Nếu bị giới hạn, ứng dụng hiển thị lỗi và không khẳng định thành công; sau khoảng chờ, ghi phản hồi thực tế. Không dùng số lần gửi mặc định của local để suy ra cấu hình hosted.
- **Actual / evidence / trạng thái:** …

### REC-11 — Đúng tài khoản khi đổi mật khẩu

- **Ưu tiên:** P1. **Vai trò:** QA. **Điều kiện:** `QA-A`, `QA-B` đều là tài khoản thử; có link mới của `QA-A`; phiên riêng không đăng nhập.
- **Bước:** Dùng link của `QA-A` để đổi mật khẩu `QA-A`; sau đó đăng nhập lần lượt `QA-A` bằng mật khẩu mới và `QA-B` bằng mật khẩu cũ của `QA-B`.
- **Mong đợi:** Mật khẩu mới chỉ áp dụng cho `QA-A`; `QA-B` vẫn đăng nhập bằng mật khẩu riêng. Không ghi mật khẩu hoặc token.
- **Actual / evidence / trạng thái:** …

## Tổng hợp kết quả

| Mã | Trạng thái | Actual / evidence / defect | Người chạy / ngày |
|---|---|---|---|
| REC-01 | NOT_RUN qua UI | API trả HTTP 200; người dùng báo đã nhận thư. Chưa xác nhận `QA-A` hoặc chạy qua UI. | Chưa ghi đầy đủ |
| REC-02 | NOT_RUN | | |
| REC-03 | NOT_RUN | | |
| REC-04 | NOT_RUN | | |
| REC-05 | NOT_RUN | | |
| REC-06 | NOT_RUN | | |
| REC-07 | NOT_RUN | | |
| REC-08 | NOT_RUN | | |
| REC-09 | NOT_RUN | | |
| REC-10 | NOT_RUN | | |
| REC-11 | NOT_RUN | | |

**Kết luận / reviewer / ngày:** chưa có. Với issue #25, luồng email, link, đổi mật khẩu và đăng nhập lại cần evidence thực tế hoặc blocker cụ thể được nhóm review; không lấy test fixture hoặc HTTP 200 làm bằng chứng hoàn tất.
