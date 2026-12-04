# Kiểm tra frontend concept — 04/12/2026

## Kết quả và phạm vi

Ứng dụng React mới ở `apps/web/` đã build và chạy trên Chrome local. Đã kiểm tra giao diện thực tế qua ảnh desktop/mobile; danh sách tiếp nhận trên tablet/mobile được chuyển sang thẻ sau khi phát hiện tràn ngang ở phiên đầu.

- **12/12 unit test** ở `src/domain/model.test.ts`.
- **15/15 browser test**: 5 kịch bản × 3 viewport (1440×1000, 768×1024, 375×900), Chrome headless.
- **Build TypeScript + Vite** thành công.
- Chạy luồng chính không ghi nhận JavaScript pageerror trong kịch bản kiểm tra đó.
- Dữ liệu của test/ảnh là fixture và dữ liệu QA giả; không có phỏng vấn hoặc tài khoản thật.

## Nội dung đã kiểm tra

| Nhóm | Bằng chứng kiểm tra |
|---|---|
| Tạo yêu cầu | Trim dữ liệu; tách liên hệ/người khám; đặt cho người thân; mã mới; sau reload vẫn đọc được |
| Trạng thái/slot | Pending không giữ chỗ; chỉ staff confirm mới có giờ chốt; hai lượt confirm lần lượt cùng slot bị chặn |
| Đổi giờ | Đề nghị có lý do; không ghi đè vòng chờ; đúng proposalId; accept chưa confirm; decline giữ giờ gốc |
| Hết chỗ sau đồng ý | Unit test tạo người khác chiếm giờ; chặn confirm cũ; đề nghị vòng mới cần phản hồi mới |
| Retry/stale | Retry cùng thao tác/submission không tăng event; khóa trùng khác nội dung bị chặn; revision cũ bị từ chối |
| Tra cứu/hiển thị | Mã lạ không lấy hồ sơ khác; note render dạng text, không chạy HTML; filter counts sau keyword, trước status |
| Dữ liệu lỗi/reset | JSON lỗi/schema lỗi khóa UI; mảng requests rỗng không tự seed; reset cần xác nhận; hủy giữ dữ liệu; reset xóa form |
| Responsive | Các route chính không tràn ngang toàn trang ở 375/768/1440; mobile/tablet tiếp nhận dùng thẻ |

Ảnh giao diện tại [evidence/2026-12-04](evidence/2026-12-04/). Kết quả browser rút gọn trong `browser-summary.json`; log/trace chi tiết được tạo local ở `apps/web/test-results/`, không commit trace tự động.

## Cách chạy lại

Trong `apps/web/`:

```powershell
npm ci
npm run build
npm test
npm run test:e2e
```

Browser test mặc định dùng Chrome đã cài qua channel `chrome`. Nếu máy chưa có Chrome, cài Chrome hoặc đổi cấu hình sang Chromium do Playwright quản lý và cài browser tương ứng. Playwright tự bật Vite khi chưa có server; chế độ local cho phép dùng server đang mở ở cổng 5173.

## Chưa được chứng minh

Chưa nghiệm thu trọn bộ 16 stories/64 AC. Chưa kiểm tra đầy đủ keyboard/đọc màn hình, độ tương phản, zoom 200%, mọi trường hợp lỗi ghi hoặc kết quả ghi chưa rõ, nhiều tab, nhiều người dùng, Safari/Firefox và thiết bị thật.

Chưa có API/database, auth/quyền thật, gửi thông báo hay kiểm thử cạnh tranh phía server. Đảm bảo slot ở concept chỉ là xử lý lần lượt trong một tab; không quảng bá là chống trùng lịch đa người. Chưa có nghiên cứu người thật chứng minh nhu cầu, độ dễ dùng hoặc hiệu quả lâm sàng.

Đây là báo cáo kiểm tra **concept React** của lượt triển khai này; không thay thế báo cáo HTML prototype cũ hoặc nghiệm thu PRD.
