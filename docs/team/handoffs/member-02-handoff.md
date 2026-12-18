# Bàn giao TV2: Frontend chuyên môn, quản trị và UI chung

> Hồ sơ bàn giao tại thời điểm gốc. Hiện trạng cloud/test xem [CURRENT-STATE](../../course/CURRENT-STATE.md); không tự suy toàn bộ task thành Done hoặc gán commit agent cho thành viên.

Nhánh `member-02-clinical-web`. Phần giả lập backend xem tại [MOCK_ENDPOINTS.md](../../implementation/MOCK_ENDPOINTS.md).
Mọi kết quả dưới đây chạy ở **chế độ cục bộ** (chưa có Supabase hosted). Chưa AC nào được ghi Done trên cloud.

## File thay đổi

| File | Nội dung |
|---|---|
| `src/portal/staffApi.ts` (mới) | Adapter cloud/mock: tài khoản và vai trò, tiếp đón, tệp kết quả, dịch lỗi server, guard phân công |
| `src/portal/staffFilters.ts` (+ test, mới) | BR-W19 tìm/lọc/đếm, sắp xếp quầy, tóm tắt giờ, tổng hợp báo cáo |
| `src/portal/staff/*.tsx` (mới) | Tách `StaffPages` theo luồng: Operations, Schedule, Queue, Clinical, Catalog |
| `src/portal/StaffPages.tsx` | Chỉ còn re-export; `App.tsx` giữ nguyên lazy import |
| `src/pages/Reception.tsx` | Từ khoá và trạng thái lưu trên URL; ba trạng thái trống; thứ tự ưu tiên; giờ gốc → đề nghị → chốt; sửa ký tự lỗi `?` trên mobile |
| `src/components/RequestDetail.tsx` | Khoá thao tác khi đang lưu; cảnh báo stale theo revision; hộp xác nhận chốt; lễ tân huỷ có lý do; nút tải lại khi kết quả lưu chưa rõ |
| `src/components/Shell.tsx`, `ui.tsx` | `homeFor(role)`, 404 theo vai trò, Esc đóng menu, tìm kiếm theo vai trò; `QueueBadge`, `ConfirmDialog` |
| `src/portal/AdminUsers.tsx` | Dùng adapter, có mock; lọc; xác nhận đổi vai trò; khoá hạ admin cuối; stale thì tải lại |
| `src/portal-content.css` | Style cho các thành phần mới (badge hàng chờ, danger, focus-visible, tiến trình tải lên, responsive) |
| `src/App.tsx` | Chỉ thay route `*` bằng `NotFound` |
| `e2e/product.spec.ts` | Thêm bước hộp xác nhận ở hai luồng chốt; thêm test TV2 |

## Lệnh kiểm tra (đã chạy trên máy dev, chế độ cục bộ)

- `npx tsc -b`: không lỗi
- `npm test`: 27/27 pass (11 test mới trong `staffFilters.test.ts`)
- `npm run build`: thành công
- `npm run test:e2e`: 33/33 pass (11 kịch bản × desktop/tablet/mobile)

## Tình trạng theo task

| Task | Đã làm | Còn thiếu / bị chặn |
|---|---|---|
| FE2-01 | Câu hỏi nghiên cứu ở cuối file | Cần người dùng thật trả lời; không tự điền kết quả |
| FE2-02 | Badge và hộp xác nhận dùng chung, 404 và trang không có quyền theo vai trò, focus-visible, Esc, test 375/768/1440 | Đề xuất tăng cỡ chữ `.badge` (9px) cần thống nhất với TV1 vì ảnh hưởng màn patient |
| FE2-03 | BR-W19 có unit test; trạng thái trống / không khớp / không có trong nhóm; giữ URL | Thử trên dữ liệu cloud (BE-05/07) |
| FE2-04 | Revision, stale, khoá nút, không báo thành công trước khi lưu xong, huỷ hợp lệ | Thử hai lễ tân cùng chốt một slot trên hosted (BE-11) |
| FE2-05 | Guard theo phân công (UI), lễ tân không thấy nội dung lâm sàng, cảnh báo bác sĩ chưa liên kết, cảnh báo trùng tên | RLS phải chặn thật (BE-07); guard UI không phải quyền server |
| FE2-06 | Máy quét dạng bàn phím, so khớp mã chính xác, sai ngày / chưa chốt / đã huỷ / đã tiếp đón, cloud không gửi số thứ tự | Số thứ tự ở chế độ cục bộ là mock (M4) |
| FE2-07 | Chọn đúng lượt theo URL, chặn trước khi gọi khám, giữ nội dung đã nhập khi lỗi, `requestId` không đổi được | Transaction trên hosted (BE-06) |
| FE2-08 | Kiểm tra loại/dung lượng tệp, giai đoạn tải lên, dọn tệp khi lỗi, liên kết tạm | Bucket/policy chưa kiểm chứng (BE-08), M5–M7 |
| FE2-09 | Validate phí, thời lượng, mã cơ sở, ngày làm việc, giờ chặn, UID bác sĩ (bắt buộc kiểm tra kể cả khi danh sách chưa tải xong); báo conflict; số lịch sắp tới khi tạm dừng | Thử hai admin cùng sửa trên hosted |
| FE2-10 | Duyệt / ẩn có lọc; mock đổi vai trò; admin cuối; stale | Tài khoản và vai trò thật (BE-04) |
| FE2-11 | Định nghĩa rõ, khoảng ngày, loại dữ liệu mẫu, không có doanh thu | Có thể cần RPC báo cáo khi dữ liệu lớn |
| FE2-12 | Luồng patient → lễ tân → bác sĩ → patient chạy được trong e2e cục bộ | Chạy trên cloud bằng hai tài khoản, ảnh/log, PR |

## Câu hỏi nghiên cứu (FE2-01): cần người thật trả lời

1. Lễ tân có được huỷ thay người đặt không, hay chỉ ghi nhận yêu cầu huỷ để người đặt tự huỷ?
2. Khi giờ đã đồng ý bị người khác chốt mất, lễ tân gọi điện trước hay gửi đề nghị mới trước?
3. Quầy tiếp đón dùng máy quét loại nào? Máy có gửi Enter sau mã không?
4. Bác sĩ có tự tiếp đón / gọi số không, hay luôn qua lễ tân?
5. Lễ tân cần thấy tới mức nào: ghi chú khi đặt lịch có được coi là thông tin lâm sàng không?
6. Một lượt khám có thể có nhiều phiếu khám (khám lại trong ngày) không, hay chỉ sửa phiếu cũ?
7. Ai cấp UID bác sĩ, và quy trình thu quyền khi bác sĩ nghỉ làm là gì?

## Checklist design (FE2-02)

- [x] Một bộ nhãn trạng thái yêu cầu (`labels`) và một bộ nhãn hàng chờ (`QueueBadge`)
- [x] Nút chính dùng được ở 375px (e2e kiểm tra không tràn ngang)
- [x] Focus nhìn thấy được; Esc đóng menu; dialog dùng `<dialog>` gốc
- [x] Route không tồn tại / không có quyền có đường quay về trang của đúng vai trò
- [ ] Rà tương phản màu của badge (cỡ chữ 9px) cùng TV1

## Sửa lỗi sau review

- Hộp xác nhận giữ mã yêu cầu/revision lúc mở; đóng khi dữ liệu thay đổi, yêu cầu xem lại trước khi chốt.
- Hai màn bác sĩ dùng chung hàm mở tệp: mở tab trong sự kiện bấm, tệp cục bộ dùng Blob URL, báo lỗi khi popup bị chặn và dọn tài nguyên khi lỗi.
- Kiểm tra: build và 27 unit test đạt; 33 E2E đạt trên desktop/tablet/mobile, gồm hai kịch bản chống tái phát. Kết quả thuộc môi trường cục bộ.
