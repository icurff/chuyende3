# Team Retrospective — Tổng kết từ hồ sơ dự án

## Phạm vi

Bản tổng kết phân tích Healthcare Portal qua artifact và lịch sử issue/PR. Agent hỗ trợ theo yêu cầu người phụ trách. Nhận xét dưới đây dựa trên nguồn dự án, chưa phải cảm xúc, biểu quyết hay biên bản họp được thành viên xác nhận.

## Điều làm hiệu quả

| Quan sát | Dẫn chứng | Bài học giữ lại |
|---|---|---|
| Quy tắc trạng thái giúp rà lỗi cụ thể | [Business Rules](../product-requirements/BUSINESS-RULES.md), [review AC](../implementation/reviews/AC-REMAINING-57-REVIEW.md) | Định nghĩa trạng thái/quyền trước khi đổi UI/RPC. |
| Review BE phát hiện vấn đề ngoài giao diện | [Review tích hợp](../implementation/reviews/INTEGRATION-PR49-59.md), [hosted QA](../implementation/evidence/selected-release-qa/README.md) | Rà RPC/RLS/Storage/Realtime khi đổi luồng liên quan. |
| Test hồi quy giữ hành vi sau sửa | [Summary](../implementation/evidence/remaining-ac-accessibility/summary.json), [PR #71](https://github.com/icurff/chuyende3/pull/71) | Gắn test với lỗi tái hiện và SHA đã kiểm. |
| Skill có prompt và minh chứng giúp giải thích AI | [AI Skills Kit](../ai-skills/README.md) | Lưu input, nguồn, output và người review. |

## Trở ngại và cải tiến

| Quan sát | Ảnh hưởng | Cách cải tiến đề xuất |
|---|---|---|
| Slide/tài liệu giữ snapshot cũ sau merge | Tiến độ và trạng thái nguồn không khớp | Có snapshot hiện hành, giữ báo cáo cũ làm lịch sử. |
| Có kỹ thuật nhưng chưa tiếp cận người dùng | Chưa đánh giá giá trị vận hành | Đặt việc tiếp cận từ discovery và lưu phản chứng. |
| Bốn vai trò có nhiều trạng thái/phụ thuộc | Tăng tải review và kiểm liên vai trò | Thống nhất contract, chia việc theo chuỗi bàn giao. |
| Assignee, tác giả PR và agent có thể bị hiểu lẫn | Khó mô tả đóng góp chính xác | Giữ nguồn tác giả, tự khai và AI hỗ trợ riêng. |
| Project Done dễ bị hiểu thành nghiệm thu | Kết luận vượt bằng chứng | Giữ sổ UAT/AC và phạm vi đóng việc theo nguồn. |

## Hành động cho vòng tiếp theo

Đây là đề xuất, chưa gán người nhận hoặc hạn hoàn thành.

| Ưu tiên | Hành động | Vai trò phối hợp đề xuất | Đầu ra để xem lại |
|---|---|---|---|
| P0 | Quan sát tác vụ với người phù hợp | Người điều phối sản phẩm/nghiên cứu | Nguồn và quyết định điều chỉnh vấn đề/giải pháp. |
| P0 | Review tác động FE/BE trong cùng PR | Developer và QA | Lỗi tái hiện, test và nhãn môi trường. |
| P1 | Đồng bộ tài liệu mỗi lần bàn giao | Người quản lý repo | Snapshot, release notes và slide khớp nguồn. |
| P1 | Thành viên giải thích một lượt dùng skill | Thành viên và reviewer chéo | Prompt/output và điều sửa sau review. |
| P1 | Thu xác nhận đóng góp | Từng thành viên | Tự khai có dẫn chứng thay vì suy từ số commit. |

## Kết luận

Dự án đã tạo web, kho SDLC và các lớp kiểm kỹ thuật. Bài học là giữ nghiệp vụ rõ, kiểm cả FE/BE và truy nguồn output AI. Vòng tiếp theo cần thời gian cho người dùng thật và cập nhật tài liệu cùng mã.

[Snapshot Project](PROJECT-FINAL-SNAPSHOT.json) ghi 71/71 Done theo quyết định người phụ trách. Không dùng trạng thái đó để tạo ngày họp, người tham dự hoặc biểu quyết. Nếu yêu cầu học phần cần phiên retrospective nhóm, ghi phiên thực và action vào [MEETING-LOG.csv](../agile/MEETING-LOG.csv).
