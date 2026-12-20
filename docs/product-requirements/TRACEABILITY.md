# Healthcare Portal — Traceability

N01–N07 là nhu cầu giả thuyết trong Research; phạm vi chức năng do người phụ trách chọn. Mã/test xác minh kỹ thuật trong phạm vi đã thử, chưa xác nhận nhu cầu. Hosted cloud đã có bằng chứng giới hạn theo commit tại [CURRENT-STATE](../course/CURRENT-STATE.md).

| Nhu cầu / hành trình | Yêu cầu / story | Nhóm màn hoặc mã | Task phụ trách | Cách kiểm tra |
|---|---|---|---|---|
| N01, J01–J03 | FR-W01/02/03; US-W01–05 | AuthPages, CatalogPages, Booking | FE1-03/04/05; BE-02/03/05 | Auth thực, tìm/lọc, form, đúng slot và người |
| N01/N03/N06, J04–J06 | FR-W04; US-W06–10 | AppointmentPages, Reception, RequestDetail | FE1-06; FE2-03/04; BE-05/11 | Đổi/đồng ý/từ chối/chốt/hủy; stale và slot conflict |
| N02, J02/J09 | FR-W08; US-W16 | HealthPages/Family, patientProfileId | FE1-07; BE-06/07 | Người thân đúng ID, người trùng tên và quyền |
| N03, J06/J07 | FR-W05; US-W11/12 | Ticket, ReceptionQueue | FE1-06; FE2-06; BE-05/06/11 | QR, ngày, trùng lượt, số server cấp |
| N04, J08 | FR-W06/07; US-W13/14 | WorkCalendar, Patients, ClinicalRecords | FE2-05/07; BE-04/06/07 | Đúng phân công; ghi sau gọi khám; không đổi liên kết |
| N02/N04/N06, J08/J09 | FR-W07; US-W15 | Labs, ClinicalRecords, Storage | FE1-08; FE2-08; BE-08 | File type/size, URL có hạn, sai quyền, lỗi upload/lưu |
| N02, J09 | FR-W09; US-W17/18 | Medicines, MedicationLog | FE1-09; BE-06/07 | CRUD, thuốc/ngày, xung đột và phạm vi tài khoản |
| N06/N07, J09 | FR-W10; US-W19/20 | CommunicationPages | FE1-10; FE2-12; BE-09/10 | Hai phía chat, người thứ ba, thông báo và reconnect |
| N05, J10 | FR-W11; US-W22/23/24 | ManageCatalog, AdminUsers, ReviewModeration | FE2-09/10; BE-04/07/11 | Danh mục, role trusted, admin cuối, duyệt đánh giá |
| N05, J10 | FR-W12; US-W25 | Analytics, WorkOverview | FE2-11 | Số đếm dữ liệu rỗng/biên; không suy ra doanh thu |
| N06, mọi bước | FR-W13; US-W26 | PortalProvider, RPC/RLS/Realtime | FE1-11; FE2-12; BE-01/07/10/11/14 | Hai tài khoản/máy, transaction, conflict, logout |
| Mọi nhu cầu | FR-W14; US-W27/28 | Shell/ui/styles, Settings, Help, Payment | FE1-11/12; FE2-02/12; BE-12/13 | Responsive/states, giới hạn dịch vụ và triển khai |

## Nguồn và bằng chứng

- Phạm vi: [PRD](PRD.md), yêu cầu của người phụ trách và [MediCare Plus](https://github.com/nguyenthaison2408/medicare-plus) làm tham khảo.
- Giá trị/nhu cầu: [Problem Statement](../research-discovery/findings/problem-statement.md), [Assumptions](../research-discovery/assumptions.md), [sổ nguồn](../research-discovery/findings/competitor-analysis.md#phu-luc-nguon).
- Màn: [Screen Map](../implementation/FRONTEND-SCREEN-MAP.md).
- Mã: [apps/web/src](../../apps/web/src/), [migration](../../supabase/migrations/).
- Local: [unit/domain](../../apps/web/src/domain/model.test.ts), [calendar rules](../../apps/web/src/portal/availability.test.ts), [browser](../../apps/web/e2e/product.spec.ts), [SQL/RLS](../../apps/web/scripts/test-database.mjs).
- Kết quả: [báo cáo web](../implementation/reviews/WEB-REVIEW-2026-12-04.md).
- Cloud: [baseline hosted/local](../implementation/evidence/2026-12-09/round-02-fix-verification/baseline.json), không thay UAT.
- UAT: [kế hoạch/kết quả](../uat/README.md), hiện NOT_RUN.
- AC: [84 dòng sign-off](AC-SIGNOFF.csv), cần gắn test case cụ thể và người review.

## Truy vết lúc bàn giao

Mỗi PR ghi task → story/AC → thay đổi → lệnh/tình huống kiểm tra → actual/bằng chứng → giới hạn. Mỗi bug ghi AC bị ảnh hưởng và kết quả retest. Không suy ra mọi AC trong story đều đạt chỉ vì một ca tương tự đã qua.

## Chuẩn bị nghiệm thu hiện hành
[AC-READINESS](reviews/AC-READINESS.csv) nối đủ 84 AC tới 12 scenario. Trong lượt mới có 15 dòng được rà lại kỹ thuật; 69 dòng giữ nguồn baseline và ghi rõ chưa rà lại. Tất cả AC vẫn chưa ký. [Quy tắc nguồn](../uat/EVIDENCE-RECORDS.md) cho phép ghi actual có nguồn, không tự biến test kỹ thuật thành chữ ký.
