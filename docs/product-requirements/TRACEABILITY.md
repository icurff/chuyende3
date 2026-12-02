# Traceability — Healthcare Portal

**v0.2 · 02/12/2026 · Đã review logic tài liệu.** Liên kết nguồn và yêu cầu đề xuất; không phải bảng tính năng đã hoàn thành. Các nhãn N/CP/SP/P từ research vẫn là giả thuyết khi chưa có dữ liệu người thật.

## Danh mục nguồn

| Mã | Tài liệu | Điều được sử dụng và giới hạn |
|---|---|---|
| SRC-01 | [Problem Statement](../research-discovery/outputs/problem-statement.md) | CP-01, SP-01–SP-04, N01–N05; vấn đề/nhu cầu giả thuyết |
| SRC-02 | [Product Vision](../research-discovery/outputs/product-vision-v2.md) và [Personas](../research-discovery/outputs/user-personas.md) | Hướng phối hợp lịch, hai vai trò chính; không coi persona là người được phỏng vấn |
| SRC-03 | [Assumptions](../research-discovery/01-assumptions.md) và [ưu tiên](../research-discovery/02-prioritized-assumptions.md) | VAL-01/USE-03/FEA-01 và điều chưa kiểm chứng; không dùng số nhập vai làm baseline |
| SRC-04 | [DESIGN.md v1.2](../design-prototype/DESIGN.md) | Quy tắc form/component/mobile; phần tham chiếu chưa đo không tự thành đã đạt |
| SRC-05 | [Nghiệm thu prototype](../design-prototype/COMPLETION-2026-12-01.md) và [manifest](../design-prototype/prototype/route-manifest.json) | Bản HTML và hành vi đã thử trong demo cũ; chưa phải nghiệm thu PRD mới |
| SRC-06 | [Research status/gate](../research-discovery/outputs/need-validation-2026-12-02/06-team-and-prd-gate.md) | Nhóm chưa tiếp cận người thật; PRD lúc này là nháp giả thuyết cho demo |

SRC-07: [Review v0.2](REVIEW-2026-12-02.md) và [tình huống nghiệm thu giả](TEST-DATA.md) là nguồn của quyết định kỹ thuật/logic mới, không phải bằng chứng người dùng.

## Màn hình tham chiếu hiện có

| Mã | Màn hình | Desktop | Mobile |
|---|---|---|---|
| S01 | Chọn bác sĩ/giờ và form | [Desktop](../design-prototype/prototype/patient-booking/ChonBacSiVaThoiGian.html) | [Mobile](../design-prototype/prototype/patient-booking-mobile/ChonBacSiVaThoiGianMobile.html) |
| S02 | Kết quả/trạng thái yêu cầu | [Desktop](../design-prototype/prototype/patient-status/KetQuaGuiYeuCau.html) | [Mobile](../design-prototype/prototype/patient-status-mobile/KetQuaGuiYeuCauMobile.html) |
| S03 | Đề nghị và phản hồi đổi giờ | [Desktop](../design-prototype/prototype/patient-reschedule/KetQuaDeNghiThoiGianKhac.html) | [Mobile](../design-prototype/prototype/patient-reschedule-mobile/KetQuaDeNghiThoiGianKhacMobile.html) |
| S04 | Chi tiết phía nhân viên | [Desktop](../design-prototype/prototype/staff-detail/ChiTietYeuCauNhanVien.html) | [Mobile](../design-prototype/prototype/staff-detail-mobile/ChiTietYeuCauNhanVienMobile.html) |
| S05 | Danh sách phía nhân viên | [Desktop](../design-prototype/prototype/staff-requests/DanhSachYeuCau.html) | [Mobile](../design-prototype/prototype/staff-requests-mobile/DanhSachYeuCauMobile.html) |
| S06 | Kết quả xác nhận | [Desktop](../design-prototype/prototype/staff-confirmed/KetQuaXacNhan.html) | [Mobile](../design-prototype/prototype/staff-confirmed-mobile/KetQuaXacNhanMobile.html) |
| C01 | Bảng thành phần/trạng thái | [Sheet](../design-prototype/prototype/components/Sheet.html) | Không có sheet riêng |
| L01 | Trang mở demo | [Trang bắt đầu](../design-prototype/prototype/index.html) | Cùng trang bắt đầu |

Đọc HTML trên GitHub không chạy được app; dùng hướng dẫn demo. Mã S04/S05 giữ theo hồ sơ thiết kế, không đổi mã chỉ vì thứ tự flow khác.

## Nguồn → yêu cầu → story → quy tắc → màn hình

| Yêu cầu | Nguồn/nhu cầu | Story | Quy tắc | Màn |
|---|---|---|---|---|
| FR-01 | SRC-01/04/05; N01/N02 giả thuyết | US-01 | BR-02/09 | S01 |
| FR-02 | SRC-01/02/04; N04 giả thuyết | US-02 | BR-01/03 | S01 |
| FR-03 | SRC-01/05/07 và D06; N01 giả thuyết | US-03 | BR-03/04/05 | S01/S02 |
| FR-04 | SRC-01/05; N01/N03 giả thuyết | US-04 | BR-05/10/11 | S02 |
| FR-05 | SRC-01/05 và D01; N02/N03 giả thuyết | US-05 | BR-12 | S05 |
| FR-06 | SRC-01/05; N02/N04 giả thuyết | US-06 | BR-01/05/10 | S04/S05 |
| FR-07 | SRC-05 và D03; N01/N02/N03 giả thuyết | US-07 | BR-05/08/09 | S04/S05/S06 |
| FR-08 | SRC-01/05/07 và D02/D06; N03 giả thuyết | US-08 | BR-06/09 | S03/S04/S05 |
| FR-09 | SRC-01/05; N03 giả thuyết | US-09 | BR-07/08 | S03 |
| FR-10 | SRC-01/05; N03 giả thuyết | US-10 | BR-07/08/09 | S03/S04 |
| FR-11 | SRC-05; N01/N03 giả thuyết | US-11 | BR-08/11 | S02/S06 |
| FR-12 | SRC-04/05/07 và D06; quyết định chất lượng demo | US-12 | BR-04/09/14 | S01/S04/S05 |
| FR-13 | SRC-05/07 và D06; quyết định tránh hiển thị nhầm dữ liệu demo | US-13 | BR-10/15 | S02/S03/S04/S05/S06 |
| NFR-02/03 | SRC-04/05; quy tắc giao diện đề xuất | US-14 | Quy tắc chất lượng trong PRD | S01–S06/C01 |
| FR-14 | SRC-01/05/07 và D04/D06; N03 giả thuyết | US-15 | BR-13 | S04/S06 |
| FR-15/NFR-06 | SRC-05 và D05; điều kiện trình bày | US-16 | BR-15 | L01/nhánh phục hồi |

NFR-01 gắn các story đọc/ghi; NFR-04 gắn US-02/15; NFR-05 gắn US-12/13/16. Mỗi AC có mã trong USER-STORIES; kết quả thực tế cần gắn thêm phiên bản phần mềm, người/ngày chạy và bằng chứng khi triển khai.

## Những quyết định cần nhóm review

| Mã | Quyết định đề xuất | Quan hệ với prototype hiện có | Hệ quả khi review |
|---|---|---|---|
| D01 | Nhóm trạng thái loại trừ nhau; count sau từ khóa/trước tab; Tất cả có thể gồm cancelled ngoài ba nhóm | Đã review và làm rõ cách tính bằng TD-01/02, chưa nghiệm thu phần mềm mới | BR-12, US-05-AC2/AC4; nhãn không hứa tổng ba nhóm bằng Tất cả |
| D02 | Từ pending/declined tạo vòng mới; ngoại lệ accepted có giờ hết khả dụng được xin phản hồi lại, không ghi đè đồng ý cũ | Đã sửa bế tắc v0.1; chưa phải quy tắc phòng khám hoặc hành vi prototype đã có | BR-06/07/08, US-07-AC5, US-08-AC5, US-09/10-AC4; TD-03 |
| D03 | Một chỗ theo doctorId/date ISO/time HH:mm; đọc hiện hành trước chốt, pending không giữ chỗ | Giới hạn một người/tab ghi, kiểm tra hai xác nhận lần lượt; chưa hứa đồng thời thật | BR-09, US-07-AC3/AC4/AC6; TD-03/06 |
| D04 | Lịch sử P0, lưu cùng trạng thái/revision, giữ proposalId từng vòng và không nhân đôi operationId | Nền này cần làm từ lúc tạo yêu cầu; timeline prototype chưa chứng minh đáp ứng | BR-13/14, FR-14, US-15-AC1/AC2/AC4; TD-03/04 |
| D05 | Một nguồn chuẩn trong phiên demo, reset có chủ ý; role switch không phải auth; chưa chọn kiến trúc | Đã làm rõ phạm vi, chưa chọn backend/owner/estimate hoặc đảm bảo nhiều người ghi | BR-01/10/15, US-13/16; TEST-DATA; nguồn lưu cần chọn khi refinement |
| D06 | submissionId/operationId nhận diện lượt, proposalId nhận diện vòng, revision nhận diện phiên bản; phát hiện màn cũ và đọc lại trước retry | Yêu cầu mới sau review tĩnh, chưa coi prototype đã hỗ trợ | BR-04/07/10/14, US-03-AC5, US-09/10-AC4, US-12-AC4; TD-03/04/05 |

D01–D06 đã được agent review về logic và đề xuất làm baseline demo. Chưa có quyết định nào trong bảng được tự ghi “nhóm đã duyệt”. Khi nhóm review, thêm người quyết định, ngày và nội dung chấp nhận/sửa/hoãn thực tế. Mọi thay đổi từ nghiên cứu thật phải cập nhật nguồn, quy tắc, AC và backlog liên quan.

## Giới hạn và truy vết kiểm thử

- 69 ca kiểm tra prototype, kết quả click thật và đo viewport thuộc SRC-05. Chúng không xác nhận giả thuyết VAL-01/USE-03 và không tự phủ mọi AC mới.
- Chưa có kết quả kiểm thử triển khai cho bộ PRD v0.2. Không sao chép bảng pass cũ thành kết quả nghiệm thu mới.
- Khi có bằng chứng người dùng, thêm mã bằng chứng thật ở từng hàng; hiện không tạo participant, trích dẫn, NPS hoặc con số cải thiện thay cho nguồn thiếu.