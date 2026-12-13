# An Tâm Healthcare Portal

Project web cho bài cuối kỳ môn **Quản lý dự án với Agile/Scrum**. Frontend React + TypeScript + Vite; backend dùng **Supabase Auth, PostgreSQL/RLS, RPC, Storage và Realtime**.

Sản phẩm web phát triển theo hướng chức năng của [MediCare Plus](https://github.com/nguyenthaison2408/medicare-plus). Nhóm học phần có 9 người; kế hoạch triển khai hiện tại gồm **3 thành viên phát triển + người phụ trách QA/sửa lỗi**.

## Hồ sơ học phần

[Bộ bàn giao theo 36 đầu ra](docs/course/README.md) · [Skills Kit bốn vai trò](docs/ai-skills/README.md) · [Slide và báo cáo](docs/showcase/README.md) · [Release và hướng dẫn sử dụng](docs/release/README.md).

## Xem và chạy sản phẩm

- [Lộ trình các bước của project](docs/PROJECT-ROADMAP.md).
- [Bảng Scrum trên GitHub Projects](https://github.com/users/nguyenthaison2408/projects/2/views/2), có quyền cho bốn tài khoản.
- [Phân công 15 Backlog cho ba thành viên](docs/agile/ASSIGNMENTS.md).
- [Bảng nhận việc chi tiết cho ba thành viên](docs/team/TASK-TRACKER.md).
- [Gallery giao diện web mới](docs/implementation/PRODUCT-GALLERY.md).
- [Danh sách màn hình và thao tác](docs/implementation/FRONTEND-SCREEN-MAP.md).
- [Kết nối Supabase để dùng chung nhiều tài khoản](supabase/README.md).
- [Phân công hiện hành](docs/team/VIBE-CODING-WEB-SUPABASE.md).
- [Phạm vi và yêu cầu sản phẩm](docs/product-requirements/PRD.md).

Cần Node.js 22.12 trở lên. Chạy từ gốc repository:

```powershell
npm run setup
npm run dev
```

Mở URL Vite in trong terminal, mặc định http://127.0.0.1:5173. Giữ terminal chạy khi xem ứng dụng.

Supabase hosted đã có bằng chứng Auth/RPC/RLS/Storage và các luồng QA tại [hiện trạng](docs/course/CURRENT-STATE.md). Khi chưa có cấu hình, giao diện dùng dữ liệu phát triển cục bộ và hiển thị trạng thái này. Chuyển vai trò tại **Cài đặt → Xem giao diện theo vai trò** để thử các khu vực. Đây không phải đăng nhập hoặc phân quyền thật.

Sau khi cấu hình Supabase, tài khoản đăng nhập qua Auth, quyền kiểm tra tại database và thay đổi cập nhật qua Realtime. Dữ liệu cục bộ không tự tải lên cloud. Chi tiết tại [supabase/README.md](supabase/README.md).

## Chức năng theo vai trò

| Vai trò | Khu vực |
|---|---|
| Người bệnh | Tổng quan; bác sĩ/cơ sở/dịch vụ; đặt, đổi, hủy và theo dõi lịch; phiếu QR; hồ sơ gia đình; phiếu khám/đơn thuốc/kết quả; tủ thuốc/nhật ký; chat; thông báo; tài khoản |
| Lễ tân | Tổng quan; tìm/lọc/xử lý yêu cầu; lịch làm việc; tiếp đón bằng mã QR; hàng chờ; thông tin người bệnh theo yêu cầu |
| Bác sĩ | Lịch được phân công; người bệnh; phiếu khám/đơn thuốc; kết quả đính kèm; hội thoại riêng |
| Quản trị | Hoạt động cơ sở; danh mục bác sĩ/dịch vụ/cơ sở; duyệt đánh giá; báo cáo từ dữ liệu hiện có; tài khoản/phân quyền |

Thanh toán tại cơ sở được ghi dưới dạng **phương thức chưa thu tiền**. Cổng thanh toán trực tuyến, gửi email/push lịch hẹn, AI y tế và camera quét QR chưa được cấu hình/tích hợp. Giao diện hỗ trợ hiện tìm trong hướng dẫn hệ thống.

## Kiểm tra

```powershell
npm run build
npm test
npm run test:db
npm run test:e2e
```

Unit test dùng Vitest; SQL/RLS dùng PostgreSQL cục bộ PGlite với ngữ cảnh Auth/Storage kiểm thử; browser test dùng Playwright/Chrome ở 1440/768/375px. Xem [báo cáo gần nhất](docs/implementation/evidence/2026-12-09/round-02-fix-verification/index.html). Local và hosted được ghi riêng; recovery email trọn luồng còn chưa xác nhận. Kết quả lịch sử không thay UAT hoặc nghiệm thu từng AC.

## Cấu trúc repository

```text
apps/web/                       # Ứng dụng React đang phát triển
supabase/
  migrations/                   # Schema, RLS, RPC, Storage, Realtime, quản trị quyền
  seed.sql                      # Danh mục khởi tạo, không tạo dữ liệu bệnh án
  README.md                     # Các bước kết nối project thật
docs/
  implementation/               # Screen map, kiến trúc, gallery, bằng chứng
  product-requirements/         # PRD v0.3 và hồ sơ yêu cầu trước đó
  design-prototype/             # Design web v2 và tài nguyên Stitch trước đó
  research-discovery/           # Nguồn, giả định và kế hoạch kiểm chứng
  team/                         # Phân công hiện hành và lịch sử
prototype/                      # HTML tham chiếu giai đoạn thiết kế trước
.agents/skills/                 # Skills nhóm đã tìm hiểu
```

Có thể tra cứu bản nguồn tài liệu tại [archive](docs/archive/README.md) và Git. [Bản đồ project](docs/PROJECT-MAP.md) giúp tra vị trí file cũ. Không dùng số ca kiểm thử hoặc kết quả của dự án tham khảo để nghiệm thu dự án này.

Nhóm chưa có phỏng vấn người dùng thật được xác minh; phần nghiên cứu vẫn cần bổ sung. Dùng dữ liệu giả cho phát triển và kiểm tra; khóa bí mật, biến môi trường thật, dữ liệu bệnh nhân hoặc bản ghi nghiên cứu thô không đưa lên GitHub.
