# Kiến trúc web và Supabase

**04/12/2026 · v0.3.**

```mermaid
flowchart LR
    Web["React + TypeScript + Vite"] --> Auth["Supabase Auth"]
    Web --> RPC["RPC kiểm tra quyền + revision"]
    RPC --> DB["PostgreSQL: bảng + transaction + unique index"]
    Web --> Read["Data API + RLS"]
    Read --> DB
    DB --> RT["Realtime Postgres Changes"]
    RT --> Web
    Web --> Files["Storage private + signed URL"]
```

Frontend có provider chung, không duy trì kho dữ liệu riêng cho người bệnh và lễ tân. Khi cấu hình Supabase, dữ liệu được đọc qua chính sách RLS và ghi qua RPC; các thay đổi nhận từ subscription dẫn tới đọc lại dữ liệu được phép xem.

## Dữ liệu

- portal_profiles: thông tin tài khoản và role tin cậy; metadata không quyết định quyền.
- portal_catalog: bác sĩ, cơ sở, dịch vụ; từng bản ghi có revision.
- portal_requests: mỗi yêu cầu thuộc một tài khoản; payload lưu trạng thái/lịch sử và có cột generated cho ràng buộc lịch.
- portal_operations: khóa thao tác/idempotency theo người thực hiện; không mở trực tiếp cho client.
- portal_entries: từng hồ sơ/thành viên/tin nhắn/lượt tiếp đón/tùy chọn có owner, loại, revision; RLS và RPC kiểm tra theo loại.

Không dùng một JSON toàn phòng khám có quyền ghi chung. JSON của từng bản ghi giữ các trường nghiệp vụ; khóa sở hữu, quan hệ với yêu cầu và các cột phục vụ ràng buộc được quản lý ở database/RPC.

## Tính nhất quán

Chốt lịch dùng unique index trên bác sĩ/ngày/giờ confirmed. Lưu yêu cầu/sự kiện/kết quả thao tác cùng transaction. Retry cùng khóa không thêm bản ghi/sự kiện; revision cũ bị từ chối.

Tiếp đón dùng khóa theo ngày và unique index để cấp số; ghi phiếu khám và hoàn tất hàng chờ trong cùng transaction. Danh mục/hồ sơ có revision. Realtime báo thay đổi, không tự hợp nhất hai bản sửa cùng lúc.

## Quyền và dịch vụ ngoài

Người bệnh xem dữ liệu thuộc tài khoản; bác sĩ xem lịch được phân công; lễ tân xử lý lịch/tiếp đón; quản trị quản lý danh mục và quyền. Chat chỉ hai bên. Tệp kết quả ở bucket private, không lưu URL công khai vĩnh viễn.

Supabase thay vai trò database/auth/realtime trong đề xuất Express + PostgreSQL ban đầu. Express hoặc Edge Functions có thể được thêm cho PayOS/AI/email cần khóa server. Các tích hợp đó hiện chưa có cấu hình hoạt động; UI không tự báo giao dịch hoặc AI thành công.

## Chế độ phát triển

Khi không có URL/key, dùng local adapter có nhãn; dữ liệu mẫu chỉ để phát triển giao diện. Nếu cấu hình thiếu/sai hoặc cloud lỗi, hiển thị lỗi thay vì trộn fixture. Đổi vai trò cục bộ chỉ là công cụ xem giao diện.

Khi đổi user cloud, provider xóa dữ liệu người trước và hủy subscription cũ. Token refresh cùng user không xóa form đang sửa. Tải lại sau reconnect để lấy trạng thái mới; người dùng phải xử lý lại quyết định khi gặp xung đột.

[Hướng dẫn thiết lập và kiểm chứng cloud](../../supabase/README.md).
