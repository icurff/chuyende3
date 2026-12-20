# Definition of Ready và Done

## Ready đề xuất

Một việc đủ rõ khi có mục tiêu, liên kết story/AC, dữ liệu/role/môi trường, owner đã đồng ý nhận, phụ thuộc, đầu ra và cách chứng minh. Chưa có hợp đồng hoặc nguồn bắt buộc thì ghi blocker.

## Done theo loại đầu ra

| Loại | Điều kiện |
|---|---|
| Code | Review được, AC liên quan có kết quả, test phù hợp đạt, docs/contract khớp, không để defect chặn đã biết |
| Kỹ thuật hosted | Có commit/môi trường, positive/negative controls, actual/log và cleanup; không lấy local thay hosted |
| Nghiên cứu | Có nguồn người thật được phép, ghi cả phản chứng, loại nhận diện và kết luận đúng giới hạn |
| UAT | Phiên thực, người đại diện bối cảnh, kết quả từng tác vụ và quyết định; không lấy test của agent thay |
| Skills Kit | Skill có phạm vi, đầu vào/đầu ra, ví dụ áp dụng và validation; người dùng kit review tính tái sử dụng |
| Release | Bản định danh, URL, smoke trên đúng URL, giới hạn công bố, người có quyền phê duyệt và cách rollback |
| Slide/báo cáo | Nội dung dẫn nguồn, nói rõ QA/giả thuyết/giới hạn, rehearsal và người trình bày hiểu nội dung |

## Theo dõi AC

[AC-SIGNOFF.csv](../product-requirements/AC-SIGNOFF.csv) có 84 điều kiện. Hồ sơ kỹ thuật liên quan không tự đồng nghĩa từng AC được nghiệm thu. Chỉ người được nhóm phân công mới điền kết quả/ý kiến thật.

Các điều kiện này là thỏa thuận đề xuất để nhóm xác nhận, không phải tuyên bố nhóm đã dùng chúng từ đầu học phần.
