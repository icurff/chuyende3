# Healthcare Portal Web v0.3

React + TypeScript + Vite + Tailwind, theo hướng web của MediCare Plus. Có các khu vực người bệnh, lễ tân, bác sĩ và quản trị; xem [screen map](../../docs/implementation/FRONTEND-SCREEN-MAP.md).

## Chạy

Node.js 22.12 trở lên:

```powershell
cd D:\chuyende3\apps\web
npm ci
npm run dev
```

Nếu clone repo ở vị trí khác, đổi đường dẫn tương ứng. Hoặc chạy `npm run setup` và `npm run dev` từ gốc repo.

## Supabase và dữ liệu cục bộ

Khai báo `VITE_SUPABASE_URL` và `VITE_SUPABASE_PUBLISHABLE_KEY` trong `.env.local`, sau khi áp dụng migration/seed theo [hướng dẫn](../../supabase/README.md).

Trên Vercel, có thể dùng các biến sẵn có `NEXT_PUBLIC_SUPABASE_URL` và `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (hoặc `NEXT_PUBLIC_SUPABASE_ANON_KEY`). Nếu có một trong hai biến `VITE_SUPABASE_*`, ứng dụng ưu tiên cặp `VITE_SUPABASE_*` và báo lỗi nếu cặp này chưa đầy đủ. Chỉ sử dụng URL và key công khai.

Không có cấu hình: dùng bộ dữ liệu phát triển cục bộ `antam.portal.local.v2`, giữ dữ liệu đặt lịch từ bản concept cũ nếu hợp lệ. Có thể xem bốn vai trò ở Cài đặt. Thay đổi cục bộ được cập nhật giữa các tab cùng origin; chưa đồng bộ sang máy khác.

Có cấu hình hợp lệ: dùng Auth, RPC và dữ liệu qua RLS. Không tự trộn fixture vào kết quả cloud trống hoặc khi cloud lỗi. Đổi tài khoản xóa dữ liệu tài khoản trước khỏi state; form giữ khi token refresh cùng người dùng. Secret/service-role key bị chặn tại lớp cấu hình frontend.

## Tổ chức mã

- `src/portal/`: nhóm màn sản phẩm, type, danh mục ban đầu, helper lịch, UI dùng chung.
- `src/pages/`: luồng đặt lịch, tra cứu và danh sách lễ tân đã phát triển trước.
- `src/data/PortalProvider.tsx`: Auth, kho dữ liệu, local adapter, Supabase RPC và subscription.
- `src/domain/`: schema và chuyển trạng thái đặt lịch.
- `src/lib/supabase.ts`: khởi tạo client từ cấu hình public.
- `src/portal*.css`: giao diện web mới và responsive; `styles.css` giữ nền thành phần từ giai đoạn đầu.
- `src/App.tsx`: route guard và lazy loading theo nhóm màn.
- `e2e/product.spec.ts`: luồng trình duyệt; `scripts/test-database.mjs`: kiểm tra migration/RLS cục bộ.

Thông tin người thân được gắn bằng `patientProfileId`, không gộp hồ sơ bằng tên. Bác sĩ/cơ sở ngừng hoạt động được giữ trong lịch sử. Các lệnh thay đổi gửi revision; xung đột yêu cầu tải lại, không tự ghi đè.

## Lệnh kiểm tra

```powershell
npm run build
npm test
npm run test:db
npm run test:e2e
npm run format:check
```

Playwright dùng Chrome đã cài. Nếu máy chưa có Chrome, cài Chrome hoặc cấu hình Chromium do Playwright quản lý. Khi chưa có Vite ở cổng 5173, browser test tự khởi động server.

Khi Vite đang chạy, `npm run capture:product` chụp giao diện bằng profile trình duyệt tách biệt. Bộ kiểm tra không dùng tài khoản/người bệnh thật.

Deploy tĩnh cần rewrite mọi route về `index.html` vì dùng BrowserRouter; biến môi trường Vite cần có lúc build. Backend cloud phải được kiểm tra riêng bằng ít nhất hai tài khoản có quyền khác nhau. Các kiểm thử cục bộ không thay thế nghiệm thu bài cuối kỳ.
