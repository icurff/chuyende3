# Chạy prototype Healthcare Portal

Thư mục này chứa **13 màn HTML demo** cùng trang bắt đầu, được xuất từ Stitch và đặt đúng đường dẫn liên kết. Đây là bản prototype; các yêu cầu mới trong [PRD v0.2](../docs/product-requirements/PRD.md) chưa tự được triển khai vào HTML này.

## Windows — mở nhanh

Nhấp đúp `Mo-Demo.cmd` trong thư mục `prototype`. Hoặc mở PowerShell ở gốc repository và chạy:

```powershell
.\prototype\Mo-Demo.cmd
```

Chương trình dùng Python 3, mở Opera GX nếu có, nếu không dùng trình duyệt mặc định. Giữ cửa sổ chạy trong lúc demo; Ctrl+C để dừng. Không cần cài thư viện Python. HTML cần Internet để tải Tailwind/font.

## Chạy bằng Python

Trong thư mục `prototype`, chạy:

```text
python serve.py --no-browser --port 8765
```

Mở địa chỉ được in, thường là `http://127.0.0.1:8765/`. Khi cổng bận, chương trình in địa chỉ với cổng thay thế. Server chỉ lắng nghe 127.0.0.1; dữ liệu demo lưu trong trình duyệt, không tự đồng bộ giữa máy thành viên.

## Trình tự demo

Đặt lịch → kết quả chờ → nhân viên xử lý → đề nghị giờ mới → người đặt phản hồi → nhân viên xác nhận. Chạy cả nhánh từ chối để kiểm tra giờ gốc. Trang bắt đầu có nút đặt lại dữ liệu mô phỏng. Không nhập thông tin bệnh nhân thật.

Đây là cùng nội dung HTML đã kiểm tra ngày 01/12, được chuyển thư mục ngày 03/12. [Nghiệm thu](../docs/design-prototype/reviews/COMPLETION-2026-12-01.md), [bằng chứng](../docs/design-prototype/evidence/2026-12-01/completed/), [DESIGN.md](../docs/design-prototype/DESIGN.md).

`route-manifest.json` ghi tên trang tương ứng bên trong ZIP nguồn Stitch, không phải đường dẫn yêu cầu phải tồn tại ngoài ZIP. Các file của bản chạy đã được đặt theo đường dẫn logic để các liên kết tìm được trang đích.