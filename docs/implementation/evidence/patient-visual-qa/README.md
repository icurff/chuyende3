# Kiểm kỹ thuật patient UI và bổ sung AC

Người thực hiện: agent theo yêu cầu người phụ trách. Dữ liệu local là fixture tổng hợp; không có người tham gia UAT hoặc chữ ký nghiệm thu. Mã production được kiểm: 26fd244694f9060028daa24bed978e51378c84ab; nền main f6f44a225f42ca8817b623343ebe2fe374118c46.

## Lỗi đã tái hiện và sửa

| Phát hiện | Trước sửa | Sửa / kiểm lại |
|---|---|---|
| Chữ phụ hero/thao tác nhanh quá nhỏ | Hero 8px desktop/tablet, 6px mobile; quick description 7–9px | Chữ hỗ trợ 12px, CTA/title 14px, mô tả hero 13px; xuống dòng trong thẻ, CTA mobile cao tối thiểu 44px |
| Chữ phụ thao tác nhanh nhạt | #9BA9B7 trên trắng, tỷ lệ tương phản tính từ màu CSS khoảng 2.40 | #53697B, khoảng 5.72; chưa là audit tương phản toàn app |
| Modal thiếu accessible name | getByRole(dialog, name=Thêm thành viên) không tìm được | useId + aria-labelledby nối tới tiêu đề |
| Đóng modal làm mất vị trí bàn phím | Escape xong trigger không còn focus trên cả ba viewport | Đóng dialog trong cleanup, trả focus về trigger còn tồn tại; Tab/Escape/return focus đã kiểm |

Ngưỡng chữ 12–14px ở các component được sửa là lựa chọn sửa kỹ thuật trong lượt này, không phải tiêu chuẩn font-size chung đã được nhóm duyệt. Không đổi token màu, badge hoặc typography chung. Nhóm vẫn cần thống nhất baseline chữ cho các phần còn nhỏ ở ngoài trang Tổng quan.

## Bằng chứng

- [summary.json](summary.json): tóm tắt có giới hạn; [e2e-results.json](e2e-results.json): từng test/project của lượt đầy đủ **120/120**, không flaky/skipped.
- [route-matrix.csv](route-matrix.csv): **116 quan sát** = 29 route × (375, 768, 1440, 720). 720 là viewport thu từ desktop để xấp xỉ phần bố cục khi zoom; không phải thao tác browser zoom thật.
- 7 test mới × 3 viewport = 21 ca trong 120. Bổ sung hit-test một điểm của dòng chữ hero sau lượt đầy đủ: 3/3 đạt, không tái hiện icon chặn hit-testing tại điểm đó; không coi đây là audit mọi pixel.
- Unit 63/63, PGlite SQL/RLS 124/124, Storage mock 2/2, recovery mock 5/5, cloud-script stub 17/17, Python 30/30, build và format đạt.
- Hosted **chỉ đọc 17/17**, checkedAt 2026-12-21T04:34:21.145Z: role/profile/owner/scope với QA sẵn có. Không ghi dữ liệu nghiệp vụ; không kiểm lại Realtime delivery hoặc email.
- Bằng chứng API hosted 41 ca của [lượt trước](../selected-release-qa/README.md) được dẫn riêng khi nối AC, có SHA/thời gian riêng; không nhập thành kết quả hosted mới.

| Kích thước | Trước | Sau |
|---|---|---|
| 375px | [Ảnh](home-before-mobile.png) | [Ảnh](home-after-mobile.png) |
| 768px | Không chụp vào bộ chia sẻ trước sửa | [Ảnh](home-after-tablet.png) |
| 1440px | [Ảnh](home-before-desktop.png) | [Ảnh](home-after-desktop.png) |

Ảnh ghi ngày do đồng hồ fixture cố định 04/12, không phải ngày UAT hoặc ngày thu bằng chứng người thật. Đã xem trực quan ảnh mobile trước/sau; ma trận các route khác kiểm heading/runtime/scroll và lưu ảnh đại diện trong local test-results, chưa review pixel từng route. Fixture stress tên bác sĩ dài và chuyên khoa dài không có giới hạn độ dài ở catalogSchema; chỉ là ví dụ thực tế tổng hợp, không phải tên khách hàng đã nghiên cứu.

## Còn thiếu

- #26: 84 AC vẫn NOT_SIGNED_OFF. Lượt này cập nhật 15 AC có nguồn cụ thể; 12 chuyển từ baseline cũ, còn **57 AC baseline chưa tái đánh giá chi tiết**. Đây vẫn là việc rà kỹ thuật, không được gọi là chỉ chờ chữ ký.
- #62: kiểm browser zoom thật, screen reader, toàn bộ tương phản và mọi trạng thái/route, thao tác bằng bàn phím ngoài modal mẫu, ảnh/retest lỗi phát hiện thêm. Viewport/DOM không chứng minh hoàn tất accessibility.
- Nhóm xác nhận ngưỡng typography/token chung, reviewer nghiệm thu và quyết định phạm vi còn hở. UAT/email thực chưa có; không đổi NOT_RUN, không điền reviewer hoặc quyết định thay nhóm.
- Không thay RPC, migration, RLS hoặc dữ liệu hosted. Build còn cảnh báo chunk >500KB, chưa phân tích hiệu năng/tải từ cảnh báo này.
