# Gate release — còn chờ quyết định của nhóm
| Gate | Đã có | Còn thiếu |
|---|---|---|
| URL/SHA/config/migration | Candidate 753becd identity clean, bundle backend khớp; CI/Vercel #65 đạt; hosted ledger 8/8 khớp | Nhóm chọn môi trường; Auth URL config có nguồn |
| 84 AC | Register/traceability chuẩn bị | 84 NOT_SIGNED_OFF; reviewer/quyết định thật |
| Quyền/integrity | QA read-only, Storage positive/negative, local tests có nguồn | Hosted mutation/concurrency/reconnect và defect/retest đúng scope |
| Smoke/recovery | 4/4 public; QA API read-only | Authenticated UI, email→link→reset→login thật |
| UAT/value | Scenario/runbook | Chưa có phiên người thật; chưa kết luận nhu cầu/outcome |
| Dữ liệu/vận hành | QA owner data được đọc; kế hoạch cleanup/rollback | Chưa có confirmed QA hôm nay/tương lai; quyền tạo/dọn và diễn tập |

Nguồn: [evidence](../implementation/evidence/release-readiness/README.md), [môi trường](../uat/ENVIRONMENT-SHEET.md). Local/stub/hosted chỉ đọc/UAT là các phạm vi khác nhau.
**Chưa đủ bằng chứng đề nghị bàn giao toàn bộ; chưa có quyết định nghiệm thu/release thật.** Dirty đã sửa và SHA candidate đã xác minh, không tiếp tục dùng hai mục đó làm blocker.
Sau khi có thật mới ghi URL/SHA nhóm chọn, nguồn ledger/config, AC/defect/UAT/recovery, người có quyền, quyết định/lý do và follow-up. Không tự điền tên/ngày ký. Merge công cụ/hồ sơ không đóng #23/#27.

[Management review](../implementation/evidence/release-readiness/MANAGEMENT-REVIEW.md): ledger/RLS/Storage/publication đã đọc. Advisors còn 4 nhóm warning và 3 info; cần review guard/ACL của SECURITY DEFINER, bảo vệ mật khẩu rò rỉ và hiệu năng, không tự coi warnings là đã được xử lý. Gate vẫn chưa được người có trách nhiệm quyết định.

## Kết quả sau xử lý advisors
[Migration/test/advisors trước-sau](../implementation/evidence/advisor-hardening/README.md): 9 migration đã ghi ledger; public definer callable = 0, initplan/deny audit/FK index đã sửa. Còn 1 warning mật khẩu vì Free chưa hỗ trợ và 1 info unused index (giữ index owner/peer/FK có chủ đích). Không coi warning trả phí đã được bật, không tự nâng gói. Gate môi trường/Auth redirect/email/UAT/AC/bàn giao vẫn chưa đủ.
