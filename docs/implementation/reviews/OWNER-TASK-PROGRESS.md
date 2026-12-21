# Thực hiện tiếp #20–#31

Trạng thái hiện hành #23/#27: đóng theo [DELIVERY-SCOPE](../../release/DELIVERY-SCOPE.md) và [selected hosted QA](../evidence/selected-release-qa/README.md). Các dòng/bằng chứng bên dưới giữ phạm vi lịch sử PR #64, không phải các blocker hiện tại của hai task.
Chủ trì nguyenthaison2408; thực hiện phân tích/sửa/test bằng agent. Mã nền trước lượt này: cc32708. Đầu ra ở nhánh triển khai cần review trước khi dùng như phần đã merge/deploy. Không có người tham gia, meeting hay chữ ký mới được tạo.

| Task | Phần đã thực hiện trong lượt này | Phần chưa thể kết luận |
|---|---|---|
| #20 | Giữ OP-01 là đề xuất từ nguồn cũ; đối chiếu phạm vi công cụ kiểm chứng với A01/A04, tách dữ liệu QA khỏi nhu cầu | Cần nhóm quyết định vấn đề/mục tiêu và người thật kể sự việc |
| #21 | Bỏ gate bắt meeting log luôn trống, thêm schema nguồn/kiểm tra event và đưa vào CI | PO/SM, Goal, lịch/capacity/đồng ý Charter vẫn cần từng người |
| #22 | Tập trung đầu vào còn thiếu và liên kết kịch bản/consent trong OWNER-NEXT-INPUTS | Chưa tuyển/liên hệ/phỏng vấn ai; không thêm mã người hoặc evidence giả |
| #23 | Đếm chính xác dữ liệu QA theo RLS cho 5 role, ghi error khác 0; thêm build metadata và tool đối chiếu SHA | Chưa chọn môi trường; ledger, data theo đúng ID/ngày, build deployed và cleanup chưa đủ |
| #24 | Nối đủ 84 AC tới 12 scenario; bổ sung doctor detail, unpaid và tài khoản vào phiếu phù hợp; validator nhận nguồn UAT khai báo thay vì bắt sổ trống | Chưa có người thật/consent/URL-SHA được chọn; RESULTS vẫn trống |
| #25 | Smoke mới các trang Auth public; công cụ kiểm identity phân biệt trang HTML/redirect với metadata | Chưa có QA mailbox/account riêng; chưa kiểm thư → link → reset → login thực |
| #26 | Rà lại 15 AC lỗi thời sau merge, có nguồn test đúng phạm vi; thêm AC-READINESS cho đủ 84, giữ 69 dòng còn lại là baseline chưa rà lại ở lượt này | Cả 84 vẫn NOT_SIGNED_OFF; không ký hộ hoặc cho rằng mapping = đã test đủ |
| #27 | Build thành công với build-info.json; HTTP local kiểm đúng schema và trạng thái dirty; public smoke 4/4 | URL công khai chưa có endpoint JSON; chưa chốt môi trường/ledger/UAT/AC/email hoặc release |
| #28 | Phân biệt dữ liệu test sẵn có và output kỹ thuật với BG-01..03 chưa đo; không suy KPI/hiệu quả từ số đếm | Cần baseline/quy trình thực, nguồn nghiên cứu/UAT và người review |
| #29 | Giữ 9 dòng tự khai và nguồn phân công, không tạo xác nhận của thành viên | Từng người phải tự khai/review; assignee không là bằng chứng công sức |
| #30 | Áp dụng PO/BA/Dev/QA vào công việc thật: đọc nguồn, rà AC, sửa công cụ, chạy test; giữ executor=agent | Chưa thay lượt thành viên thực hành/hiểu và review độc lập |
| #31 | Sửa hướng dẫn meeting/rehearsal để cho ghi nguồn thật; chuẩn bị cách xác định phiên bản và phần demo bị chặn | Chưa có tổng duyệt, thời lượng, Review/Retro hoặc action của người tham gia |

## Kiểm tra đã thực hiện
- 60 unit: 47 sẵn có + 5 build identity + 8 kiểm tra HTTP identity. Không dùng mẫu số này làm tỷ lệ AC/người dùng.
- 30 test Python cho provenance UAT/meeting/AC; fixtures ở thư mục tạm, không điền sổ actual.
- Build và format đạt; asset metadata có đúng năm trường whitelist. Check local ghi source dirty, không giả xác minh production.
- [Public smoke](../evidence/task-progress/public-smoke.json) 4/4, không login/ghi dữ liệu; chưa xác minh SHA và chưa chọn làm UAT.
- [Đếm QA chỉ đọc](../evidence/task-progress/hosted-readiness.json) có số đếm thực theo role. Patient A có 2 family/3 medicine/3 dose; đây là dữ liệu test, không phải số người nghiên cứu.
- [Probe build công khai](../evidence/task-progress/public-build-probe.json) BLOCKED: HTTP 200 trả nội dung khác JSON; feature mới chưa deploy. [HTTP artifact local](../evidence/task-progress/local-build-info.json) chỉ xác nhận cấu trúc asset.

## Các nguồn bàn giao
[84 AC readiness](../../product-requirements/reviews/AC-READINESS.csv) · [Quy tắc ghi actual](../../uat/EVIDENCE-RECORDS.md) · [Build identity](../../release/BUILD-IDENTITY.md) · [Đầu vào cần nhóm bổ sung](../../agile/OWNER-NEXT-INPUTS.md).
Không đổi schema/RPC/RLS/Storage/Realtime hoặc source UI lâm sàng. Công cụ kiểm chứng nguồn khai báo không xác thực lời nói của người tham gia; reviewer phải đối chiếu nguồn và phạm vi trước quyết định.

## Review trước merge PR #64
Đã tái hiện và sửa: AC phải thuộc story của scenario (kể cả ký pháp US-W02/03); PASS tổng hợp phải cùng origin và SHA; notes không được tự trỏ manifest hoặc chỉ có khoảng trắng; URL môi trường không chứa credentials/query/fragment; metadata thiếu hoặc sai builtAt bị BLOCKED. Bổ sung 5 test Python và 2 unit test HTTP (tổng tương ứng 30 và 60).

Chạy lại local: 115 kiểm tra SQL/RLS trên PGlite đạt; 17 test công cụ cloud bằng stub đạt; 126 tệp tài liệu hợp lệ; format và production build đạt (còn cảnh báo kích thước bundle). Những kết quả này không thay thế kiểm thử hosted Auth/Storage/Realtime.

Đọc Supabase ở 2026-12-20T08:28:49.044Z: cả 5 QA login và role khớp, các exact HEAD count đều đọc được. Số requests theo patientA/patientB/reception/doctor/admin lần lượt 24/1/25/17/25. Không sửa dữ liệu; cleanup chỉ scope local. Chưa kiểm migration ledger, tải Storage hoặc luồng sự kiện Realtime trên hosted trong lượt review này.
