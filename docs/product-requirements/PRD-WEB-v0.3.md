# Healthcare Portal — phạm vi web v0.3

**04/12/2026 · Cập nhật theo yêu cầu trực tiếp của người phụ trách.**

Sản phẩm phục vụ bài cuối kỳ, mở rộng thành cổng chăm sóc sức khỏe web theo hướng [MediCare Plus](https://github.com/nguyenthaison2408/medicare-plus), dùng React/Vite và Supabase cho dữ liệu dùng chung/realtime. Bản v0.2 mô tả demo đặt lịch một người/một tab là đường cơ sở lịch sử; các giới hạn đó không còn là mục tiêu kiến trúc của sản phẩm mới.

## Đối tượng và giá trị dự kiến

Người bệnh đặt và theo dõi lịch, quản lý người thân, đọc phiếu khám/kết quả, theo dõi thuốc và trao đổi. Lễ tân xử lý yêu cầu, kiểm tra lịch, tiếp đón. Bác sĩ xem lịch được phân công và ghi hồ sơ. Quản trị quản lý danh mục và quyền.

Đây là mục tiêu sản phẩm dự kiến theo phạm vi học phần; chưa có nghiên cứu người thật chứng minh nhu cầu hoặc hiệu quả.

## Phạm vi frontend đã triển khai

Các nhóm màn và thao tác được liệt kê trong [FRONTEND-SCREEN-MAP.md](../implementation/FRONTEND-SCREEN-MAP.md), gồm Auth, người bệnh, lễ tân, bác sĩ, quản trị và trạng thái lỗi/trống/không có quyền. Các thành phần được tái sử dụng và route tải theo nhóm màn.

## Quy tắc kế thừa và bổ sung

- Gửi yêu cầu chưa giữ chỗ; đồng ý đổi giờ chưa xác nhận. Chỉ confirmed mới có giờ chốt.
- Giữ requestedTime; proposalId mới cho mỗi vòng; revision/operationId phát hiện xung đột và retry.
- Database bảo vệ mỗi slot confirmed bằng unique index; pending/proposal không giữ chỗ.
- Mọi thay đổi booking và sự kiện lưu trong một transaction.
- Hủy có lý do, giữ lịch sử và giải phóng slot confirmed. Yêu cầu đã qua ngày, đã tiếp đón hoặc đã có phiếu khám không hủy qua luồng này.
- Hồ sơ gia đình gắn bằng patientProfileId thuộc đúng tài khoản; không dùng tên làm khóa liên kết.
- Tiếp đón chỉ khi confirmed và đúng ngày khám; số thứ tự được database cấp, không tin số client gửi.
- Bác sĩ chỉ xem lịch được phân công. Phiếu khám cần đã gọi vào khám; lưu phiếu và hoàn tất hàng chờ trong cùng transaction.
- Kết quả xét nghiệm dùng Storage private; upload do bác sĩ/quản trị, quyền đọc theo hồ sơ.
- Người bệnh chỉ đọc dữ liệu của mình; chat chỉ người gửi/nhận. Danh mục và đánh giá được công bố theo chính sách.
- Cấp vai trò qua quản trị; đăng ký không tự cấp staff/admin từ metadata.
- Danh mục thay đổi bằng revision; bác sĩ tạm dừng không nhận lượt đặt mới.
- Lựa chọn thanh toán tại cơ sở luôn unpaid; chưa có xác nhận giao dịch online.
- Thay đổi realtime chỉ được hiển thị trong phạm vi RLS; realtime không thay thế kiểm tra xung đột.
- Lỗi cloud không tự trộn dữ liệu mẫu. Đăng xuất/đổi tài khoản xóa dữ liệu người trước khỏi state.

## Backend và trạng thái triển khai

Đã có Supabase client, năm migration, seed danh mục và RPC bảo vệ thao tác. Chưa có project Supabase của nhóm, nên chưa áp dụng migration vào hosted database hoặc kiểm chứng đồng bộ giữa thiết bị.

Kiến trúc chính dùng Supabase Auth/Data API/RPC/PostgreSQL/RLS/Storage/Realtime. Express/Edge Functions dành cho tích hợp ngoài cần khóa server ở giai đoạn sau; không có yêu cầu dựng thêm một database PostgreSQL riêng.

## Những phần vẫn còn mở

Kết nối/kiểm chứng cloud, UAT, kiểm thử nhiều người ghi cạnh tranh thật, email Auth thực nhận, deploy URL, cấu hình thông tin bác sĩ/cơ sở được xác nhận. AI y tế, thanh toán online, camera QR, gọi video, eKYC/BHYT tích hợp và push chưa được triển khai như dịch vụ hoạt động.

Nhóm cần đối chiếu phạm vi này với tiêu chí chấm bài và thời gian thực tế. Không tự đánh dấu mọi story/AC cũ Done bằng số màn hình hoặc số test đã chạy.
