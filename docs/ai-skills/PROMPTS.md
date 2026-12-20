# Prompt áp dụng bốn vai trò

Các prompt này có thể dùng từ root repository. Không điền câu trả lời người thật vào prompt để yêu cầu agent hợp thức hóa.

## PO

~~~text
Dùng skill healthcare-po-discovery ở .agents/skills/healthcare-po-discovery/SKILL.md.
Đọc Problem Statement, Opportunity Backlog, Business Goals và prioritized-assumptions.
So sánh OP-01..03, chỉ ra điều chưa có bằng chứng, đề xuất bước research tiếp theo.
Không tạo số liệu/phỏng vấn. Lưu brief mới và ghi input, nguồn, giới hạn.
~~~

## BA

~~~text
Dùng skill healthcare-ba-requirements.
Đối chiếu US-W05, US-W16, US-W18 với Booking.tsx, SUPABASE-CONTRACT và migration 008.
Viết bảng rule → AC → mã/test → khoảng thiếu; giữ profile birthday optional khác family birthday required.
Chỉ review, chưa sửa code hoặc phê duyệt AC.
~~~

## Developer

~~~text
Dùng skill healthcare-dev-change.
Lập kế hoạch bàn giao phần URL đặt lịch và required dates đã có trong PR #19.
Đọc diff/source, contract và test scripts; ghi tương thích database, bước verify và rollback.
Chỉ lập kế hoạch, không chạy live migration và không merge.
~~~

## QA

~~~text
Dùng skill healthcare-qa-evidence.
Đọc baseline.json/results.json/regressions.json của round-02-fix-verification và RELEASE-GATE.
Đánh giá khả năng bàn giao, tách local/hosted/UAT, ghi ngày nguồn và email partial.
Chỉ tổng hợp bằng chứng có sẵn; không chạy lại test hay ký nghiệm thu.
~~~
