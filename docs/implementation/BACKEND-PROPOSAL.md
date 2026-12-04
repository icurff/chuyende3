# Backend đề xuất cho Healthcare Portal

**Phương án lịch sử:** kiến trúc hiện hành dùng [Supabase](ARCHITECTURE-WEB-SUPABASE.md). Express/PostgreSQL riêng bên dưới là đề xuất trước khi người phụ trách chọn Supabase.

**04/12/2026 · Đề xuất kỹ thuật để nhóm thống nhất, chưa triển khai backend.**

## Chọn Node.js + TypeScript + Express + PostgreSQL

Đây là đề xuất theo phạm vi demo đặt lịch và nhóm 3 người triển khai, chưa biết mức kinh nghiệm backend của từng người. Dùng TypeScript cả hai phía giúp nhóm đối chiếu cấu trúc dữ liệu/trạng thái. Express có routing và middleware phù hợp xây REST API, nhưng validation, quyền và transaction vẫn cần nhóm tự xây rõ ràng ([Express chính thức](https://expressjs.com/)).

PostgreSQL phù hợp quan hệ bác sĩ, lịch, yêu cầu, đề nghị và sự kiện. Cần ràng buộc duy nhất ở database để chặn hai lượt chốt cùng khung giờ; kiểm tra phía React hoặc `SELECT` rồi `INSERT` riêng lẻ không đủ ([PostgreSQL constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)). Đây là lý do kỹ thuật đề xuất, không phải khẳng định stack này đã được kiểm thử tải cho dự án.

Có thể dùng Prisma cho schema/migration và truy cập dữ liệu; không để ORM thay thế thiết kế transaction/ràng buộc. Stack tối thiểu: Express + TypeScript, PostgreSQL, validator đầu vào, công cụ test; lựa chọn ORM do người làm backend và nhóm thống nhất.

Frontend hiện dùng React/Vite, Zod, Tailwind, React Router, Lucide; unit test Vitest, browser test Playwright. Chưa cần thêm framework backend lớn hoặc microservices cho demo hiện tại.

## Cấu trúc dự kiến

```text
apps/
  web/     # Đã có, UI và demo adapter
  api/     # Bước tiếp theo, chưa tạo
```

Frontend gọi HTTP qua một lớp repository/provider. Thay `DemoProvider.tsx` bằng API provider khi sẵn sàng; không để màn patient và staff đọc hai nguồn dữ liệu khác nhau. Type trong `apps/web/src/domain/model.ts` là mẫu nghiệp vụ hiện tại; có thể tách package chung sau khi contract ổn định. Backend tự kiểm tra quyền, validate và chuyển trạng thái dù frontend đã kiểm tra.

## Hợp đồng API dự kiến

**Đây là bản đề xuất để chia việc, chưa phải endpoint đang hoạt động.**

| Method / route | Mục đích | Kiểm tra chính |
|---|---|---|
| GET /api/doctors | Bác sĩ/chuyên khoa mẫu | Chỉ trả dữ liệu được phép công khai |
| GET /api/availability?doctorId=&date= | Lịch và giờ có thể chọn | Tính theo slot và lịch đã chốt; không giữ chỗ |
| POST /api/requests | Gửi yêu cầu | Validate, submissionId/idempotency, giờ còn hợp lệ |
| GET /api/requests | Danh sách lễ tân | Quyền staff; tìm/tính count trước lọc trạng thái |
| GET /api/requests/:id | Chi tiết/trạng thái/lịch sử | Quyền staff hoặc quyền tra cứu riêng của người đặt |
| POST /api/requests/:id/proposals | Đề nghị giờ mới | revision, trạng thái, giờ/reason, vòng mới |
| POST /api/requests/:id/proposals/:proposalId/response | Đồng ý/từ chối | Quyền người đặt, revision, đúng vòng đang chờ |
| POST /api/requests/:id/confirm | Lễ tân xác nhận | Quyền staff, revision, giờ đúng nguồn, transaction |

Create nhận `doctorId,date,requestedTime,contactName,phone,patientName,note,submissionId`. Các lệnh thay đổi tiếp theo nhận `revision`, khóa thao tác `operationId` và dữ liệu lệnh; response có request hiện hành, revision, status, requestedTime, proposal nếu có, confirmedTime nếu đã chốt, events.

Có thể dùng header `Idempotency-Key` ánh xạ submissionId khi tạo và operationId ở các thao tác sau; nhóm cần chốt một quy ước trước khi tích hợp. Cùng khóa/nội dung trả kết quả đã ghi, không sinh sự kiện mới; cùng khóa khác nội dung báo conflict. Không tự thay khóa khi chưa biết lượt trước đã lưu hay chưa.

Lỗi đề xuất: 400 dữ liệu không hợp lệ; 401/403 thiếu xác thực/quyền; 404 không tìm thấy; 409 stale revision/slot bị chiếm/vòng đề nghị không hợp lệ; 500 lỗi hệ thống không tiết lộ dữ liệu nhạy cảm. Frontend giữ form khi chưa lưu; kết quả chưa rõ phải đọc lại bằng khóa lượt trước khi retry.

## Dữ liệu và transaction

Bảng dự kiến: Doctor, ScheduleSlot, BookingRequest, Proposal, RequestEvent, OperationResult, StaffUser; thông tin người khám/liên hệ có thể snapshot trên BookingRequest cho phạm vi demo, chưa cần hồ sơ bệnh án.

Để chốt slot, dùng bảng ConfirmedSlot có unique `(doctorId,date,time)` và liên kết request duy nhất. Trong **cùng transaction**: nhận diện operation đã xử lý → kiểm tra revision/trạng thái/quyền → ghi ConfirmedSlot → cập nhật yêu cầu/revision → append sự kiện → lưu kết quả operation. Nếu conflict/rollback, không có sự kiện “thành công” hoặc trạng thái confirmed dở dang. Kiểm tra lịch mẫu và vòng đề nghị trong server; backend cần test cạnh tranh thật.

Đề nghị/phản hồi cũng lưu thay đổi + lịch sử + kết quả operation cùng transaction, kiểm tra revision có điều kiện. Khi accepted bị chiếm giờ, mở vòng đề nghị mới theo BR-06/08; không tự dùng giờ khác.

## Điều kiện trước khi mở dùng chung

Cần xác thực và phân quyền server cho lễ tân; phía người đặt cần quyền tra cứu/phản hồi bằng token riêng hoặc cơ chế được nhóm thống nhất. **Mã yêu cầu công khai một mình không đủ bảo vệ dữ liệu thật.** Không tái sử dụng công tắc “Người đặt/Lễ tân” của concept làm quyền server.

Quản lý cấu hình bằng env, chỉ commit `.env.example`; không commit token hoặc chuỗi kết nối thật. Log lỗi tránh ghi thông tin người khám. Seed và demo chỉ dùng dữ liệu giả.

Chưa cần thêm thanh toán, chẩn đoán, bệnh án hoặc SMS thật. Đây là giới hạn đề xuất để hoàn thành demo học phần, không phải tuyên bố đủ điều kiện vận hành y tế.
