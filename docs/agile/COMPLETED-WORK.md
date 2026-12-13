# Công việc đã hoàn thành trên GitHub Project

[Mở bảng Scrum](https://github.com/users/nguyenthaison2408/projects/2/views/2). Đã nhập bổ sung các công việc có đầu ra/bằng chứng và PR đã merge. Việc tạo/đóng issue mới không được dùng làm ngày thực hiện lịch sử.

## Cách hiểu Done

- 17 gói việc đóng theo phạm vi đã tạo tài liệu, cấu hình hoặc hoàn thành đợt kiểm thử có báo cáo.
- 5 PR đã merge được thêm như mục tham chiếu; không cộng chúng thành công sức độc lập với gói việc có nguồn trùng.
- Không gán Sprint quá khứ, ngày công hoặc estimate. [Assignee hiện tại](ASSIGNMENTS.md) là người bảo trì/tái kiểm tra từ lúc phân công, không thay người thực hiện lịch sử.
- Các PR nguồn và file có thể thuộc các phiên bản khác nhau; Done của đầu ra không thay nghiệm thu toàn sản phẩm.

## 17 gói việc

| Mã | Công việc / issue | Phạm vi hoàn thành | Giới hạn |
|---|---|---|---|
| DONE-01 | [Lập danh mục giả định, ưu tiên và kịch bản phỏng vấn](https://github.com/icurff/chuyende3/issues/32) | Đã tạo bộ tài liệu chuẩn bị nghiên cứu. | Chưa phỏng vấn người thật; không đánh dấu giả định đã validated. |
| DONE-02 | [Soạn Vision, Lean Canvas, proto-personas và Journey](https://github.com/icurff/chuyende3/issues/33) | Đã mô tả ý tưởng, vai trò và hành trình trong bộ hồ sơ. | Personas và giá trị vẫn là giả thuyết, không là dữ liệu người dùng thật. |
| DONE-03 | [Bổ sung ba cơ hội sản phẩm, mục tiêu và Opportunity Canvas](https://github.com/icurff/chuyende3/issues/34) | Đã soạn ba vấn đề ứng viên, business goals/outcomes và canvas. | Đầu ra tài liệu đã có; việc nhóm review và đo outcome vẫn mở ở SPR-01/SPR-09. |
| DONE-04 | [Chuẩn hóa Design System và bản đồ giao diện](https://github.com/icurff/chuyende3/issues/35) | Đã tạo tài liệu màu/chữ/component/trạng thái, screen map và gallery web. | Không suy thành nghiệm thu mọi chức năng hoặc đã đồng bộ mọi thay đổi React về Stitch. |
| DONE-05 | [Hoàn thành đợt kiểm tra prototype lịch hẹn local](https://github.com/icurff/chuyende3/issues/36) | Đã ghi báo cáo prototype: 24 flow, 18 state, 27 edge; có bản đóng gói và kiểm tra riêng. | Bằng chứng kỹ thuật prototype lịch hẹn; không là UAT hoặc chứng minh nhu cầu; preview hosted có giới hạn trong report. |
| DONE-06 | [Soạn PRD, Rules, 28 stories và sổ 84 AC](https://github.com/icurff/chuyende3/issues/37) | Đã viết bộ yêu cầu có thể truy vết và trích đủ 84 AC vào sổ đối chiếu. | Hoàn tất soạn tài liệu, không ký nghiệm thu 84 AC; SPR-07 vẫn mở. |
| DONE-07 | [Viết kiến trúc, hợp đồng Supabase và hướng dẫn cấu hình](https://github.com/icurff/chuyende3/issues/38) | Đã có kiến trúc FE/BE, bảng/RPC/quyền và hướng dẫn thiết lập. | Không xác nhận các câu hỏi review hợp đồng đã được cả nhóm trả lời. |
| DONE-08 | [Áp dụng migration hosted đến 008 và ghi nhận preflight](https://github.com/icurff/chuyende3/issues/39) | Nguồn baseline xác nhận migration 008 đã áp dụng và ghi ledger; preflight không có ngày sai, không đổi ngày lịch sử. | Đây là việc kỹ thuật có bằng chứng lịch sử; không thực hiện ghi backend mới trong lần bổ sung bảng. |
| DONE-09 | [Chạy và lưu kết quả kiểm thử local cuối đợt sửa](https://github.com/icurff/chuyende3/issues/40) | Report nguồn ghi 40 unit, 115 SQL/RLS PGlite, 14 script stub và 51 E2E fixture đạt. | Không phải lần chạy mới; local không thay hosted, UAT hoặc phê duyệt release. |
| DONE-10 | [Chạy audit hosted và lưu báo cáo cùng giới hạn email](https://github.com/icurff/chuyende3/issues/41) | Đợt kiểm tra nguồn đã hoàn tất ghi báo cáo: 22 cloud checks đạt; 285 lượt trang/quyền; 57 pass và 1 partial email. | Done là hoàn thành đợt chạy và báo cáo, không khẳng định email trọn luồng hay bản sửa PR #19 đã merge. |
| DONE-11 | [Tạo bốn Skills Kit và kiểm tra cấu trúc, ví dụ áp dụng](https://github.com/icurff/chuyende3/issues/42) | Đã viết bốn SKILL.md, prompt/manifest, usage log và ví dụ agent áp dụng; validation 4/4. | Nhóm thực hành/review độc lập vẫn ở SPR-11; không gán sản phẩm agent thành đóng góp cá nhân. |
| DONE-12 | [Chuẩn bị Charter, Sprint Backlog, DoD và mẫu Scrum](https://github.com/icurff/chuyende3/issues/43) | Đã có bộ hồ sơ và mẫu để nhóm vận hành Scrum. | Không chứng minh đã tổ chức sự kiện Scrum; người/vai trò/capacity/ngày Sprint còn cần xác nhận. |
| DONE-13 | [Chuẩn bị bộ UAT gồm 12 kịch bản, consent và mẫu ghi chép](https://github.com/icurff/chuyende3/issues/44) | Đã tạo đủ tài liệu điều phối và ghi kết quả UAT. | Chuẩn bị đã xong; UAT người thật vẫn NOT_RUN và SPR-05 chưa Done. |
| DONE-14 | [Soạn release notes, usage guide và checklist bàn giao](https://github.com/icurff/chuyende3/issues/45) | Đã có release notes Unreleased, hướng dẫn bốn vai trò, smoke/gate và sổ deployment. | Không có tuyên bố đã release production; smoke URL bàn giao và SPR-08 vẫn mở. |
| DONE-15 | [Dựng bộ 16 slide PowerPoint/PDF và kịch bản demo](https://github.com/icurff/chuyende3/issues/46) | Đã xuất deck chỉnh sửa được/PDF 16 trang, speaker notes và demo script. | Chuẩn bị đầu ra trình bày đã xong; không tự nhận đã rehearsal hoặc báo cáo trước thầy. |
| DONE-16 | [Thiết lập bảng GitHub Scrum và quyền bốn tài khoản](https://github.com/icurff/chuyende3/issues/47) | Đã tạo project private, 16 item ban đầu, views/fields và cấp Write cho ba cộng tác viên bên cạnh chủ project. | 16 item là snapshot trước lần bổ sung lịch sử này; không là tổng số sau khi backfill. |
| DONE-17 | [Tạo bộ kết quả mô phỏng có nhãn cho nhóm luyện tập](https://github.com/icurff/chuyende3/issues/48) | Đã soạn bộ lời thoại hư cấu, phân tích, 12 dòng UAT mẫu và kịch bản Scrum có nhãn SIM. | Chỉ hoàn thành việc tạo dữ liệu luyện tập; không dùng SIM làm nghiên cứu, UAT, KPI hoặc biên bản thật. |

## PR đã merge

| PR | Nội dung | Tác giả theo GitHub | Merge commit |
|---|---|---|---|
| [#1](https://github.com/icurff/chuyende3/pull/1) | docs(research): complete FE1-01 patient research review | thuan09523 | 2a619b4 |
| [#2](https://github.com/icurff/chuyende3/pull/2) | feat(clinical-web): giao diện lễ tân, bác sĩ, quản trị (TV2) với mock adapter | il2dottore | 06048c8 |
| [#3](https://github.com/icurff/chuyende3/pull/3) | feat: add Supabase contract and deployment documentation for Healthca… | icurff | 5bdf9fc |
| [#17](https://github.com/icurff/chuyende3/pull/17) | docs(fe1-12): clarify patient help and handoff limits | thuan09523 | 0af78df |
| [#18](https://github.com/icurff/chuyende3/pull/18) | ci: add web checks | icurff | 8963b53 |

## Các việc vẫn mở

15 Backlog và PR #19 In review. Phỏng vấn/UAT thật, ký 84 AC, email recovery trọn luồng, release đúng URL và sự kiện Scrum thực vẫn theo issue tương ứng. Không chuyển chúng sang Done từ việc đã chuẩn bị tài liệu hoặc dữ liệu SIM.

[Manifest bằng chứng](completed-work.json) · [Index issue](github-scrum-index.json) · [Đọc lại Project](github-project-verification.json).
