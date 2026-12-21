# Sổ deployment và candidate
| Mục | Quan sát có nguồn |
|---|---|
| Candidate URL | https://chuyende3.vercel.app — chưa được nhóm chọn cho UAT |
| SHA | 753becd10539cf1e9b5343667650c9f2746ea830 |
| Nguồn deploy | PR #65 merge main; Vercel status success; HTTP metadata đúng SHA/clean |
| Backend | Bundle khớp project dqtmyvhmziiqctrqgtmg/public key kiểm; chưa đọc env dashboard |
| Smoke | 4/4 public sau merge; không authenticated UI |
| Hosted QA | verify-cloud 17/17 read-only; Storage positive/negative và Realtime subscription có nguồn |
| Ledger hosted | 8/8 name/version khớp 001–008 qua Supabase; RLS/bucket/publication có nguồn management |\n| Chưa xác nhận | Site URL/allowlist, xử lý/review advisors, email/event delivery/UAT/84 AC/release |

Nguồn timestamp và giới hạn: [evidence](../implementation/evidence/release-readiness/README.md). Đây là quan sát bản tự deploy từ Git, không ghi agent đã tự cấu hình dashboard. Các PR/kết quả cũ là lịch sử; xem [sổ trước](https://github.com/icurff/chuyende3/blob/753becd10539cf1e9b5343667650c9f2746ea830/docs/release/DEPLOYMENT-REGISTER.md).
Theo [runbook](../uat/ENVIRONMENT-HANDOFF.md), chốt origin/SHA với nhóm; đối chiếu backend/ledger/redirect, dữ liệu và quyền cleanup; review từng [gate](RELEASE-GATE.md). #23/#27 vẫn mở.
Rollback là kế hoạch chưa diễn tập: người có quyền chọn known-good deployment đã kiểm tương thích schema hiện tại. Không rollback DB hoặc chạy down migration tự động.

[Đối chiếu hosted management](../implementation/evidence/release-readiness/MANAGEMENT-REVIEW.md) gỡ blocker không đọc được ledger, không thay quyết định môi trường/bàn giao.

Backend hiện thêm migration 20261220092556_advisor_hardening; [source ledger/advisors và hosted read-only](../implementation/evidence/advisor-hardening/README.md). Các snapshot frontend/8 migration phía trên giữ thời điểm cũ; code/frontend API contract vẫn tương thích, chưa có quyết định UAT/release.
