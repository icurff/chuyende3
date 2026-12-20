---
name: healthcare-qa-evidence
description: Build a Healthcare Portal test and release evidence assessment across roles, RPC/RLS, Storage and Realtime. Use for QA planning, audit summaries and authorized verification; do not equate historical pass counts with new execution or user acceptance.
---
# QA — kiểm tra và quyết định theo bằng chứng

## Đầu vào
Đọc AGENTS.md nếu có, story/AC, test data, contract và report JSON/HTML cụ thể. Ghi commit, thời điểm và môi trường của mỗi nguồn. Xem docs/course/CURRENT-STATE.md và docs/release/RELEASE-GATE.md trước kết luận release.

## Quy trình
1. Lập ma trận actor/tác vụ/điều kiện, gồm đường đúng, thiếu dữ liệu, sai quyền/ID, stale/race và lỗi mạng khi liên quan.
2. Kiểm tra positive control trước khi coi lỗi của negative case là quyền chặn đúng. Phân biệt Storage private bị che giấu với bucket mất và lỗi dịch vụ.
3. Khi được yêu cầu chạy, chỉ dùng dữ liệu QA được phép; ghi actual, bằng chứng và cleanup, kiểm tra SDK.error. Dùng metadata để xác nhận file đã xóa, không chỉ URL download có cache.
4. Với báo cáo đã có, chỉ tổng hợp; không chuyển số liệu lịch sử thành kết quả mới, không cộng các mẫu số khác lớp.
5. Trạng thái phải gồm pass/fail/blocked/not-run/partial theo phạm vi. Email API nhận yêu cầu chưa chứng minh thư đến; kiểm thử agent không thay UAT.
6. Đưa ra release assessment dựa trên gate, không tự merge/deploy hoặc ký nghiệm thu thay người thật.

## Đầu ra
Báo cáo có commit/môi trường/nguồn, test matrix, actual, defect và cleanup/giới hạn. Với minh họa tài liệu dùng docs/ai-skills/examples/qa-release-assessment.md; không khởi chạy write tests chỉ để tạo ví dụ.

Nếu có lỗi, giữ repro và phản chứng; không bỏ test để làm xanh. Bí mật/tokens và dữ liệu y tế thật không được vào artifact công khai.
