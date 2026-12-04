# Phân công Healthcare Portal — 3 người phát triển + QA

## Phạm vi và điểm bắt đầu

Healthcare Portal là sản phẩm web cuối kỳ cho bốn vai trò. Frontend dùng React/TypeScript/Vite; backend dùng Supabase Auth/PostgreSQL/RLS/RPC/Storage/Realtime. Research, Design, PRD và mã nguồn phải cùng tham chiếu [lộ trình](../PROJECT-ROADMAP.md), [PRD](../product-requirements/PRD.md) và [Design System](../design-prototype/DESIGN.md).

Bản nền đã có các màn và test cục bộ. Chưa có project Supabase được cấu hình/kiểm chứng hosted. Công việc được giao là nhận trách nhiệm phần tương ứng, review/hoàn thiện/tích hợp và bàn giao bằng chứng, không chỉ chạy lại rồi coi mọi AC đã hoàn tất.

## Phân chia

| Người | Phụ trách | File đầu mối | Số task |
|---|---|---|---|
| [TV1](member-01-patient-web.md) | Frontend người bệnh: Auth, danh mục, đặt/lịch/QR, gia đình, hồ sơ đọc, thuốc, chat, tài khoản/hỗ trợ | portal/ các màn patient, pages/Booking/Lookup | 12 |
| [TV2](member-02-clinical-web.md) | Frontend lễ tân/bác sĩ/quản trị, component, layout/route và responsive chung | StaffPages, AdminUsers, Shell, RequestDetail, Reception, ui/styles | 12 |
| [TV3](member-03-supabase.md) | Supabase, schema/RPC/RLS, Auth, Storage, Realtime, môi trường và tích hợp | supabase/, lib/supabase, PortalProvider, domain/types dùng chung | 14 |
| Bạn | QA và sửa lỗi theo lựa chọn | Review AC/PR, ghi bug, sửa/retest và tổng hợp bằng chứng | Không gán module phát triển riêng |

Mỗi developer tự kiểm tra phần mình trước khi gửi QA. Các bạn phối hợp nghiên cứu/thiết kế theo vai trò phụ trách; nếu chưa có người tham gia thật thì giữ đúng trạng thái giả thuyết.

## Chặng bàn giao và việc có thể làm song song

| Chặng | TV1 | TV2 | TV3 | Qua chặng khi |
|---|---|---|---|---|
| A — Hiểu phạm vi/contract | FE1-01/02: P01, patient journey, review UI | FE2-01/02: P02–P04, luồng và UI chung | BE-01: hợp đồng dữ liệu/rủi ro | Thống nhất persona/journey/rules, owner và payload/error |
| B — Nền dùng chung | FE1-03: Auth/profile UI; tiếp tục patient local | FE2-09/10: UI danh mục/role; chuẩn bị khu vực chuyên môn | BE-02/03/04/07, nền BE-10 | Có project/Auth/role/doctor UID và quyền cơ bản; không chỉ giả lập local |
| C — Đặt và xử lý lịch | FE1-04/05/06/07 | FE2-03/04 | BE-05, phần BE-06/10/11 | Gửi → đổi/phản hồi → chốt/hủy đúng; hai tài khoản và conflict |
| D — Tiếp đón và khám | FE1-08 đọc kết quả | FE2-05/06/07/08 | BE-06/07/08/11 | QR → tiếp đón → khám → phiếu/tệp → người bệnh đọc đúng quyền |
| E — Hoàn thiện/bàn giao | FE1-09/10/11/12 | FE2-11/12, ghép các mảng | BE-09/10/12/13/14 | Chạy chung, đủ bằng chứng theo AC, URL/hướng dẫn, giới hạn và bug được ghi |

Chặng không quy định số ngày/tuần. Task backend quyền, lỗi và realtime cần làm xuyên các lát cắt; không dồn tới cuối.

## Hợp đồng phối hợp

1. **App.tsx, domain/model.ts, portal/types.ts, PortalProvider và RPC** là vùng dùng chung. Người sửa nêu field/enum/action thay đổi và ảnh hưởng tới các bên trong PR.
2. **RequestDetail** do TV2 điều phối, TV1 review trạng thái patient. **CommunicationPages** do TV1 điều phối, TV2 thử context doctor. Không cùng sửa một đoạn mà chưa thống nhất.
3. TV2 giữ tokens/UI chung. TV1 gửi nhu cầu đổi UI kèm ảnh và phạm vi; tránh thêm một bộ badge/form/state riêng.
4. TV3 giữ schema/role/transaction; frontend không tự sửa localStorage hoặc tin owner/role client để vượt quyền.
5. Mọi người dùng cùng project Supabase nhưng tài khoản riêng. Cấu hình public chia theo kênh nhóm; secret/service_role/mật khẩu dashboard không đưa vào repo/client.

## Một task được bàn giao như thế nào?

- Người nhận ghi tên ở [Task Tracker](TASK-TRACKER.md), đọc story/AC và phụ thuộc.
- Tạo nhánh/PR theo lát cắt; mô tả thay đổi hoặc kết luận review có căn cứ.
- Ghi cách tái hiện bằng dữ liệu giả, expected/actual, lệnh test và ảnh/log.
- Gửi review đúng đầu mối; sửa feedback và cập nhật trạng thái.
- QA đối chiếu AC/bug; chỉ hoàn tất các phần đã có bằng chứng. Còn thiếu cloud/UAT thì ghi rõ.

## Tiêu chí chung

Chạy build và test phù hợp với thay đổi. Với luồng chung, thử hai tài khoản/trình duyệt trên hosted; với quyền, thử cả gọi trực tiếp; với lỗi, kiểm tra dữ liệu và sự kiện sau thất bại. Không biến số test thành số người nghiên cứu hoặc báo toàn bộ PRD Done.

Estimate và lịch Sprint do nhóm thống nhất sau khi nhận việc. Nếu bị chặn, ghi nguyên nhân, ai cần hỗ trợ và việc độc lập có thể làm tiếp. Không tạo thay đổi code chỉ để tăng số commit.
