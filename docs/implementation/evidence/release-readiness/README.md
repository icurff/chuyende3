# Bằng chứng phần có thể làm của #23/#27
Candidate https://chuyende3.vercel.app, SHA 753becd10539cf1e9b5343667650c9f2746ea830. Timestamp trong từng tệp; nhóm chưa chọn môi trường UAT.

| Tệp | Phạm vi |
|---|---|
| [public-config.json](public-config.json) | Đọc index/script, so project/public key, Auth public settings/CORS; identity chạy lại |
| [production-identity.json](production-identity.json) | Metadata sau merge #65, SHA khớp/clean |
| [production-smoke.txt](production-smoke.txt) | Playwright 4 public route/reload sau merge #65; không login UI |
| [hosted-readonly.json](hosted-readonly.json) | Đúng owner A/B: 9 dòng, không thấy ngày sai/orphan; doctor/owner tải được, khác owner bị chặn; SUBSCRIBED |
| [verify-cloud.json](verify-cloud.json) | Hosted read-only 17/17; loại chi tiết email/ID khỏi bản chia sẻ |

Không công bố nội dung hồ sơ/email/UUID/token/signed URL. Signed URL thời hạn ngắn chỉ trong bộ nhớ để kiểm tải tệp QA. Không seed/mutation/xóa dữ liệu; Auth cleanup local.
QA ngày Việt Nam 2026-12-20: confirmed hôm nay/tương lai = 0, 4 confirmed quá khứ trong 25 request A/B. Không sửa ngày để demo.
Lượt read-only ban đầu chưa đọc ledger. Sau kết nối Supabase, [management review](MANAGEMENT-REVIEW.md) đã đối chiếu 8/8 và cấu trúc/grants/advisors. Site URL/allowlist/SMTP/email delivery, event mutation mới, UAT/sign-off vẫn chưa có. passed của inspector chỉ áp dụng phạm vi đọc có positive control, không có nghĩa đủ ca UAT.

Tái kiểm: [public inspector](../../../../tools/inspect-public-release.py), [hosted inspector](../../../../tools/inspect-release-readonly.mjs), [runbook](../../../uat/ENVIRONMENT-HANDOFF.md). Chi tiết thô giữ local-only.
