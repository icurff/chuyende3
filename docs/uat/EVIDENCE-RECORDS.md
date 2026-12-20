# Ghi nhận dữ liệu thực sau phiên
Các sổ hiện vẫn chưa có phiên người thật. Hướng dẫn này thay điều kiện cũ buộc RESULTS.csv và MEETING-LOG.csv trống. Validator chỉ kiểm cấu trúc và liên kết của nguồn do người ghi khai báo; người review vẫn phải xác minh tính xác thực.

## Kết quả UAT
Mỗi lần thử giữ một dòng trong RESULTS.csv: session_id, mã người ẩn danh, role thực tế, date_time ISO có múi giờ, URL, SHA Git đủ 40 ký tự, scenario_id, ac_ids phân cách bằng dấu chấm phẩy, actual, assistance, status, evidence, defect/retest và reviewer.
Không sửa một lần FAIL thành PASS: thêm dòng retest với thời điểm riêng, liên kết lần đầu. PASS tổng hợp cần tất cả lần thử trong phạm vi đều PASS và có đủ vai trò ghi trong scenario, cùng URL môi trường và SHA build; nếu còn lỗi/lần thử chưa đạt, giữ PARTIAL/FAIL và giải thích phạm vi. NOT_RUN/BLOCKED chuẩn bị có thể ghi lý do mà không tạo người tham gia.
Nguồn evidence là đường dẫn JSON tương đối từ root repo tới manifest của phiên thật. JSON cần:
- source_type = HUMAN_UAT; actual_execution = HUMAN_REPORTED.
- session_id, recorded_at có múi giờ, reviewer thật; notes_path tới ghi chú đã loại nhận diện, có nội dung ngoài khoảng trắng và là file khác manifest.
- participant_codes duy nhất, participant_roles ánh xạ mã người tới patient/reception/doctor/admin; consent_confirmed = true sau khi đã hỏi và được đồng ý.
- source_sha và url khớp kết quả.
URL là origin HTTPS (hoặc HTTP loopback), không có thông tin đăng nhập, đường dẫn, query hoặc fragment; route và ngữ cảnh ghi riêng sau khi loại dữ liệu nhạy cảm.
Mỗi ac_id phải tồn tại trong USER-STORIES/AC-SIGNOFF và thuộc các story của scenario. FAIL cần defect reference. Mã SIM và source_type AI_SIMULATION không được đưa vào actual.
Chỉ đưa ghi chú được phép chia sẻ lên GitHub; bản thô/ghi âm/nhận diện giữ ngoài Git. Không thêm manifest HUMAN_* để hợp thức hóa ví dụ AI hoặc suy ra người thật từ test fixtures.

## Meeting log
Mỗi sự kiện thật dùng một ma_phien riêng. loai_su_kien dùng PLANNING, DAILY, REVIEW, RETROSPECTIVE hoặc COORDINATION; ghi giờ có múi giờ, mục tiêu, mã người thực, quyết định, action, người nhận đã xác nhận và người kiểm tra.
bang_chung trỏ JSON source_type HUMAN_MEETING; cùng trường actual_execution, session_id, recorded_at, reviewer, notes_path, participant_codes, consent_confirmed; thêm event_type trùng loai_su_kien.
Không biến một lần agent tự kiểm thành Daily/Review/Retro của nhóm.

## Quyết định AC
NOT_SIGNED_OFF để reviewer/decision/decision_evidence trống. Sau quyết định thật, SIGNED_OFF đi với ACCEPT; REJECTED đi với REJECT; DEFERRED đi với DEFER.
decision_evidence trỏ JSON source_type HUMAN_ACCEPTANCE; actual_execution HUMAN_REPORTED, recorded_at, reviewer, notes_path và source_sha đủ 40 ký tự; ac_ids chứa AC đang xét và decision khớp dòng.
Đây là định dạng kiểm tra hồ sơ, không tự cấp quyền ký hoặc thay quyết định của nhóm. Technical actual khác chữ ký nghiệm thu.

## Kiểm lại
Từ root: python -m unittest discover -s tools -p "test_*.py"; sau đó python tools/verify_course_deliverables.py.
Tests chỉ dùng dữ liệu giả trong thư mục tạm, không điền người/kết quả vào các sổ thực.
