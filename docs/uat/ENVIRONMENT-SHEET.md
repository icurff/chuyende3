# Phiếu môi trường UAT (SPR-04, issue #23)

**Chờ nhóm xác nhận môi trường UAT.** #23 được mở lại khi review vì trạng thái Done chưa có đủ bằng chứng. [Review tích hợp](../implementation/reviews/INTEGRATION-PR49-59.md) ghi kiểm tra QA chỉ đọc mới; các mục chưa kiểm không được tự đổi thành đạt.

| Mục | Giá trị đề xuất | Kiểm ngày 18/12 |
|---|---|---|
| URL | `https://chuyende3.vercel.app` | Mở được; [có các sửa của PR #19](../implementation/evidence/2026-12-18/hosted-bundle-markers.json) |
| SHA | `main` sau khi quyết định PR #57 (hiện 98f8462) | Chưa đọc được SHA đang chạy |
| Production hay preview | Cần chốt | Chưa kiểm |
| Migration | 001–008 | Chưa kiểm lại; chỉ có ghi nhận cũ |
| Tài khoản | `qa.patient.a`, `qa.patient.b`, `qa.reception`, `qa.doctor`, `qa.admin` (domain QA) | verify-cloud đăng nhập được năm tài khoản QA, role từ DB đúng (chỉ đọc) |
| Doctor UID | `bs-lan` liên kết `qa.doctor` | verify-cloud đối chiếu đúng doctor UID |
| Catalog, Storage, Realtime | Theo seed và migration 004 | Catalog đọc được; tệp QA tải đúng quyền và chặn khác owner; Realtime SUBSCRIBED, chưa thử event delivery mới |
| Dữ liệu | Chỉ dữ liệu giả | Hai owner QA trả 0 family/medicine/dose; chưa sẵn sàng các tác vụ cần bản ghi này |
| Dọn dữ liệu | [supabase/README.md mục 9](../../supabase/README.md) | Chưa diễn tập |

## Cách kiểm

Người có mật khẩu QA đặt `QA_SEED_PASSWORD` trong shell rồi chạy `npm --prefix apps/web run verify:cloud` (mặc định chỉ đọc). Không đưa secrets vào Git.

## Cần quyết định trước khi seed

`supabase/README.md` dặn chỉ seed tài khoản QA trên project QA, không dùng production. Nếu URL trên là bản bàn giao và dùng chung backend, nhóm phải xác nhận project nào là QA. Chú thích trong `seed-cloud.mjs` còn ghi migration 001–005; hiện đã tới 008.

QA xác nhận dùng được (chưa điền): …; ngày: ….

## Đầu mối và giới hạn hiện hành
Người phụ trách #23 hiện là nguyenthaison2408. Trong lượt rà Draft đã chạy lại verify:cloud mặc định chỉ đọc: 17 kiểm tra đạt, không mutation hosted. Đây là kiểm Auth/role/catalog/quyền trong phạm vi script, không xác nhận ledger đang chạy, URL-SHA deployment, data cho đủ 12 scenario, Storage event hoặc môi trường đủ UAT.
[Bàn giao scenario→AC/dữ liệu](SCENARIO-AC-HANDOFF.csv) ghi điều kiện từng tác vụ. URL alias vẫn chưa được chứng minh đúng SHA; chưa đổi đề xuất thành môi trường được nhóm chấp nhận.
Các bảng có ngày phía trên là nguồn lịch sử, không phải kết quả chạy mới.


## Dữ liệu QA được đếm lại
Nguồn [exact HEAD counts theo RLS](../implementation/evidence/task-progress/hosted-readiness.json) ghi thời điểm thực tế, không là số liệu vận hành hoặc số người nghiên cứu. Patient A hiện có 2 family, 3 medicine, 3 dose, 2 record, 3 lab; patient B có 1 family, 0 medicine/dose/record/lab. Như vậy ghi nhận “hai owner đều 0 family/medicine/dose” phía trên chỉ là lịch sử.
Các số đếm không xác nhận nội dung/ID/ngày của từng ca đã đủ hoặc đã chạy UAT; reception đọc 0 record/lab trong khi doctor/admin thấy dữ liệu là phạm vi quan sát đọc, không thay đầy đủ ma trận quyền.
Người phụ trách xác nhận chưa chọn môi trường UAT/hộp thư thử riêng. [Công cụ build identity](../release/BUILD-IDENTITY.md) mới ở nhánh triển khai, chưa mặc định đã có trên URL thật. Ledger và event Realtime chưa kiểm ở lượt đếm này.
