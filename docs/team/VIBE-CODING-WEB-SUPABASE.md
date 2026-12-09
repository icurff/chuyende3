# Phân công Healthcare Portal — 3 người phát triển + QA

## Phạm vi và điểm bắt đầu

Healthcare Portal là sản phẩm web cuối kỳ cho bốn vai trò. Frontend dùng React/TypeScript/Vite; backend dùng Supabase Auth/PostgreSQL/RLS/RPC/Storage/Realtime. Research, Design, PRD và mã nguồn phải cùng tham chiếu [lộ trình](../PROJECT-ROADMAP.md), [PRD](../product-requirements/PRD.md) và [Design System](../design-prototype/DESIGN.md).

Bản nền đã có các màn và test cục bộ. Project Supabase, danh mục và tài khoản QA đã được cấu hình; một số luồng đã được kiểm chứng trên hosted, nhưng chưa nghiệm thu toàn bộ AC. Công việc được giao là nhận trách nhiệm phần tương ứng, review/hoàn thiện/tích hợp và bàn giao bằng chứng, không chỉ chạy lại rồi coi mọi AC đã hoàn tất.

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

## Việc bắt đầu tiếp theo

Phân công chi tiết nằm ở cuối file của từng thành viên. Đây là các bước sửa lỗi/hoàn tất task gốc, không tự tăng số task Done.

| Người | Bắt đầu ngay | Tiếp theo | Điều kiện bàn giao |
|---|---|---|---|
| TV1 — thuan09523 | FE1-F01: cập nhật và tự test PR #5/#6; FE1-F02: hoàn thiện PR #12/#15 | PR #8/#11 sau BE-F01; PR #14 sau BE-F02; FE1-F03 visual/Auth và PR #16 | Từng PR nhỏ hết conflict, có test thực thi và bằng chứng theo AC |
| TV2 — il2dottore | FE2-F01: luồng chuyên môn trên hosted; FE2-F03: typography, badge, focus/UI chung | FE2-F02: stale, hai phiên, upload/lưu lỗi cùng TV3 | Ảnh/log role thật, dữ liệu đúng lượt và ca bị từ chối; sửa lỗi tái hiện được |
| TV3 — icurff | BE-F01: Issue #7/#10; BE-F03: probe bucket private và kiểm tra kết nối | BE-F02: Issue #13; BE-F04: ghép luồng và race/redirect/deploy smoke | Migration mới, SQL test + RPC hosted; contract/runbook và bằng chứng allowed/denied |
| Bạn — QA/sửa lỗi | Review từng bản bàn giao, tái hiện bug và xác nhận AC | Retest bản sửa và quyết định merge | Không nhận toàn bộ task Done chỉ từ số test hoặc có PR |

### Phụ thuộc và quyền sửa file

- Ba người bắt đầu song song trên phạm vi riêng. TV1 không cần chờ backend để sửa UI/test fixture; chỉ chờ để nghiệm thu ràng buộc server.
- TV3 xử lý BE-F01 → BE-F02 tuần tự vì cùng thay portal_save_entry. Không sửa migration đã áp dụng; kiểm tra dữ liệu cũ trước constraint mới.
- TV2 giữ Shell, RequestDetail, ui/style/token chung. TV1 thống nhất phần Shell của PR #16 với TV2 trước khi cùng sửa.
- TV3 giữ PortalProvider, Supabase/RPC/policy và contract. Nếu TV1/TV2 cần thay adapter chung, ghi yêu cầu payload/error trước.
- Không lấy các PR đang Draft làm dependency ngầm. Mỗi PR cập nhật main, ghi dependency và giải quyết conflict tracker mà không làm mất nhiệm vụ của người khác.
- Tài khoản/mật khẩu QA và env giữ ở local/kênh riêng, không dán vào GitHub. Nếu thử check-in, tạo lịch QA đúng ngày thử; lịch seed cũ không tự đổi ngày.

### Điểm kiểm tra hiện tại

- Main fa72a63: build pass, 31 unit test và 49 SQL/RLS test cục bộ pass.
- Smoke web local với Supabase thật: lịch (3 đang theo dõi, 1 đã có hồ sơ), gia đình (2 hồ sơ patient A), phiếu, kết quả/signed URL và hội thoại hiển thị; không có pageerror trong lượt thử.
- Kết quả read-only hosted gần nhất: 17 kiểm tra Auth/role/visibility pass. Ca Realtime riêng đã nhận một sự kiện preference; chưa thay kiểm thử hai trình duyệt hoặc toàn bộ Realtime.
- CI Web checks và Vercel deployment của main đã success; cần tiếp tục smoke URL deploy và Auth/email, không còn ghi chặn là chưa có deployment.
- probe:cloud vẫn exit 1 do phân loại bucket private như missing; BE-F03 xử lý. Production build có cảnh báo chunk lớn; ưu tiên đúng dữ liệu/quyền trước tối ưu.
- Các issue #7/#10/#13 vẫn mở. Test hiện có pass không có nghĩa đã kiểm tra được các quy tắc còn thiếu.
