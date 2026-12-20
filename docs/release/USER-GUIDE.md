# Hướng dẫn sử dụng Healthcare Portal
## Trước khi bắt đầu
Mở URL nhóm cung cấp hoặc Vite theo README. Nếu chưa cấu hình cloud, banner và role switch chỉ là xem giao diện; local không tự tải lên cloud. Với cloud, đăng nhập Auth bằng tài khoản được cấp; quyền do database kiểm tra. Không chia sẻ password hoặc đưa dữ liệu bệnh thật vào QA.
## Người bệnh
1. Đăng ký/đăng nhập. Recovery: gửi yêu cầu, mở thư thật và đổi mật khẩu; chưa nhận thì kiểm tra spam/liên hệ người vận hành. Luồng thư chưa có bằng chứng hoàn tất; thông báo nhận yêu cầu không chứng minh đã khôi phục.
2. **Bác sĩ** (/bac-si): tìm/lọc, xem thông tin và phí tham khảo.
3. **Đặt lịch** (/dat-lich): chọn bác sĩ đang nhận, ngày/giờ hợp lệ. Chọn tự đặt hoặc người thân đã lưu; liên hệ và người khám tách riêng. Doctor/member không hợp lệ phải chọn lại.
4. Kiểm tra rồi gửi: mã **pending** là yêu cầu chờ, chưa giữ chỗ. Retry cần đọc lại kết quả, tránh tạo lượt mới khi chưa rõ.
5. **Lịch hẹn** (/lich-hen): đọc đề nghị và đồng ý/từ chối. Đồng ý vẫn chờ lễ tân; chỉ **confirmed** mới là giờ đã chốt.
6. **Phiếu hẹn** (/phieu-hen/:id): xem/tải QR đúng lịch. Hủy cần lý do và còn được phép; đã tiếp đón/khám không hủy.
7. **Gia đình** (/gia-dinh): thêm hồ sơ với ngày sinh chuẩn không tương lai; đặt hộ theo ID, xóa cần xác nhận. **Hồ sơ / Kết quả** (/ho-so-y-te, /ket-qua): chỉ đọc thuộc quyền; tệp có thật mở qua URL có hạn.
8. **Tủ thuốc / Nhật ký** (/tu-thuoc, /nhat-ky-thuoc): ghi theo đơn đã được kê; ngày nhật ký chuẩn, không tương lai. Số đếm không chứng minh hiệu quả điều trị.
9. **Tin nhắn / Thông báo / Tài khoản** (/tin-nhan, /thong-bao, /tai-khoan): trao đổi riêng, đọc sự kiện trong ứng dụng và sửa liên hệ; form không cấp role cao hơn.
## Lễ tân
1. Login role lễ tân, mở **Lịch hẹn** (/quan-ly/lich-hen), tìm mã/tên/liên hệ và lọc trạng thái.
2. Mở đúng request, đối chiếu ngày/người khám/người đặt. Chốt khi còn slot; đề nghị đổi giờ có lý do và chờ phản hồi. Accepted chưa confirmed.
3. Stale/conflict: đọc dữ liệu mới trước hành động; không tự chốt giờ khác.
4. **Tiếp đón** (/quan-ly/tiep-don): nhập mã hoặc thiết bị QR dạng bàn phím cho lịch confirmed đúng ngày. Server cấp số; không tiếp đón lặp. Camera QR chưa tích hợp.
5. Gọi khám theo trạng thái hợp lệ. Lễ tân không đọc nội dung lâm sàng/tệp riêng tư.
## Bác sĩ
1. **Lịch khám** (/chuyen-mon/lich-kham): tài khoản phải liên kết doctor, chỉ xem lượt được phân công.
2. Mở đúng requestId/người khám và lượt đã bắt đầu khám.
3. **Hồ sơ** (/chuyen-mon/ho-so): ghi phiếu/đơn theo công việc chuyên môn, đủ trường bắt buộc, lưu đúng lượt; không đổi liên kết phiếu sang người khác.
4. Đính kèm PDF/PNG/JPEG tối đa 2 MiB; chỉ hoàn tất khi lưu thành công. File private, không chia sẻ URL ngoài phạm vi được phép.
5. Trao đổi với đúng người bệnh; không có phản hồi AI tự sinh.
## Quản trị
1. Login tài khoản admin được cấp, vào **Quản lý** (/quan-ly).
2. Quản lý danh mục: bác sĩ/cơ sở/dịch vụ, lịch làm việc, giờ chặn, trạng thái nhận; doctor cần tài khoản doctor hợp lệ. Tạm dừng giữ lịch sử.
3. Cấp/thu role qua màn tài khoản: mặc định patient, chỉ admin thay đổi, không hạ admin cuối cùng. Gặp stale phải tải lại.
4. Duyệt/ẩn đánh giá; dữ liệu mẫu không là lời chứng khách hàng.
5. Báo cáo từ số đếm thực trong môi trường; QA không phải vận hành thật, phí không là doanh thu.
## Xử lý lỗi và hỗ trợ
Mạng/ghi lỗi: đọc thông báo, giữ nội dung cần thiết và đọc lại dữ liệu trước retry; im lặng không là thành công. Sai quyền/không tìm thấy: kiểm tra mã/tài khoản, không mượn quyền. Upload lỗi: kiểm tra loại/kích thước.
Báo bug kèm role, route, bước, expected/actual, SHA/URL và ảnh đã che dữ liệu; không gửi password/token.
## Giới hạn
Thanh toán tại cơ sở mới ghi unpaid; chưa có cổng online, AI y tế, push/email nhắc lịch, camera QR, video/eKYC/BHYT hoặc PDF ký số. Chưa xác nhận phù hợp vận hành lâm sàng thực tế.


## Khi kết quả tải tệp chưa rõ
Nếu mất phản hồi sau tải tệp, dùng **Kiểm tra lại tệp**. Có thể **Đóng và giữ tệp**; mở lại khu vực hồ sơ trong cùng tab để tiếp tục đối chiếu. Tham chiếu khôi phục tách theo tài khoản và còn qua reload của tab, không phải cam kết lưu sau khi đóng tab/trình duyệt.
Chưa xác nhận được lưu thì không tải thêm bản sao. Nếu kiểm tra vẫn chưa thấy kết quả, ghi mã yêu cầu và nhờ quản trị đối chiếu tệp/giao dịch; hệ thống giữ tệp thay vì xóa khi chưa rõ giao dịch đã hoàn tất hay chưa.
