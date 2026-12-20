# Healthcare Portal — Product Backlog

Ưu tiên dưới đây là thứ tự tích hợp/nghiệm thu cho project đã chọn. P0 bảo vệ luồng lõi và quyền; P1 hoàn thiện chức năng trong phạm vi; không suy ra nhu cầu thị trường từ nhãn ưu tiên.

## Trạng thái chung

Có mã và bằng chứng local/hosted tại [CURRENT-STATE](../course/CURRENT-STATE.md). [Sprint bổ sung](../agile/SPRINT-PLAN.md) là đề xuất, chưa phải lịch/estimate nhóm đã nhận. Cột Done phải do nhóm/QA ghi theo AC và bằng chứng, không suy từ tài liệu này.

| Epic | Story | Ưu tiên | Owner chính / phối hợp | Phụ thuộc và đầu ra |
|---|---|---|---|---|
| E01 — Nền và Auth | US-W01/21/26 | P0 | TV3 nền; TV1 UI; TV2 guard | Project, migration, tài khoản, role và hợp đồng dữ liệu |
| E02 — Danh mục/chọn lịch | US-W02/03/04/22 | P0 | TV1 patient; TV2 admin; TV3 RPC | E01, danh mục được cấu hình; chọn slot đúng lịch |
| E03 — Yêu cầu/đổi/hủy | US-W05/06/07/08/09/10 | P0 | TV1 + TV2; TV3 domain | E01/E02; thao tác xuyên tài khoản, đủ nhánh stale/conflict |
| E04 — QR/tiếp đón | US-W11/12 | P0 | TV1 phiếu; TV2 quầy; TV3 transaction | E03; đúng ngày, một lượt, số server cấp |
| E05 — Khám/kết quả | US-W13/14/15 | P0 | TV2 ghi; TV1 đọc; TV3 quyền/tệp | E04 và doctor UID; đúng phân công, hồ sơ/tệp riêng tư |
| E06 — Gia đình | US-W16 | P0 cho định danh/đặt hộ | TV1; TV3 quyền/ID | E01/E03/E05; không gộp người theo tên |
| E07 — Thuốc/nhật ký | US-W17/18 | P1 | TV1; TV3 entity | E01/E06; dữ liệu theo tài khoản, không sinh chỉ định |
| E08 — Trao đổi/cập nhật | US-W19/20 | P1, quyền P0 | TV1 patient; TV2 doctor; TV3 chat/realtime | E01; hội thoại đầu tiên, quyền và reconnect |
| E09 — Quản trị | US-W23/24/25 | P0 quyền; P1 đánh giá/báo cáo | TV2; TV3 trusted RPC | E01/E05; không tự cấp quyền, duyệt có kiểm soát, số liệu thực có |
| E10 — Chất lượng/hỗ trợ | US-W27/28 | Xuyên suốt | TV2 nền; TV1 các màn; TV3 lỗi dữ liệu | Mỗi epic có states/responsive; giới hạn tích hợp trung thực |

## Chặng bàn giao

1. **A — Đồng nhất đầu vào:** đọc Vision/Journey/PRD, nhận task, rà hợp đồng và màn hình. Hai bạn FE dùng local để hoàn thiện trong lúc TV3 chuẩn bị cloud.
2. **B — Nền dùng chung:** hoàn tất project/migration/Auth/role, liên kết doctor; hai tài khoản đọc/ghi đúng danh mục.
3. **C — Lát cắt đặt lịch:** E02/E03/E06 và quyền; đủ gửi → đề nghị → phản hồi → chốt → hủy.
4. **D — Lát cắt khám:** E04/E05; QR/tiếp đón → khám → phiếu/tệp → người bệnh đọc.
5. **E — Hoàn thiện và bàn giao:** E07–E10, kiểm tra quyền/xung đột/reconnect, dữ liệu giả, deployment, tài liệu và trình bày.

Đây là mốc phụ thuộc, không phải số tuần hoặc cam kết thời gian.

## Điều kiện Ready cho một task

Có story/AC, file hoặc RPC phụ trách, dữ liệu cần dùng, quyền, lỗi cần xử lý, phụ thuộc và người nhận. Nếu thiếu hợp đồng với bên khác thì ghi rõ trước khi sửa.

## Điều kiện Done

Có thay đổi review được hoặc kết luận review có căn cứ; tự kiểm tra phù hợp; PR gắn task/story; hướng dẫn tái hiện và bằng chứng đã loại bí mật; xử lý feedback và QA đối chiếu AC. Với cloud phải có kết quả trên project dùng chung, không chỉ local.

[Task TV1](../team/members/member-01-patient-web.md) · [Task TV2](../team/members/member-02-clinical-web.md) · [Task TV3](../team/members/member-03-supabase.md).

## Mẫu theo dõi

| Task | Người nhận | Story/AC | Trạng thái | Phụ thuộc/chặn | PR | Kết quả kiểm tra | QA |
|---|---|---|---|---|---|---|---|
| [chưa nhận] | [trống] | [trống] | Chưa bắt đầu | [trống] | [trống] | [trống] | [trống] |

Chưa có giờ công hoặc estimate được xác nhận. Không dùng commit của agent để ghi đóng góp đã thực hiện cho thành viên.
