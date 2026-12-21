# Phiếu môi trường UAT — #23
**Candidate kỹ thuật đã kiểm; nhóm chưa chọn môi trường UAT.** Người phụ trách nguyenthaison2408.

| Mục | Quan sát có nguồn | Phần còn thiếu |
|---|---|---|
| URL/SHA | https://chuyende3.vercel.app; 753becd10539cf1e9b5343667650c9f2746ea830, workingTree clean | Nhóm chọn môi trường |
| Frontend → backend | Bundle project dqtmyvhmziiqctrqgtmg/public key khớp cấu hình kiểm; CORS chấp nhận origin | Không đọc env quản trị Vercel |
| Auth | Settings HTTP 200; mailer_autoconfirm false; 5 QA login/role đúng trong verify-cloud | Site URL/redirect allowlist, thư thật |
| Migration | Hosted ledger 9 migration: 001–008 + 20261220092556 advisor_hardening, tên/version khớp repo | Không suy ra toàn bộ schema không drift; nhóm chưa chọn môi trường |
| Patient QA | Đọc riêng bằng owner A/B: 9 family/medicine/dose; không thấy ngày sai/dose mồ côi trong tập đã đọc | Không suy ra đủ mọi scenario |
| Lịch QA | 25 request A/B; 4 confirmed quá khứ; confirmed hôm nay/tương lai = 0 | Thiếu lượt hợp lệ cho tiếp đón |
| Storage | Doctor và patient owner tải tệp QA hiện có; patient khác bị chặn | Chưa thử upload mới/luồng UI |
| Realtime | SUBSCRIBED kênh owner; hosted publication có 4 bảng portal dự kiến | Event delivery NOT_RETESTED; không mutation |
| Cleanup | Có kế hoạch chỉ theo ID phiên được phép tạo | Chưa diễn tập/xóa dữ liệu |

Nguồn có timestamp: [gói evidence](../implementation/evidence/release-readiness/README.md). Alias có thể đổi sau quan sát; các kết quả này không phải xác nhận UAT.
Theo [runbook](ENVIRONMENT-HANDOFF.md), người có quyền chạy [SELECT ledger](VERIFY-HOSTED-LEDGER.sql) trên project được chọn rồi review với migrations. Đã SELECT trực tiếp ledger/RLS/bucket/publication qua kết nối Supabase; không ghi là đã thực thi nguyên văn toàn bộ script bàn giao. Chốt Auth URL config, account/mailbox, ID/ngày/cleanup trước khi xin phép tạo lượt QA. Không seed/reset/repair hoặc sửa ngày lịch cũ.

Các ghi nhận “chưa xác minh SHA” và “hai patient đều không có dữ liệu” đã được thay bằng quan sát có nguồn. [Bản trước](https://github.com/icurff/chuyende3/blob/753becd10539cf1e9b5343667650c9f2746ea830/docs/uat/ENVIRONMENT-SHEET.md) giữ lịch sử.

Đối chiếu mới: [hosted management review](../implementation/evidence/release-readiness/MANAGEMENT-REVIEW.md). Ledger không còn UNAVAILABLE; Site URL/allowlist và review cảnh báo advisors vẫn còn chờ.

[Advisor hardening](../implementation/evidence/advisor-hardening/README.md) đã áp dụng và kiểm lại; còn leaked password protection do gói Free và thông tin unused index giữ có chủ đích. Không lấy các cảnh báo đã sửa làm blocker mới.
