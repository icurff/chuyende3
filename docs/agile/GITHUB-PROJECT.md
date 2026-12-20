# Scrum trên GitHub — nguồn theo dõi công việc chính

## Đã tạo thật

12 issue [#20–#31](https://github.com/icurff/chuyende3/issues?q=is%3Aissue+label%3Ascrum), milestone [Sprint hoàn thiện — đề xuất](https://github.com/icurff/chuyende3/milestone/1), nhãn scrum/research/qa/release. Mỗi issue có mục tiêu, phụ thuộc và tiêu chí Done; assignee đã được phân công theo yêu cầu người phụ trách tại [bảng phân công](ASSIGNMENTS.md). Estimate/ngày Sprint chưa chốt.
Danh sách chính xác: [github-scrum-index.json](github-scrum-index.json). CSV Sprint Backlog giữ làm bản chuẩn bị; issue là nơi cập nhật thực tế để tránh hai trạng thái song song.

## Project đã tạo và kiểm tra

Mở [Healthcare Portal — Scrum](https://github.com/users/nguyenthaison2408/projects/2/views/2).
Project private thuộc nguyenthaison2408, tổng hợp issue/PR từ icurff/chuyende3. GitHub không cho liên kết repo khác chủ ngay trong bước tạo nên dùng link trực tiếp tới bảng; các issue/PR thực vẫn được thêm vào Project.
Đã cấp Write cho icurff, thuan09523 và il2dottore; chủ nguyenthaison2408 quản lý Project. Đúng **4 tài khoản** theo xác nhận mới nhất, không thêm năm tài khoản khác. Quy mô học phần trước đó không bị viết lại thành nhóm bốn người.
[Snapshot trước merge PR #19](github-project-verification.json): 38 item: 15 Backlog, 1 In review và 22 Done. Done gồm [17 gói việc có bằng chứng và 5 PR đã merge](COMPLETED-WORK.md). View Scrum board nhóm theo Status, Product backlog dạng Table. Các issue nhập bổ sung chỉ đóng theo phạm vi đầu ra đã có; các issue nghiên cứu/UAT/release còn mở được giữ nguyên.

## Chạy lại cấu hình

Đã xác thực GitHub CLI với quyền Projects; không lưu token vào repo.
~~~powershell
python tools/setup_github_project.py --plan
python tools/setup_github_project.py --apply
~~~
--plan không ghi bên ngoài. --apply kiểm tra project trùng, giữ tiến độ item đã có và thêm mục thiếu. Không tự thay assignee, estimate, ngày Sprint hay công việc Done.
Nếu kết nối mới thiếu quyền, dùng GitHub CLI: gh auth login --hostname github.com --scopes project. Trên máy này có CLI portable local-only/github-cli/bin/gh.exe; quyền OAuth được người dùng xác nhận trực tiếp, không gửi token qua chat.

## Cấu hình hiện có

Tên: Healthcare Portal - Scrum. Nội dung từ repo icurff/chuyende3.

- Status: Backlog → Ready → In progress → In review → Done; Blocked để biểu diễn trở ngại.
- Priority: P0/P1/P2, chỉ là ưu tiên đề xuất.
- Workstream: Product, Research, Team, QA, Backend, Release, Skills.
- Sprint: Backlog hoặc Sprint hoàn thiện (đề xuất); chưa gán ngày/capacity giả.
- Estimate và Target date để trống đến khi người nhận thống nhất.
- View Scrum board dạng Board; Product backlog dạng Table. Nếu UI chưa nhóm theo Status, chọn Group by → Status và Save.
Đã thêm 12 issue mới, ba issue BE #7/#10/#13 cần đối chiếu, và PR #19. Không tự đóng các issue BE dù mã sửa tương ứng có thể đã có.

## Cách vận hành thật

1. **Refinement:** PO được nhóm chọn làm rõ value/AC, phụ thuộc và ưu tiên trên issue.
2. **Planning:** chốt Goal, độ dài/ngày Sprint và capacity; người đã được phân công xác nhận capacity và cách nhận việc. Chỉ khi đó chuyển task đủ Ready vào Sprint thực.
3. **Daily:** người làm ghi việc hướng tới Goal, bước tiếp và blocker; đổi Status theo actual, không dựng log các ngày trước.
4. **Làm và review:** In progress khi bắt đầu; In review khi có PR/artifact chờ review. Link PR bằng References nếu không muốn tự đóng khi merge; chỉ dùng Closes #... nếu DoD đúng.
5. **Done:** reviewer kiểm tra AC/evidence; người phụ trách đóng issue. Merge không tự chứng minh research/UAT đã xong.
6. **Review/Retro:** tạo issue ceremony bằng template, ghi ngày/người/quyết định thực và action issue. Dùng filter Sprint để xem increment, không dùng số file hoặc SIM làm outcome.

## Phân công trên bảng
@nguyenthaison2408 nhận #20–#31 theo yêu cầu mới nhất; #21/#24/#29/#31 chưa xong trong PR #61 nên đã nhận lại. Task FE1 của 10 PR cũ giữ cho tác giả thuan09523 theo phạm vi thực tế; không tự chuyển nghiên cứu/UAT/ceremony cho tác giả PR.
[Phân công hiện hành](ASSIGNMENTS.md) và current_assignments trong assignments.json thay phân công ba gói trước đây. Các con số/snapshot trước merge PR #19 bên trên được giữ làm lịch sử; trạng thái hiện hành xem Project.

## Mô phỏng

[Bộ SIM](../simulation/README.md) chỉ là ví dụ tập phân tích, không chuyển issue research/UAT/ceremony sang Done. Không đưa các phản hồi dựng vào actual của issue thật.
Nguồn API/quyền: [GitHub Docs](https://docs.github.com/en/issues/planning-and-tracking-with-projects/automating-your-project/using-the-api-to-manage-projects).
