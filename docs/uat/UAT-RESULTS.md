# Kết quả UAT
**NOT_RUN.** Chưa có phiên UAT người thật được xác minh. RESULTS.csv chỉ có tiêu đề.
Đã chuẩn bị kế hoạch, consent, 12 kịch bản theo bốn vai trò và mẫu ghi chép. Chưa có số người, tỷ lệ thành công hoặc ý kiến người dùng.
[Bằng chứng kỹ thuật](../course/CURRENT-STATE.md) không thay UAT.
Sau phiên: ghi mã ẩn danh, role, SHA/URL, scenario/AC, actual, trợ giúp, evidence, defect/retest và reviewer. Chấp nhận chỉ do người có trách nhiệm xác nhận.

## Mô phỏng (SIM) — agent đóng vai người tham gia, KHÔNG phải phiên UAT thật

Ngày 19/12, theo yêu cầu il2dottore: agent soạn ví dụ giả định cho vai trò "người bệnh" để minh họa cách điền RESULTS.csv/SESSION-TEMPLATE; mục này không ghi nhận một lượt thao tác đã được thực thi. Không có người thật tham gia, không tính vào RESULTS.csv chính thức (vẫn NOT_RUN), không dùng để đóng issue #24.

```text
Mã phiên: SIM-01 (agent đóng vai, không phải người thật)
Mã người: SIM-P1 ; vai trò: patient (giả định)
Ngày/giờ: 19/12/2026 ; điều phối: il2dottore + agent
URL/SHA: <URL môi trường cần chọn> / <SHA deployed cần xác minh> (placeholder SIM)
Scenario: UAT-02 — tìm bác sĩ, gửi lịch mong muốn
Các bước dự kiến (SIM, chưa thực thi): vào /bac-si, chọn bác sĩ, vào /dat-lich, gửi giờ mong muốn
Kết quả giả định để minh họa (SIM): yêu cầu ở trạng thái pending, chưa giữ chỗ. Không phải actual quan sát được.
Trợ giúp: chưa đo; không có người dùng thực hiện
Status minh họa: SIMULATED_PASS ; actual_execution: NOT_RUN
Defect/retest: chưa kiểm tra; không kết luận không có lỗi
```

Hạn chế: đây không chứng minh người dùng thật hiểu/dùng được sản phẩm, không thay UAT thật, không có ý kiến người dùng thật. Trước khi nộp/trình bày: chạy lại với người tham gia thật và ghi vào RESULTS.csv chính thức, hoặc xóa mục này nếu không dùng.
