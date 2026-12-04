# Screen map — Healthcare Portal Web v0.3

**04/12/2026.** Các đường dẫn dưới đây là màn React đã triển khai. Màn có thao tác lưu dùng provider chung; khi có Supabase sẽ gọi RPC/RLS. Mã đã có không đồng nghĩa dịch vụ cloud đã được cấu hình hoặc nghiệm thu.

## Người bệnh và trang công khai

| Màn / đường dẫn | Nội dung và thao tác |
|---|---|
| /tong-quan | Dashboard, lịch gần nhất, lối tắt, chuyên khoa, bác sĩ, gia đình/thuốc |
| /bac-si | Tìm tên/chuyên khoa, lọc, lưu/bỏ lưu bác sĩ |
| /bac-si/:id | Giới thiệu, phí, lịch, cơ sở, đánh giá và đặt lịch |
| /co-so-y-te | Tìm cơ sở |
| /co-so-y-te/:id | Thông tin cơ sở và bác sĩ liên quan |
| /dich-vu | Dịch vụ, phí tham khảo, chuyển chọn bác sĩ theo chuyên khoa |
| /dat-lich | Chọn bác sĩ/ngày/giờ, người khám, người thân theo ID, thông tin liên hệ |
| /lich-hen | Đang theo dõi/đã có phiếu khám/đã hủy; hủy có lý do khi còn hợp lệ |
| /lich-hen/:id | Chi tiết, trạng thái, lịch sử, phản hồi đúng vòng đổi giờ |
| /phieu-hen/:id | QR thật từ mã yêu cầu, tải PNG; chỉ có khi confirmed |
| /thanh-toan/:id | Xem phí, lưu lựa chọn tại cơ sở dưới trạng thái unpaid |
| /ho-so-y-te | Tìm phiếu khám |
| /ho-so-y-te/:id | Lý do khám, nhận định, hướng dẫn và xuất bản text |
| /don-thuoc/:id | Đơn thuốc do bác sĩ lưu cùng phiếu khám |
| /ket-qua | Xem kết quả, mở tệp được cấp quyền |
| /gia-dinh | Thêm/sửa/xóa hồ sơ thành viên, đặt lịch cho thành viên |
| /gia-dinh/:id | Thông tin và phiếu khám gắn patientProfileId |
| /tu-thuoc | Thêm/sửa/xóa thông tin thuốc theo đơn |
| /nhat-ky-thuoc | Chọn ngày, ghi nhận/bỏ ghi nhận đã sử dụng |
| /tin-nhan | Chọn hội thoại, gửi/đọc tin hai chiều; không sinh câu trả lời giả |
| /thong-bao | Lịch sử cập nhật yêu cầu; đánh dấu đã đọc |
| /tai-khoan | Sửa thông tin tài khoản |
| /cai-dat | Tùy chọn thông báo, trạng thái Supabase, công cụ xem vai trò cục bộ |
| /ho-tro | FAQ có tìm kiếm, liên kết tới luồng liên quan |
| /tro-ly | Tìm trong hướng dẫn; ghi rõ chưa tích hợp AI y tế |

## Auth

| Đường dẫn | Thao tác |
|---|---|
| /dang-nhap | Email/mật khẩu qua Supabase Auth |
| /dang-ky | Tạo tài khoản patient; xác nhận email theo cấu hình Auth |
| /quen-mat-khau | Gửi yêu cầu khôi phục qua Supabase |
| /dat-lai-mat-khau | Đặt mật khẩu trong phiên được Auth cấp |

Khi chưa cấu hình Supabase, form báo cần kết nối, không báo đã đăng nhập/gửi email thành công.

## Lễ tân và quản trị vận hành

| Đường dẫn | Nội dung và thao tác |
|---|---|
| /quan-ly | Tổng quan từ dữ liệu hiện có, số đếm và phân bố trạng thái |
| /quan-ly/lich-hen | Tìm/lọc/đếm yêu cầu theo keyword và trạng thái |
| /quan-ly/lich-hen/:id | Đề nghị giờ mới, xác nhận đúng giờ, lịch sử và xử lý hết chỗ |
| /quan-ly/lich-kham | Chọn ngày/bác sĩ, lịch theo thời gian |
| /quan-ly/tiep-don | Nhập nội dung QR, kiểm tra đúng ngày, cấp số và gọi vào khám |
| /quan-ly/benh-nhan | Người bệnh theo từng mã yêu cầu |
| /quan-ly/benh-nhan/:id | Thông tin đúng yêu cầu, không gộp bằng tên |

## Bác sĩ

| Đường dẫn | Nội dung và thao tác |
|---|---|
| /chuyen-mon | Tổng quan trong phạm vi được phân công |
| /chuyen-mon/lich-kham | Lịch của bác sĩ theo ngày |
| /chuyen-mon/benh-nhan | Danh sách đúng lịch được phép xem |
| /chuyen-mon/benh-nhan/:id | Thông tin theo yêu cầu cụ thể |
| /chuyen-mon/ho-so | Tạo/sửa phiếu khám, đơn thuốc; thêm kết quả PDF/PNG/JPG |

Phiếu khám chỉ lưu sau khi người bệnh được tiếp đón và bắt đầu khám. Người bệnh đọc kết quả; không sửa nội dung chuyên môn.

## Quản trị riêng

| Đường dẫn | Nội dung và thao tác |
|---|---|
| /quan-ly/bac-si | Thêm/sửa/tạm dừng bác sĩ, phí, lịch, ngày/giờ ngừng nhận, liên kết tài khoản doctor |
| /quan-ly/dich-vu | Thêm/sửa/tạm dừng dịch vụ |
| /quan-ly/co-so | Thêm/sửa/tạm dừng cơ sở |
| /quan-ly/danh-gia | Công bố/ẩn đánh giá |
| /quan-ly/thong-ke | Số liệu từ dữ liệu hiện có; chưa báo doanh thu |
| /quan-ly/tai-khoan | Danh sách tài khoản, cấp quyền, bảo vệ quản trị viên cuối cùng |

Các route /tra-cuu, /yeu-cau/:id, /tiep-nhan và /tiep-nhan/:id giữ tương thích liên kết trước. Chúng không được đếm là nhóm chức năng mới.

## Ranh giới còn cần hoàn thành

- Tạo project, áp dụng migration và kiểm tra Auth/RLS/Realtime/Storage trên hosted Supabase.
- Cổng thanh toán, gửi email phiếu hẹn, push notification và AI y tế cần dịch vụ ngoài; UI hiện không giả lập thành công.
- QR đã tạo bằng thư viện thật; camera browser chưa tích hợp. Tiếp đón dùng mã/máy quét dạng bàn phím.
- Tệp kết quả hỗ trợ tối đa 2MB PDF/PNG/JPG; bản xuất phiếu khám là text, chưa phải PDF theo mẫu cơ sở.
- Chưa có bằng chứng UAT/nghiên cứu người dùng thật hoặc nghiệm thu toàn bộ yêu cầu của học phần.
