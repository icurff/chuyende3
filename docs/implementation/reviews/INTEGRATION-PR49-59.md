# Review và tích hợp PR #49, #55, #56, #57, #58, #59

Các PR bổ sung đối chiếu AC, hồ sơ học phần, sửa GAP-01..05 và công cụ kiểm thử. Báo cáo do agent thực hiện theo yêu cầu người phụ trách; không phải chữ ký nghiệm thu của người dùng. Trạng thái merge/SHA main hiện tại xem GitHub.

## Bản đã kiểm
[Summary](../evidence/integration-pr49-59/summary.json) ghi commit tích hợp local và Git tree apps/web, supabase. Lượt tích hợp giữ đầy đủ test:storage, test:recovery, smoke:release và ba testIgnore chuyên biệt. Không thay migration/RPC/RLS hoặc ghi dữ liệu hosted.

## Kết quả
| Lớp | Kết quả | Phạm vi |
|---|---|---|
| Format và build | Đạt | Lệnh format mặc định; LF được chuẩn hóa |
| Unit | 47 đạt | Local |
| SQL/RLS | 115 đạt | PGlite local, không phải hosted |
| Cloud script | 17 đạt | Unit/stub |
| E2E | 66 đạt; 0 fail/flaky/skipped | Chromium fixture desktop/tablet/mobile |
| Storage error/retry | 2 đạt | Auth/Storage giả, response lỗi và mất kết nối |
| Recovery | 5 đạt | Auth giả, không gửi thư hoặc đổi mật khẩu hosted |
| Hosted QA | 17 đạt | verify-cloud chỉ đọc trong cùng phiên review |
| Storage hosted | Đúng quyền tải được; khác owner bị chặn | Tệp QA đã có, không ghi/xóa tệp |
| Realtime hosted | SUBSCRIBED | Không thử event delivery qua mutation mới |
| Public smoke | 4 đạt | URL công khai; không xác minh SHA deployed |

## Các lỗi được sửa khi review
- GAP-01..05: giữ đúng định danh người được khám, hiện đúng cơ sở, ẩn cơ sở tạm dừng, lỗi tệp có nút Thử lại, trạng thái trống rõ ràng.
- Hai regression Storage tái hiện thất bại trên HealthPages.tsx cũ và đạt sau sửa. Sau khi thử lại thành công có link tệp; tệp thực sự không đính kèm vẫn hiện đúng trạng thái trống.
- Khi chạy các suite song song, thư mục kết quả dùng chung khiến trace bị xóa và báo ENOENT. Lượt đó bị dừng, không được tính là đạt; đã tách outputDir từng suite và chạy lại toàn bộ.
- Giải quyết xung đột package.json và playwright.config.ts bằng cách giữ đủ scripts và cấu hình của các PR.
- CI có Browser checks (fixture E2E, Storage), Recovery browser tests riêng. Release smoke chỉ chạy khi chọn URL qua workflow_dispatch; hỗ trợ Chromium bundled trên runner Linux. Browser checks/recovery chạy khi thay đổi code hoặc cấu hình liên quan; PR chỉ sửa tài liệu vẫn giữ Web checks và Vercel bắt buộc.

## Scrum và nghiệm thu
- #50–#54 chỉ Done theo bản sửa đã test và merge #57.
- #22/#23 mở lại vì chưa đủ evidence nghiên cứu/môi trường UAT; không dùng checkbox làm bằng chứng hoàn thành.
- #21 có phân việc cụ thể, PO/SM là đề xuất và lịch/capacity còn chờ nhóm xác nhận.
- #24/#25/#26/#27 và các task hồ sơ/đóng góp tiếp tục theo phần việc thực tế; merge tài liệu chuẩn bị không tự đóng task.
- Mười Draft PR cũ vẫn cần chủ PR quyết định rebase/lấy phần còn thiếu/đóng trùng; lượt này chỉ merge sáu PR mới.
- Snapshot cũ trong repo được giữ lịch sử; trạng thái hiện hành theo [GitHub Project](https://github.com/users/nguyenthaison2408/projects/2/views/2).

## Giới hạn
84 AC vẫn NOT_SIGNED_OFF, UAT vẫn NOT_RUN; chưa có nghiên cứu người thật hoặc xác nhận Charter/đóng góp thay nhóm. Email thật còn thiếu bằng chứng link/đổi mật khẩu/login. Hai owner QA được query trả 0 family/medicine/dose: không suy thành toàn DB rỗng hay integrity đã được kiểm qua mutation. URL/SHA release, Auth redirect, cleanup, ledger live và phê duyệt release còn cần người có trách nhiệm đối chiếu. Không tạo số liệu người tham gia, khảo sát hoặc phiên họp.
