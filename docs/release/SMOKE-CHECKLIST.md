# Smoke trước báo cáo/release
Candidate 753becd identity clean/public smoke 4/4: [evidence](../implementation/evidence/release-readiness/README.md). Ca chưa chạy trên môi trường nhóm chọn vẫn NOT_RUN.

## Smoke tự động các trang công khai

Chọn URL gốc của bản cần kiểm tra, rồi chạy trong PowerShell tại thư mục gốc repository:

```powershell
$env:RELEASE_SMOKE_URL = 'https://<domain-da-chon>'
npm --prefix apps/web run smoke:release
```

Lệnh mở và reload `/dang-nhap`, `/quen-mat-khau`, `/dat-lai-mat-khau`, `/tong-quan`; kiểm tra HTTP 200, đúng origin/route, nội dung trang và lỗi JavaScript. Chỉ dùng URL gốc HTTPS (HTTP cho localhost); không đưa token vào URL. Lệnh không đăng nhập, tạo dữ liệu hoặc triển khai. Cần đối chiếu URL với SHA và môi trường trước khi dùng kết quả làm evidence; lệnh không tự xác minh SHA. Các ca S02–S12 vẫn cần kiểm tra tương ứng, bao gồm role, Storage, Realtime và recovery thực tế.

Ngày 18/12/2026: chạy 4/4 ca đạt trên Vite local ở chế độ fixture; đây là kiểm tra công cụ, không phải smoke bản bàn giao. Một ca `/dang-nhap` trên `https://chuyende3-nguyeniah2810-9057s-projects.vercel.app` bị chuyển sang đăng nhập Vercel khi truy cập ẩn danh; chưa kiểm tra được ứng dụng tại URL đó và chưa xác nhận URL/SHA này cho release. Chạy lại trên URL được chọn với quyền truy cập phù hợp.

| ID | Thử trên môi trường mục tiêu | Mong đợi | Actual |
|---|---|---|---|
| S01 | Mở/reload deep link | Không 404/JS crash, đúng build | PASS phạm vi 4 route public candidate 753becd; chưa gồm deep link authenticated |
| S02 | Login/logout, đổi user | Đúng role, không lẫn dữ liệu | NOT_RUN |
| S03 | URL doctor/member sai | Yêu cầu chọn lại, không tự đổi người | NOT_RUN |
| S04 | Chọn slot đang nhận rồi gửi | Một pending, chưa giữ chỗ | NOT_RUN |
| S05 | Hai tài khoản đề nghị/phản hồi/chốt | Accepted chưa confirmed; đúng quyền | NOT_RUN |
| S06 | Chốt cùng slot/stale | Một thành công; lỗi rõ, không ghi đè | NOT_RUN |
| S07 | Phiếu/tiếp đón | Confirmed hôm nay, không tiếp đón lặp | NOT_RUN |
| S08 | Doctor ghi, patient đọc tệp | Đúng phân công; người khác/lễ tân bị chặn | NOT_RUN |
| S09 | Gia đình/nhật ký ngày sai/rỗng/tương lai | UI/server từ chối, không ghi thành công | NOT_RUN |
| S10 | Chat hai bên/reconnect | Tin thật, không lộ bên thứ ba | NOT_RUN |
| S11 | Recovery hộp thư được phép | Thư đến → link → đổi → login, không chỉ HTTP 200 | NOT_RUN |
| S12 | 375/768/1440 và bàn phím | Action dùng được, không tràn toàn trang | NOT_RUN |

Ngày tiếp đón phải là hôm nay theo Việt Nam và thuộc lịch cơ sở hợp lệ. Không có slot phù hợp thì BLOCKED hoặc trình bày bằng chứng đã ghi có nhãn; không đổi đồng hồ/nới rule để demo.

## Lượt kiểm public mới
[Evidence](../implementation/evidence/task-progress/public-smoke.json) ghi 4 trang/reload đạt trên candidate đã biết, không đăng nhập và không chọn môi trường thay nhóm. Đây là nguồn lịch sử trước PR #65. [Evidence hiện hành](../implementation/evidence/release-readiness/README.md) đã xác minh SHA/clean candidate. S02–S12 không tự đổi PASS; Storage API không thay toàn bộ UI S08, SUBSCRIBED không thay event S10.
