# An Tâm — React concept

Frontend mới của Healthcare Portal, dùng React + TypeScript + Vite + Tailwind CSS. Tham chiếu [DESIGN.md](../../docs/design-prototype/DESIGN.md) và [Business Rules v0.2](../../docs/product-requirements/BUSINESS-RULES.md). Đây là bản concept được dựng từ tài liệu hiện có; không phải bản đồng bộ tự động mới từ Stitch.

## Chạy trên máy

Cần Node.js 22.12 trở lên (khuyến nghị dòng LTS đang được hỗ trợ).

```powershell
cd D:\chuyende3\apps\web
npm ci
npm run dev
```

Mở địa chỉ Vite in trong terminal, mặc định http://127.0.0.1:5173. Giữ terminal chạy trong lúc xem. Thành viên clone repo ở nơi khác thì đổi đường dẫn tương ứng.

```powershell
npm run build
npm test
npm run test:e2e
npm run preview
```

Deploy tĩnh cần rewrite các route về `index.html` vì dùng BrowserRouter. Không đưa `dist/` hoặc `node_modules/` lên GitHub.

Browser test dùng Chrome đã cài; Playwright tự bật Vite nếu cổng 5173 chưa có server. Xem [báo cáo kiểm tra](../../docs/implementation/CONCEPT-REVIEW-2026-12-04.md).

## Luồng xem concept

1. `/dat-lich`: chọn bác sĩ, ngày/giờ, liên hệ; có thể đặt cho người thân. Gửi yêu cầu và lưu mã.
2. `/tiep-nhan`: tìm tên/mã, lọc trạng thái, mở yêu cầu. Chốt giờ gốc hoặc đề nghị giờ khác kèm lý do.
3. Từ chi tiết lễ tân, chọn **Xem phía người đặt** để đồng ý/từ chối giờ mới. Đồng ý vẫn chờ lễ tân xác nhận.
4. Quay lại bàn tiếp nhận để chốt. Khung giờ confirmed sẽ hết chỗ cho cùng bác sĩ/ngày.
5. `/tra-cuu`: tìm đúng mã; mã lạ không mở bản ghi khác.
6. **Đặt lại demo** yêu cầu xác nhận; hủy giữ nguyên dữ liệu. Đặt lại làm mới cả form/phiên.

## Mã nguồn

- `src/components/`: shell, thành phần chung, chi tiết yêu cầu ở hai vai trò.
- `src/pages/`: đặt lịch, tra cứu, danh sách tiếp nhận.
- `src/domain/`: schema, quy tắc chuyển trạng thái, fixture và unit test.
- `src/data/DemoProvider.tsx`: nơi duy nhất đọc/ghi localStorage và cung cấp dữ liệu cho UI.
- `src/styles.css`: token màu, typography và responsive; Tailwind tích hợp qua plugin Vite.

Khi nối API, thay lớp provider/repository, tái sử dụng các type và kiểm thử quy tắc. Backend phải xác thực lại dữ liệu, quyền và chuyển trạng thái; không tin kết quả kiểm tra từ frontend.

## Giới hạn

Chỉ dùng dữ liệu giả, một người trình diễn và một tab ghi. Không có API, đăng nhập, gửi SMS/email, phân quyền thật hoặc giữ chỗ đa người. LocalStorage không bảo vệ dữ liệu y tế. Đổi vai trò chỉ phục vụ trình diễn. Font Google có fallback hệ thống khi offline.

Dữ liệu mẫu là bác sĩ/người đặt giả định và lịch cố định 07–11/12/2026; số đếm lấy từ dữ liệu demo, không phải số liệu nghiên cứu. Lỗi schema/đọc khóa thao tác; mảng requests rỗng hợp lệ không tự thêm mẫu. Trường số liên hệ chỉ kiểm tra không rỗng theo BR-03.

Unit test và kiểm tra trình duyệt không thay thế nghiệm thu toàn bộ 64 AC. Chưa có bằng chứng nhu cầu từ phỏng vấn người thật; không coi lượt thao tác demo là nghiên cứu.
