# Dựng và kiểm tra bộ nộp cuối kỳ hiện hành

Nguồn nội dung: [presentation.json](../docs/showcase/presentation.json).
Cập nhật từ bản PPTX hiện tại bằng [update_final_deck.mjs](update_final_deck.mjs), dùng Artifact Tool có sẵn trong runtime. Công cụ giữ tên shape/thiết kế gốc, cập nhật notes có nguồn, render 16 trang và chạy kiểm định trước khi thay file.

~~~powershell
# Đặt RUNTIME_NODE_MODULES, RUNTIME_PYTHON và PRESENTATIONS_SKILL_DIR
# theo các đường dẫn runtime/skill được môi trường làm việc cung cấp.
node --check tools/update_final_deck.mjs
node tools/update_final_deck.mjs
node tools/print_handover_deck.mjs
python tools/verify_course_deliverables.py
~~~

Có thể truyền --source với đường dẫn bản PPTX đã có các shape được đặt tên bởi công cụ này. Bản sao nguồn, ảnh render và receipt nằm trong local-only/final-submission-build, không đưa vào Git. Muốn thay lại nội dung, sửa JSON rồi chạy công cụ. Không cần tải thêm bộ thư viện thay thế vào frontend.

Kiểm trên là kiểm tài liệu/slide, không chạy lại app hoặc tạo bằng chứng UAT. Bộ xuất ban đầu bằng Python ở phần hướng dẫn lịch sử dưới đây được giữ để truy nguồn, không phải quy trình cập nhật hiện hành.

## Hướng dẫn nguồn trước đây

# Dựng và kiểm tra hồ sơ
Chạy từ root repo, Python 3.10+; cài dependencies vào môi trường riêng, không thêm vào frontend:
~~~powershell
python -m venv local-only/docs-venv
.\local-only\docs-venv\Scripts\python.exe -m pip install -r tools/requirements-docs.txt
.\local-only\docs-venv\Scripts\python.exe tools/build_handover_deck.py
node tools/print_handover_deck.mjs
python tools/verify_course_deliverables.py
~~~
Script ưu tiên dependencies local-only/document-tools nếu đã có; cả hai môi trường đều bị Git ignore.
Nội dung nguồn là docs/showcase/presentation.json. PowerPoint có text chỉnh sửa và speaker notes; HTML/PDF cùng nội dung. PDF cần npm run setup và Chrome/Chromium có sẵn cho Playwright.
Kiểm tra tài liệu không chạy lại E2E/hosted ứng dụng. Sửa nội dung phải giữ trạng thái nghiên cứu/UAT và nguồn số liệu; không đánh dấu hoàn thành hoạt động thực tế chỉ vì script pass.


## Ghi nhận kết quả thực
Validator hiện cho phép sổ có dữ liệu thật theo [EVIDENCE-RECORDS](../docs/uat/EVIDENCE-RECORDS.md), không còn bắt UAT/meeting trống hoặc mọi AC chưa ký mãi mãi.
Chạy python -m unittest discover -s tools -p "test_*.py" trước verify_course_deliverables.py. Nguồn HUMAN_* do người ghi khai báo vẫn cần con người kiểm chứng; test tự động chỉ kiểm cấu trúc/liên kết.

## Kiểm candidate cho #23/#27
[inspect-public-release.py](inspect-public-release.py) nhận HTTPS origin và SHA đầy đủ; so cấu hình frontend/Auth CORS với public config riêng. [inspect-release-readonly.mjs](inspect-release-readonly.mjs) kiểm existing QA bằng owner, Storage và subscription, không mutation nghiệp vụ.
Theo [runbook](../docs/uat/ENVIRONMENT-HANDOFF.md); giữ stdout thô của verify-cloud ngoài Git nếu có email/ID. [SQL ledger](../docs/uat/VERIFY-HOSTED-LEDGER.sql) chỉ chuẩn bị cho người có quyền, không được coi là đã thực thi.

## QA môi trường được chọn và cleanup theo manifest
[run-hosted-release-qa.mjs](run-hosted-release-qa.mjs) cần cờ allow-qa-writes, origin và SHA explicit. Chỉ dùng project được chủ task cho phép, không dùng tài khoản thật.
[prepare-qa-session-cleanup.py](prepare-qa-session-cleanup.py) chỉ sinh SQL guard theo manifest; [cleanup-qa-session-files.mjs](cleanup-qa-session-files.mjs) chỉ remove đúng file sau khi lab row đã dọn. [Runbook](../docs/uat/ENVIRONMENT-HANDOFF.md) nêu điều kiện/dọn/xác minh. Không commit manifest/UUID/token/signed URL hoặc log nhận diện.

## Đóng gói bài nộp

Chạy python tools/package_final_submission.py sau khi kiểm tài liệu. ZIP và checksum ở local-only/final-submission. Công cụ lấy mã nền từ snapshot main và chồng đúng danh sách tài liệu bàn giao, không lấy sửa đổi app chưa commit.
