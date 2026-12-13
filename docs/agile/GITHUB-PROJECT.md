# Scrum trên GitHub — nguồn theo dõi công việc chính
## Đã tạo thật
12 issue [#20–#31](https://github.com/icurff/chuyende3/issues?q=is%3Aissue+label%3Ascrum), milestone [Sprint hoàn thiện — đề xuất](https://github.com/icurff/chuyende3/milestone/1), nhãn scrum/research/qa/release. Mỗi issue có mục tiêu, vai trò đề xuất, phụ thuộc và tiêu chí Done; chưa tự gán người hoặc estimate.
Danh sách chính xác: [github-scrum-index.json](github-scrum-index.json). CSV Sprint Backlog giữ làm bản chuẩn bị; issue là nơi cập nhật thực tế để tránh hai trạng thái song song.
## Phần đang bị chặn
**Chưa tạo/xác nhận được GitHub Project.** Kết nối hiện có quyền repo nhưng thiếu read:project/project; GitHub GraphQL trả INSUFFICIENT_SCOPES. Đây là yêu cầu xác thực của GitHub, không phải kết luận đã có bảng.
Cần kết nối với quyền quản lý Projects. Không gửi token/mật khẩu qua chat. Nếu dùng GitHub CLI đã cài:
~~~powershell
gh auth login --hostname github.com --scopes project
python tools/setup_github_project.py --apply
~~~
Trên máy hiện tại đã chuẩn bị GitHub CLI portable trong local-only (không đưa lên Git). Nếu gh chưa có trong PATH:
~~~powershell
$projectGh = Get-Content -Raw local-only/github-cli/executable.txt
& $projectGh auth login --hostname github.com --web --scopes project
python tools/setup_github_project.py --apply
~~~
Nếu đã đăng nhập CLI: gh auth refresh --hostname github.com --scopes project.
Script đọc credential đang có hoặc token từ gh trong bộ nhớ, không ghi token ra file. --plan chỉ in cấu hình, không xác thực/ghi. --apply sẽ kiểm tra project trùng trước khi tạo/thêm mục và giữ tiến độ item đã có.
Project mới mặc định private. Tài khoản hiện xác minh là nguyenthaison2408; repo thuộc icurff. Sau khi tạo phải mời đúng tài khoản nhóm quyền Write trong Project Settings → Manage access; quyền cộng tác repo không tự đồng nghĩa quyền chỉnh Project. Không tự đổi project thành public hay mời người ngoài.
## Cấu hình đã chuẩn bị
Tên: Healthcare Portal — Scrum. Liên kết repo icurff/chuyende3.
- Status: Backlog → Ready → In progress → In review → Done; Blocked để biểu diễn trở ngại.
- Priority: P0/P1/P2, chỉ là ưu tiên đề xuất.
- Workstream: Product, Research, Team, QA, Backend, Release, Skills.
- Sprint: Backlog hoặc Sprint hoàn thiện (đề xuất); chưa gán ngày/capacity giả.
- Estimate và Target date để trống đến khi người nhận thống nhất.
- View Scrum board dạng Board; Product backlog dạng Table. Nếu UI chưa nhóm theo Status, chọn Group by → Status và Save.
Script sẽ thêm 12 issue mới, ba issue BE #7/#10/#13 cần đối chiếu, và PR #19. Không tự đóng các issue BE dù mã sửa tương ứng có thể đã có.
## Cách vận hành thật
1. **Refinement:** PO được nhóm chọn làm rõ value/AC, phụ thuộc và ưu tiên trên issue.
2. **Planning:** chốt Goal, độ dài/ngày Sprint và capacity; mỗi người tự nhận issue. Chỉ khi đó chuyển task đủ Ready vào Sprint thực.
3. **Daily:** người làm ghi việc hướng tới Goal, bước tiếp và blocker; đổi Status theo actual, không dựng log các ngày trước.
4. **Làm và review:** In progress khi bắt đầu; In review khi có PR/artifact chờ review. Link PR bằng References nếu không muốn tự đóng khi merge; chỉ dùng Closes #... nếu DoD đúng.
5. **Done:** reviewer kiểm tra AC/evidence; người phụ trách đóng issue. Merge không tự chứng minh research/UAT đã xong.
6. **Review/Retro:** tạo issue ceremony bằng template, ghi ngày/người/quyết định thực và action issue. Dùng filter Sprint để xem increment, không dùng số file hoặc SIM làm outcome.
## Phân công trên bảng
TV1 patient FE; TV2 chuyên môn/admin/UI; TV3 Supabase; người phụ trách QA/sửa lỗi. Năm bạn còn lại có thể nhận research/UAT/docs/demo; tên, GitHub, PO/SM và việc tự nhận cần xác nhận. Không tag/gán người khi chưa có đồng ý nhận việc.
## Mô phỏng
[Bộ SIM](../simulation/README.md) chỉ là ví dụ tập phân tích, không chuyển issue research/UAT/ceremony sang Done. Không đưa các phản hồi dựng vào actual của issue thật.
Nguồn API/quyền: [GitHub Docs](https://docs.github.com/en/issues/planning-and-tracking-with-projects/automating-your-project/using-the-api-to-manage-projects).
