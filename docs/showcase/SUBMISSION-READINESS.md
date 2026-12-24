# Kiểm tra bộ nộp cuối kỳ

[Mục lục dành cho giảng viên](../SUBMISSION-INDEX.md) · [Sáu đầu ra](FINAL-SUBMISSION.md) · [Kiểm kê SDLC](../course/SDLC-AUDIT.md)

## Phiên bản và cách sử dụng

Mã nền hồ sơ: main dd892c7d4d6cd82deaa7b67456c8fc526a208d7b sau merge PR #73. Bản đồng bộ bổ sung các tài liệu/slide ở cùng nhánh đang xem. Không tự gán SHA bản đồng bộ thành SHA ứng dụng đang chạy trên alias Vercel.

[Snapshot GitHub](PROJECT-FINAL-SNAPSHOT.json) lưu thời điểm kiểm: 71/71 mục Done và 0 PR mở trước khi tạo PR đồng bộ. Snapshot không phải bộ đếm realtime. Nguồn test ứng dụng giữ nguyên SHA của từng phiên; đợt này chỉ kiểm hồ sơ và slide.

## Sáu đầu ra và mức sẵn sàng

| Đầu ra | Phần đã có để nộp | Phần cần nhóm xác nhận hoặc thực hiện |
|---|---|---|
| Final Working Product | Mã React/Vite, Supabase, URL đã chọn, user guide và bằng chứng kỹ thuật | Tổng duyệt đúng URL/build; xác nhận tài khoản QA phù hợp. Email recovery trọn luồng chưa đủ evidence. |
| Complete SDLC Artifact Repository | Mục lục theo giai đoạn, 36 mục có file, PRD/stories/rules/thiết kế/kiểm thử/release | Chưa có nghiên cứu/UAT người thật hoặc chữ ký 84 AC. Có file chuẩn bị không thay kết quả thực hiện. |
| AI Skills Kit | Skill nguồn, license, manifest, prompt và đường dẫn output; phân biệt mức dấu vết | Nhóm tự kiểm và giải thích cách dùng; design-md thiếu trace, manage-design-system mới review. |
| Product Value Assessment | BG-01..04, ba tình huống có nguồn, đánh đổi và cách đo tiếp | Chưa có outcome thực hoặc số liệu trước/sau. Giữ kết luận định tính. |
| Final Presentation | PPTX/PDF/HTML 16 slide, lời dẫn và demo script cùng bản hồ sơ | Điền danh tính chính thức nếu cần; chốt người nói và tổng duyệt. |
| Team Retrospective | Sáu bài học dựa trên repo, sáu action có điều kiện kiểm lại | Thu ý kiến thật, người nhận action và xác nhận nhóm; chưa có biên bản retrospective thực tế. |

## Trình tự nhóm làm trước buổi nộp

| Thứ tự | Việc cần làm | Nơi ghi bằng chứng | Điều kiện hoàn thành |
|---|---|---|---|
| 1 | Kiểm tên/mã sinh viên, phần đóng góp và người nói | [Bảng đóng góp](MEMBER-CONTRIBUTIONS.csv), [phiếu xác nhận](CONTRIBUTION-CONFIRMATION.md) | Mỗi người tự xác nhận; không thay tên tài khoản bằng tên thật suy đoán. |
| 2 | Mở bộ slide và chạy kịch bản demo trên URL đã chọn bằng dữ liệu QA | [Phiếu tổng duyệt](REHEARSAL-PREP.md), [deployment register](../release/DEPLOYMENT-REGISTER.md) | Ghi người chạy, URL/runtime nếu xác minh được, actual và phần dùng bằng chứng ghi sẵn. |
| 3 | Chọn minh chứng trình bày | Một story/AC, test, PR; [skill log](../ai-skills/USAGE-LOG.csv) | Người nói giải thích được tuyến nhu cầu → yêu cầu → mã → test và giới hạn nguồn. |
| 4 | Họp retrospective ngắn, thống nhất action thực sự nhận | [Sổ họp](../agile/MEETING-LOG.csv), [retrospective](TEAM-RETROSPECTIVE.md) | Ghi ngày thực tế, người tham gia, ý kiến và quyết định; không điền ngược lịch sử. |
| 5 | Đối chiếu rubric với các giới hạn | [Hành động còn thiếu](../course/OPEN-ACTIONS.md), [phạm vi](../release/DELIVERY-SCOPE.md) | Nếu giảng viên yêu cầu research/UAT/AC thực tế thì thực hiện và lưu nguồn; không đổi thành PASS từ Project Done. |

Các vai trò trong tài liệu là đề xuất khi nhóm chưa xác nhận. Checklist này không tạo thêm task trên Project hoặc thay quyết định đóng phạm vi trước đó.

## Đóng gói và kiểm tra có thể chạy ngay

Chạy tại gốc repository, sau khi có Python và runtime slide phù hợp:

~~~text
python tools/audit_sdlc_repository.py --write
python tools/verify_course_deliverables.py --write-report
python -m unittest discover -s tools -p "test_*.py"
python tools/package_final_submission.py
~~~

Bộ ZIP xuất tại local-only/final-submission/Healthcare-Portal-Final-Submission.zip, kèm SHA-256 và manifest từng file. Mã nguồn lấy đúng SHA nền trong snapshot rồi phủ các file hồ sơ được liệt kê trong tools/package_final_submission.py. Gói không lấy thay đổi thử nghiệm local, file môi trường riêng hoặc node_modules. Thư mục local-only được ignore nên ZIP nằm trên máy, không mặc nhiên xuất hiện trong GitHub; PPTX/PDF và hồ sơ nguồn được commit trong repo.

Muốn tạo lại gói từ clone nông cần fetch mã nền trước. Dựng lại slide theo [hướng dẫn công cụ](../../tools/README-docs.md); tài nguyên runtime Presentations cần môi trường có quyền truy cập. File PPTX/PDF đã xuất sẵn vẫn mở được mà không cần runtime.

## Giới hạn còn lại

Các sổ nguồn hiện chưa có nghiên cứu, UAT hoặc biên bản họp thật; 84 AC chưa ký, 9 dòng đóng góp chưa xác nhận. Chưa có release tag hoặc xác nhận nghiệm thu vận hành. Bộ hồ sơ đủ sáu đầu ra để trình bày theo phạm vi có nguồn; nhóm cần chịu trách nhiệm xác nhận phần thực tế trước khi nộp.
