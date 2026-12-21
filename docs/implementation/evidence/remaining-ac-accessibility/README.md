# Rà AC còn lại và kiểm accessibility

Nguồn thực hiện: agent theo yêu cầu người phụ trách. Mã được kiểm: 4caa67b75ea211bfa8467b6f70e63dffed16373a, nền main 5d300bd434fe9f105b988ea125453e1eeb5821e7. Dữ liệu browser/SQL là fixture tổng hợp; không có phỏng vấn, UAT người thật hoặc chữ ký AC mới.

## Cách kiểm và giới hạn

- [summary.json](summary.json) ghi kết quả cuối; [browser-results.json](browser-results.json) ghi từng test/project; [accessibility-results.json](accessibility-results.json) giữ cả violations và incomplete.
- Audit dùng @axe-core/playwright 4.14.1 với các tag wcag2a/wcag2aa/wcag21a/wcag21aa. Không exclude node hoặc tắt rule. Nguồn phương pháp: [Playwright accessibility testing](https://playwright.dev/docs/accessibility-testing).
- 26 route × 3 viewport (375/768/1440), thêm 6 trạng thái × 3: modal family/medicine, empty catalog, no-result, Auth error và permission. Kiểm Shift+Tab trong modal, bên cạnh test Tab/Escape/return-focus sẵn có.
- Kết quả automatic chỉ phản ánh trạng thái đã quét. Incomplete, gradient/ảnh nền, browser zoom thật, screen reader và trải nghiệm người dùng còn phải kiểm riêng.
- Trước sửa: baseline 26 route desktop đều có color-contrast violation, lặp nhiều ở shell/component. [baseline-summary.json](baseline-summary.json) đếm theo node occurrence, không phải số lỗi nghiệp vụ hoặc người dùng.
- Không suy số lượt kiểm thành tỷ lệ hài lòng/giảm chờ hoặc ký AC.

## Sửa đã thực hiện

- Điều chỉnh màu chữ bị nhạt trong phạm vi .patient-view và Auth; giữ global token, nền, kích thước bố cục và màu staff. Các sắc độ mới cần nhóm review trực quan nếu chọn làm baseline chung.
- Giữ chữ sáng trên hero/Auth có nền gradient; ảnh mobile đã được xem sau sửa vì axe có thể trả incomplete với nền này.
- Giữ trạng thái selected date trắng trên nền đậm; active navigation, warning và danger có quy tắc riêng.
- EditModal bổ sung vòng focus Tab/Shift+Tab ở biên. Ca trước sửa tái hiện focus thoát khi đi lùi; không nới assertion để cho qua.
- Bổ sung SQL local: trường assessment bắt buộc, role stale, ẩn lại review, chưa khám không được review, cách ly thuốc, xóa family, hủy quá ngày và tiếp đón sai ngày.
- Bổ sung E2E: dismiss/accept xóa family, mở đúng request từ danh sách mobile/desktop, notification theo vai trò, hai request trùng tên và giới hạn AI/doanh thu.

## Ảnh đối chiếu

Trước lượt này: [desktop](../patient-visual-qa/home-after-desktop.png), [mobile](../patient-visual-qa/home-after-mobile.png). Sau: [desktop](home-desktop.png), [tablet](home-tablet.png), [mobile](home-mobile.png). Ảnh dùng đồng hồ fixture 04/12, không phải ngày khảo sát hoặc phiên UAT.

## Phần còn thiếu

Browser zoom thật và screen reader chưa chạy. Chưa bao phủ mọi tổ hợp state/role/loading/offline/transport failure; không gọi audit này là chứng nhận WCAG. Auth account-switch/reconnect hosted, signup mới và các nhánh thiếu trong bảng AC còn mở. Hosted read-only trong summary chỉ kiểm QA sẵn có/quyền đọc, không ghi nghiệp vụ hoặc chạy lại 41 ca API lịch sử.
