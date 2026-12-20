# SPR-06 — Kiểm chứng khôi phục mật khẩu qua email

Issue: [#25](https://github.com/icurff/chuyende3/issues/25) · Phụ thuộc: [#23](https://github.com/icurff/chuyende3/issues/23)

**Trạng thái: chưa kiểm chứng trọn luồng; cần xác nhận tài khoản thử.** Người dùng đã báo nhận email; link, đổi mật khẩu và đăng nhập lại chưa được kiểm tra. Xem [bộ test case cho QA](../../uat/SPR-06-TEST-CASES.md).

## Kết quả kiểm tra ngày 18/12/2026

- Source local: branch `spr06-verify-email`, commit `98f8462554e785bb0fe7b1e08469bfe38f18790a`. Chưa xác nhận commit này tương ứng URL UAT.
- `supabase config diff` chỉ đọc cấu hình project đang liên kết `dqtmyvhmziiqctrqgtmg` (CLI báo môi trường production). Site URL hiện là `https://chuyende3-nguyeniah2810-9057s-projects.vercel.app/`. Redirect cho phép domain này và các domain preview khớp mẫu `chuyende3-*-nguyeniah2810-9057s-projects.vercel.app`, bao gồm đường dẫn bên dưới. Cần đối chiếu URL thực tế do nhóm chọn ở #23; không suy ra các domain khác được phép.
- Cấu hình Auth hosted có xác nhận email bật; khoảng chờ tối thiểu gửi lại email là một phút. Kiểm tra này chưa xác nhận nhà cung cấp SMTP, trạng thái gửi thư hoặc nội dung template hosted. `supabase/config.jsonc` là cấu hình local và khác hosted, không dùng làm bằng chứng cấu hình hosted.
- Theo source, `/quen-mat-khau` gọi `resetPasswordForEmail` với redirect về cùng origin tại `/dat-lai-mat-khau`; trang reset gọi `updateUser` và đăng xuất sau khi đổi. Client bật `detectSessionInUrl`. Đây là kiểm tra mã, chưa chứng minh link thực tế hoạt động.
- Playwright desktop: kịch bản `patient pages, detail pages and auth screens render without errors or overflow` đạt (1/1). Test chạy với Supabase bị tắt, chỉ kiểm tra trang hiển thị; không kiểm tra gửi thư, link hay đổi mật khẩu. Docker daemon không kết nối được nên chưa chạy Supabase local.
- Dịch vụ hộp thư thử qua API không kết nối được; chưa tạo hộp thư hay tài khoản trên hosted. Sau đó người dùng cung cấp một địa chỉ Gmail để kiểm tra: ngày 18/12, một yêu cầu recovery tới địa chỉ này được Auth trả HTTP 200 với redirect về Site URL ở trên. Người dùng xác nhận đã nhận thư; chưa xác nhận địa chỉ đó là tài khoản thử và chưa kiểm tra link hay đổi mật khẩu. HTTP 200 không xác nhận địa chỉ tồn tại trong Auth.
- Truy cập ẩn danh URL `/quen-mat-khau` trên Site URL ở trên dẫn đến trang đăng nhập Vercel. Chưa xác nhận người thử có quyền truy cập hoặc URL này là môi trường UAT được chọn.
- Bằng chứng cũ ngày 09/12 chỉ ghi API nhận yêu cầu HTTP 200; không xác nhận thư đến, mở link hay đổi mật khẩu. Xem [kết quả kiểm thử trước](../evidence/2026-12-09/full-audit-fix-verification/index.html). Không coi HTTP 200 là pass.
- #23 hiện hiển thị đã đóng, nhưng phần mô tả còn yêu cầu chốt URL/SHA UAT; comment dẫn đến phiếu dự thảo PR #56 chưa merge/review. Cần xác nhận trực tiếp phiếu môi trường được nhóm chấp nhận trước khi dùng làm căn cứ.

## Chuẩn bị trước khi chạy thật

1. QA và người phụ trách xác nhận URL, commit/deployment, project Supabase và trình duyệt thực tế; đối chiếu URL với Site URL/redirect ở trên. Ghi khác biệt hoặc chặn truy cập nếu có.
2. Dùng tài khoản **chỉ dành cho thử nghiệm** gắn với hộp thư mà người thực hiện được phép truy cập. Xác định trước cách quản lý hoặc dọn tài khoản sau thử; không đổi mật khẩu tài khoản cá nhân đang dùng. Không ghi mật khẩu, token, toàn bộ link hoặc nội dung thư chứa thông tin nhạy cảm vào Git.
3. Người có quyền kiểm tra Auth đối chiếu SMTP/provider và template recovery trên đúng project, xem link đưa về domain UAT mong muốn. Ghi trạng thái và bằng chứng đã che thông tin nhạy cảm; không tự suy ra từ cấu hình local.

## Kịch bản và kết quả thực tế

Điền khi thực hiện; mọi ô hiện để **chưa chạy**. Nếu không thực hiện được một bước, ghi blocker cụ thể và giữ các bước phụ thuộc là chưa chạy.

| Bước | Kết quả cần quan sát | Actual / bằng chứng |
|---|---|---|
| 1. Mở trang quên mật khẩu trên URL đã chọn, nhập email tài khoản thử và gửi một yêu cầu | Giao diện phản hồi phù hợp; không coi phản hồi thành công là chứng minh thư đến | Chưa chạy qua UI; API trả HTTP 200 ngày 18/12 |
| 2. Kiểm tra inbox/spam của hộp thư được phép | Nhận được thư recovery; ghi thời điểm và domain đích sau khi che thông tin nhạy cảm | Người dùng xác nhận nhận thư ngày 18/12; thời điểm và domain link chưa ghi |
| 3. Mở link trong thư | Link còn hiệu lực, chuyển tới `/dat-lai-mat-khau` trên domain UAT đúng, trang sử dụng được | Chưa chạy |
| 4. Đặt mật khẩu mới cho tài khoản thử | Ứng dụng báo cập nhật thành công | Chưa chạy |
| 5. Đăng nhập lại bằng mật khẩu mới | Vào đúng tài khoản thử; ghi kết quả, không ghi mật khẩu | Chưa chạy |
| 6. Kiểm tra lại link đã dùng hoặc hết hạn nếu phù hợp | Không thể hoàn tất recovery bằng link không còn hợp lệ; ghi chính xác trường hợp đã thử | Chưa chạy |

Môi trường/URL/SHA UAT: **chưa xác nhận**. Người chạy, thời gian thực tế, mã tài khoản thử ẩn danh, trình duyệt: **chưa ghi**. SMTP/template: **chưa kiểm tra**. Người dùng báo đã nhận thư; link/đổi mật khẩu/login: **chưa kiểm tra**. Reviewer và quyết định: **chưa có**.

Nếu phát hiện lỗi, ghi bước tái hiện, actual, expected, môi trường và evidence đã che; sửa trong thay đổi riêng phù hợp rồi chạy lại các bước liên quan. Chỉ đóng issue sau khi có evidence hoặc blocker được nhóm review theo tiêu chí issue.
