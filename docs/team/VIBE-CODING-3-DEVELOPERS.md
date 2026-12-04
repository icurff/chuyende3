# Phân công Vibe Coding: 3 người triển khai + người phụ trách QA

**Cập nhật phạm vi 04/12:** dùng [phân công web + Supabase](VIBE-CODING-WEB-SUPABASE.md). Nội dung dưới đây là phương án trước khi mở rộng sản phẩm.

**04/12/2026 — phương án theo yêu cầu mới.** Nhóm học phần vẫn có thể gồm 9 người; kế hoạch triển khai này chỉ chia cho **3 người làm sản phẩm**, còn **bạn giữ QA + sửa lỗi**. Chưa có tên người nhận hoặc estimate thật.

## Công nghệ và điểm bắt đầu chung

Frontend đã dựng: React + TypeScript + Vite + Tailwind trong [apps/web](../../apps/web/README.md). Backend đề xuất: Node.js + TypeScript + Express + PostgreSQL; Prisma hỗ trợ schema/migration nếu nhóm chọn dùng. Đọc [đề xuất backend](../implementation/BACKEND-PROPOSAL.md).

Cả 3 người chạy concept và đọc PRD/BUSINESS-RULES trước khi nhận việc. Dùng type/trạng thái trong `src/domain/model.ts` làm điểm đối chiếu hợp đồng; backend vẫn phải xác thực lại. Không tự mở rộng sang thanh toán, bệnh án, video khám hoặc thông báo thật.

## Thành viên 1 — Frontend phía người đặt

**Sở hữu chính:** `src/pages/Booking.tsx`, `Lookup.tsx`, phần người đặt trong `components/RequestDetail.tsx`.

Việc cụ thể:
1. Rà soát nội dung và giao diện đặt lịch với nhóm từ bản concept hiện có. Giữ tách người liên hệ và người khám.
2. Hoàn thiện validation/focus lỗi, thay bác sĩ/ngày xóa giờ nhưng giữ form, trạng thái đang gửi/thử lại và lưu mã yêu cầu.
3. Hoàn thiện tra cứu, màn không tìm thấy, phản hồi đúng vòng đổi giờ; không tự xác nhận khi đồng ý.
4. Khi API sẵn, nối luồng tạo/tra cứu/phản hồi qua lớp data chung, không gọi localStorage trực tiếp ở màn hình.
5. Chỉnh responsive và bàn phím của các màn phụ trách; thêm kiểm thử khi có thay đổi hành vi.

**Đầu ra:** PR frontend người đặt, ảnh trước/sau khi thay giao diện, các AC được đối chiếu, kết quả test liên quan.

**Điều kiện bàn giao:** gửi → tra cứu cùng mã hoạt động; nhập cho người thân giữ đúng dữ liệu; chấp nhận/từ chối không mất giờ gốc; lỗi không báo thành công; không có dữ liệu thật.

## Thành viên 2 — Frontend phía lễ tân và thành phần chung

**Sở hữu chính:** `src/pages/Reception.tsx`, phần lễ tân trong `components/RequestDetail.tsx`, `components/ui.tsx`, `Shell.tsx`, `styles.css`.

Việc cụ thể:
1. Hoàn thiện danh sách desktop và thẻ mobile, tìm/lọc/đếm theo BR-12; phân biệt trống thật với không khớp bộ lọc.
2. Hoàn thiện chi tiết, đề nghị giờ mới có lý do, xác nhận đúng nguồn giờ và đường xử lý giờ đã đồng ý bị hết chỗ.
3. Giữ thành phần button/form/badge/card và token thống nhất với DESIGN.md. Kiểm tra các trạng thái disabled/error/empty.
4. Phối hợp người 1 tại file chi tiết dùng chung; tách thành phần khi cần, tránh cùng sửa một đoạn trong cùng thời điểm.
5. Phối hợp người 3 hiển thị lỗi 409/stale revision, loading và refetch dữ liệu hiện hành; không giữ một store riêng cho lễ tân.

**Đầu ra:** PR frontend lễ tân/thành phần chung, bằng chứng responsive, đối chiếu trạng thái và luồng lỗi.

**Điều kiện bàn giao:** số đếm đúng từ khóa; chờ phản hồi không cho ghi đè; confirmed khóa thao tác; hiển thị đúng giờ chốt; không tràn ngang trang.

## Thành viên 3 — Backend và tích hợp dữ liệu

**Sở hữu chính dự kiến:** `apps/api/` (chưa tạo), schema/migration/seed, hợp đồng API; phối hợp ở `apps/web/src/data/`.

Việc cụ thể:
1. Chuẩn bị Express + TypeScript, cấu hình môi trường mẫu, PostgreSQL và migration; seed chỉ dùng dữ liệu giả.
2. Chốt API create/read/list/availability/propose/respond/confirm với hai bạn frontend trước khi code chi tiết.
3. Viết quy tắc chuyển trạng thái ở server, validate đầu vào, revision/proposalId, idempotency; dữ liệu và sự kiện lưu trong cùng transaction.
4. Đảm bảo mỗi khung giờ chỉ có một xác nhận bằng ràng buộc database và transaction; thử hai request cùng xác nhận.
5. Thiết kế bảo vệ route lễ tân và quyền xem/phản hồi người đặt trước khi cho nhiều người dùng. Chuyển vai trò UI không phải xác thực.
6. Tạo adapter API thay demo provider theo hợp đồng chung, xử lý 400/404/409/500 nhất quán và tài liệu chạy local.

**Đầu ra:** PR backend, migration/seed, hợp đồng API, test nghiệp vụ/tích hợp, hướng dẫn `.env.example` không chứa bí mật và bằng chứng nối luồng React.

**Điều kiện bàn giao:** luồng qua API lưu được sau reload; conflict không ghi đè; retry không tạo bản ghi/sự kiện trùng; không lộ dữ liệu ngoài quyền; database không chốt trùng slot.

## Bạn — QA + sửa lỗi

Theo lựa chọn của bạn, không gán thêm module triển khai riêng. Khi nhận PR, dùng [Business Rules](../product-requirements/BUSINESS-RULES.md), [User Stories](../product-requirements/USER-STORIES.md) và [TEST-DATA](../product-requirements/TEST-DATA.md) làm căn cứ.

Chạy build/unit/browser test, thử các luồng chính trên 375/768/1440px, ghi bug có mã yêu cầu giả, bước tái hiện, expected/actual và ảnh/log. Sửa lỗi theo phạm vi rõ ràng rồi chạy lại kiểm tra ảnh hưởng; chỉ đánh dấu AC Done khi có bằng chứng. Các lỗi chặn như chốt trùng giờ, sai người khám, sai trạng thái hoặc mất dữ liệu cần xử lý trước demo.

## Trình tự bàn giao

| Mốc | Người 1 | Người 2 | Người 3 | Bằng chứng để qua mốc |
|---|---|---|---|---|
| A — Xem concept | Rà phía người đặt | Rà phía lễ tân/tokens | Rà dữ liệu và quy tắc | Danh sách feedback; thống nhất phạm vi demo |
| B — Chốt hợp đồng | Xác nhận dữ liệu form/kết quả | Xác nhận lọc/trạng thái/lỗi | Viết schema/API và ví dụ | Cả hai phía FE dùng cùng contract |
| C — Hoàn thiện song song | Patient UI/adapter | Staff UI/adapter | API/database/test | PR riêng chạy được và có test liên quan |
| D — Tích hợp | Thử gửi/tra cứu/phản hồi | Thử xử lý/đề nghị/chốt | Nối dữ liệu chung, sửa lỗi tích hợp | Một lượt xuyên suốt dùng API thật |
| E — QA và demo | Sửa bug phía phụ trách | Sửa bug phía phụ trách | Sửa bug dữ liệu/quyền | QA xác nhận các AC đã kiểm tra; ghi rõ phần còn thiếu |

Dùng nhánh `feat/patient-ui`, `feat/reception-ui`, `feat/api-booking`; commit nhỏ, PR có phạm vi và lệnh kiểm tra. Không đẩy thẳng code chồng nhau lên main. File dùng chung và thay contract phải báo hai người còn lại trước. Chưa gán ngày/giờ hoàn thành khi chưa biết lịch rảnh và năng lực từng thành viên.
