# Gói chạy phiên UAT (SPR-05, issue #24)

**UAT vẫn NOT_RUN.** Tài liệu này giúp tổ chức phiên. Phần "Mức sẵn sàng" là kiểm tra kỹ thuật do agent làm, không phải UAT.

Dùng cùng [kế hoạch](UAT-PLAN.md), [12 kịch bản](SCENARIOS.csv), [mẫu phiên và consent](SESSION-TEMPLATE.md); kết quả ghi vào [RESULTS.csv](RESULTS.csv).

## Trước phiên

- [ ] Có người tham gia đúng vai trò và đã đồng ý.
- [ ] Ghi URL, SHA, migration ledger, trình duyệt. URL repo đang khai báo: `https://chuyende3.vercel.app` (cần xác nhận SHA đang chạy).
- [ ] Tài khoản QA riêng cho patient, reception, doctor, admin; doctor đã liên kết UID.
- [ ] Ngày chạy có lịch hợp lệ, nếu thử tiếp đón (chỉ tiếp đón lịch đúng hôm nay).
- [ ] Dữ liệu giả, có cách dọn sau phiên.

## Tin mời (bản nháp)

> Nhóm mình đang làm một sản phẩm học phần về đặt lịch khám và muốn nhờ bạn thử khoảng 25 phút. Bạn chỉ dùng dữ liệu giả, có thể dừng bất cứ lúc nào, và kết quả ghi theo mã ẩn danh. Bạn có rảnh vào … không?

## Phiếu tác vụ cho người tham gia

Đưa từng phiếu, không chỉ nút bấm.

**Người bệnh**
1. Bạn muốn khám trong tuần này. Tìm một bác sĩ phù hợp và gửi giờ bạn muốn. Cho chúng tôi biết lịch đã chắc chưa. (UAT-02)
2. Bạn đặt lịch hộ một người nhà. (UAT-03)
3. Phòng khám đề nghị giờ khác. Xử lý theo ý bạn. (UAT-04)
4. Xem phiếu để mang tới quầy, rồi huỷ lịch vì bận. (UAT-05)
5. Ghi lại hôm nay đã dùng thuốc theo đơn (dữ liệu giả). (UAT-09)
6. Hỏi bác sĩ một câu và tìm câu trả lời. (UAT-10)

**Lễ tân**
1. Tìm yêu cầu đang chờ, đề nghị đổi giờ, rồi chốt khi người bệnh đồng ý. (UAT-04)
2. Một người bệnh tới quầy với mã phiếu. Tiếp đón họ. (UAT-06)

**Bác sĩ**
1. Mở người bệnh đang tới lượt và ghi phiếu khám. (UAT-07)
2. Gửi một tệp kết quả giả cho người bệnh. (UAT-08)

**Quản trị**
1. Sửa một dịch vụ, cấp quyền cho một tài khoản QA, xem báo cáo. (UAT-11)

UAT-01 (đăng nhập/đăng xuất) và UAT-12 (màn nhỏ, lỗi) lồng vào phiên của từng vai trò.

## Mức sẵn sàng kỹ thuật (18/12, mã 98f8462)

Nguồn: unit 47/47, SQL/RLS 115/115, E2E local 54/54; [smoke ẩn danh trên URL](../implementation/evidence/2026-12-18/hosted-anon-smoke.json).

| Kịch bản | Đã kiểm ở local | Cần lưu ý trước phiên |
|---|---|---|
| UAT-01 | Chỉ guard theo vai trò | Đăng nhập thật cần hosted; trên URL mới kiểm trang tải và chuyển về đăng nhập |
| UAT-02 | E2E đặt lịch | Tóm tắt ghi cố định tên cơ sở (#51) |
| UAT-03 | E2E thêm người thân, đặt hộ | Sửa tên sau khi chọn hồ sơ vẫn giữ ID cũ (#50); quan sát kỹ |
| UAT-04 | E2E và SQL | |
| UAT-05 | E2E phiếu QR, huỷ | Nút huỷ phía người bệnh ghi "thay người đặt" |
| UAT-06 | E2E, SQL cấp số | |
| UAT-07 | E2E, SQL quyền | |
| UAT-08 | E2E, SQL quyền tệp | Lỗi mở tệp hiện kèm "Chưa có tệp đính kèm" (#53) |
| UAT-09 | E2E thuốc và nhật ký | |
| UAT-10 | E2E local hai vai trò | Hai máy/hai tài khoản hosted chưa thử lại |
| UAT-11 | E2E và SQL | |
| UAT-12 | E2E 1440/768/375 | Screen reader, bàn phím đầy đủ chưa kiểm |

## Sau phiên

Ghi mỗi tác vụ một dòng trong RESULTS.csv, gắn defect, retest, gửi QA review. Theo [quy tắc nguồn và định dạng bản ghi](EVIDENCE-RECORDS.md); validator nhận kết quả có nguồn khai báo và không tự xác minh thay người review.
