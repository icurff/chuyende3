# Mở prototype Healthcare Portal

Đây là bản HTML xuất từ Stitch, được đặt lại thư mục theo các đường dẫn liên kết sẵn có. Không bổ sung backend.

Cách nhanh: nhấp đúp `Mo-Demo.cmd` trong thư mục này. Hoặc dùng PowerShell:

1. Mở PowerShell trong thư mục này.
2. Chạy `powershell -NoProfile -ExecutionPolicy Bypass -File .\Start-Preview.ps1`.
3. Opera GX sẽ mở trang bắt đầu. Nếu không có Opera GX, dùng trình duyệt mặc định.
4. Giữ cửa sổ PowerShell trong lúc demo; nhấn Ctrl+C để dừng.

Cần Python 3 và kết nối Internet để tải Tailwind/font từ các URL trong bản xuất Stitch. Không cần cài thư viện Python. Server chỉ lắng nghe trên máy hiện tại (127.0.0.1). Dữ liệu mô phỏng lưu trong trình duyệt; các thành viên không tự đồng bộ dữ liệu qua Internet.

Có thể chạy `python serve.py --no-browser --port 8765` rồi mở `http://127.0.0.1:8765/`. Nếu cổng bận, chương trình in cổng thay thế.

Trình tự demo: đặt lịch → kết quả chờ → nhân viên xử lý → đề nghị giờ mới → người đặt phản hồi → nhân viên xác nhận. Chạy lại nhánh từ chối để kiểm tra vẫn chốt đúng giờ cũ. Trang bắt đầu có nút đặt lại dữ liệu mô phỏng.

`route-manifest.json` ghi nguồn từng trang trong ZIP Stitch. Bản gốc được giữ trong thư mục snapshots; HTML trong bản demo là bản sao, không ghi đè snapshot.