# Nghiệm thu giao diện và prototype — 01/12/2026

## Kết luận trong phạm vi học phần

Đã hoàn thiện phạm vi prototype lịch hẹn hiện tại: 6 màn desktop, 6 màn mobile và 1 bảng thành phần/trạng thái; đã sửa các lỗi tìm được qua những ca kiểm tra dưới đây. Bản demo local có thể dùng để trình bày. Đây không phải kết luận sản phẩm đã có backend hoặc nhu cầu thị trường đã được xác nhận.

Project gốc: [Cổng Đặt Lịch Khám Agile](https://stitch.google.com/projects/17731225245642953956). Skill áp dụng: `stitch::generate-design`, nguồn `C:/Users/ACER/.codex/skills/generate-design/SKILL.md`. Đã sửa trực tiếp trên project qua Opera GX, giữ Design System hiện có. Phiên này không có Stitch MCP.

## Các lỗi được sửa thêm sau lượt kiểm tra trước

- Kết quả gửi đọc đúng trạng thái thực; xem lại lịch đã xác nhận hiển thị giờ đã chốt.
- Mở nhầm trang xác nhận với yêu cầu pending hiển thị “Chưa được xác nhận”, không tự chuyển trạng thái.
- Không tự dựng đề nghị 10:30 khi chưa có giờ đề nghị.
- Mã yêu cầu không tồn tại hoặc mã active hết hiệu lực hiển thị lỗi riêng; không tự lấy bản ghi đầu tiên hoặc dữ liệu mẫu của người khác.
- Bộ nhớ lỗi JSON/sai schema có trạng thái khôi phục riêng; thông tin cũ được ẩn. Danh sách không âm thầm thay dữ liệu hỏng bằng dữ liệu mẫu.
- Mỗi lần gửi tạo mã mới, không ghi đè yêu cầu cùng tên hoặc làm mất lịch đã xác nhận.
- Nội dung nhập được hiển thị dưới dạng văn bản; không chèn thành HTML trong timeline.
- Nội dung mô phỏng không hứa gửi SMS/thông báo thật.

Các sửa trước vẫn được giữ: dữ liệu xuyên màn hình, xóa giờ cũ khi đổi bác sĩ/ngày, truyền đúng giờ đề nghị, chốt giờ cũ khi từ chối/giờ mới khi đồng ý, khóa thao tác theo trạng thái, lỗi/thử lại, ngữ nghĩa form mobile và focus trap/inert của ba hộp thoại.

## Bằng chứng cuối

Nguồn kiểm tra: ZIP cuối tải từ Stitch, `stitch_c_ng_t_l_ch_kh_m_agile (7).zip`. Giữ nguyên tại [stitch-source.zip](../evidence/2026-12-01/completed/stitch-source.zip).

| Kiểm tra | Kết quả |
|---|---|
| Luồng desktop/mobile, dữ liệu và đổi lịch | 24/24 đạt — [flow-results.json](../evidence/2026-12-01/completed/flow-results.json) |
| Trạng thái lỗi, tìm kiếm và bàn phím hộp thoại | 18/18 đạt — [state-results.json](../evidence/2026-12-01/completed/state-results.json) |
| Mã không tồn tại, activeId hết hiệu lực, dữ liệu lưu hỏng, trạng thái và gửi nhiều yêu cầu | 27/27 đạt — [edge-results.json](../evidence/2026-12-01/completed/edge-results.json) |
| Bản demo với server tĩnh thật, thao tác click/nhập bàn phím và CSS từ nguồn | 4 kiểm tra luồng đạt; 13/13 màn trả HTTP 200 và không tràn ngang — [prototype-results.json](../evidence/2026-12-01/completed/prototype-results.json) |
| Cú pháp JavaScript nội tuyến | 26 khối qua `node --check`, không lỗi cú pháp |
| Đường dẫn bản demo | 13 màn được ánh xạ; không còn href tương đối tĩnh trỏ tới file thiếu |

Tổng 69 ca kiểm tra hành vi/trạng thái/bàn phím trong ba nhóm đầu. Kiểm tra riêng trên bản đóng gói dùng click thật: đặt lịch desktop → kết quả chờ → nhân viên đề nghị 13:30 → đồng ý → nhân viên xác nhận; đặt lịch mobile → kết quả chờ. Kiểm tra bố cục dùng CSS thực, mobile 375px và desktop/state sheet 1440px. Không ghi nhận pageerror trong các lượt kiểm tra cuối. Đây là kiểm thử kỹ thuật, không phải kết quả phỏng vấn hay khảo sát người dùng.

## Mở demo cho nhóm

Mở [Mo-Demo.cmd](../../../prototype/Mo-Demo.cmd) trong thư mục `prototype`, hoặc làm theo [hướng dẫn](../../../prototype/README.md). Chương trình mở Opera GX tại địa chỉ localhost và phục vụ các trang cùng origin để giữ trạng thái mô phỏng.

Bản HTML được sao chép nguyên nội dung từ ZIP, chỉ đặt lại thư mục đúng đường dẫn đã khai báo; [route-manifest.json](../../../prototype/route-manifest.json) ghi nguồn từng trang. Có trang bắt đầu để vào desktop/mobile/state sheet và đặt lại dữ liệu mô phỏng. Không dùng bản HTML cũ trong `assets` để trình diễn luồng mới.

Trước buổi trình bày: đặt lại dữ liệu demo, thử một lượt desktop và một lượt mobile. Trình bày cả nhánh đồng ý lẫn từ chối đổi giờ; không mô tả gửi yêu cầu là đã đặt lịch thành công.

## Giới hạn còn lại của dịch vụ preview

Đã mở trực tiếp URL do nút trong Stitch trỏ tới bằng Opera GX và quan sát `502 Bad Gateway` tại hostname `17731225245642953956.stitched.dev`. Không có quyền quản trị hạ tầng này trong phiên. Các sửa HTML không được coi là đã sửa lỗi máy chủ; không tuyên bố preview hosted đã nghiệm thu thành công. Bản local đã được kiểm tra và là phương án demo hiện tại.

Bản local cần Python 3 và Internet để tải Tailwind/font theo HTML nguồn. Dữ liệu lưu trong trình duyệt; chưa đồng bộ nhiều thành viên, chưa có backend, gửi thông báo hoặc đặt lịch thật. Chưa thực hiện thử người dùng thật hay audit screen reader toàn diện. Các hạng mục này không được tự suy ra từ việc hoàn thiện prototype.

Các báo cáo REVIEW và FIX-VERIFICATION giữ vai trò lịch sử; báo cáo này là trạng thái mới nhất sau lượt sửa tiếp.