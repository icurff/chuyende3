# Kết quả sửa giao diện Stitch — 01/12/2026

Project: [Cổng Đặt Lịch Khám Agile](https://stitch.google.com/projects/17731225245642953956).
Skill áp dụng: stitch::generate-design, file gốc `C:/Users/ACER/.codex/skills/generate-design/SKILL.md`. Đã đọc enhance-prompt để cụ thể hóa yêu cầu sửa. Phiên không có Stitch MCP; thực hiện bằng Opera GX trên đúng project hiện có.

## Đã thực hiện trực tiếp trên Stitch

- Cập nhật 12 màn desktop/mobile và Component & State Sheet, giữ Design System hiện có.
- Lưu/đọc cùng dữ liệu mô phỏng giữa form, kết quả, danh sách và chi tiết: mã yêu cầu, người liên hệ, người được khám, bác sĩ, ngày/giờ và trạng thái.
- Đổi bác sĩ/ngày xóa giờ cũ, yêu cầu chọn lại, giữ thông tin liên hệ.
- Dropdown giờ mới truyền đúng giá trị 13:30 thay vì kết quả cố định 10:30. Phân biệt lịch yêu cầu, giờ đề nghị và giờ đã chốt.
- Đồng ý giờ mới vẫn chờ nhân viên xác nhận; từ chối giữ giờ cũ. Thêm confirmedTime để màn xác nhận hiển thị đúng giờ đã chốt, giữ lịch sử đề nghị để đối chiếu.
- Chặn xác nhận khi đang chờ phản hồi, chặn xử lý lại yêu cầu đã xác nhận/hủy, khóa quyết định đồng ý/từ chối sau xử lý và sau tải lại.
- Tích hợp mô phỏng lỗi mạng/thử lại, không có kết quả, slot vừa hết; bổ sung ngữ nghĩa lỗi form mobile và nút chọn có trạng thái.
- Sửa 3 hộp thoại ở danh sách desktop/mobile và state sheet: role/aria, focus khi mở, giữ Tab/Shift+Tab, inert nền, Escape và trả focus khi đóng.

## Bằng chứng kiểm tra

Bản ZIP cuối: [stitch-after-fixes.zip](../evidence/2026-12-01/stitch-after-fixes.zip), lấy từ `stitch_c_ng_t_l_ch_kh_m_agile (5).zip` trong Downloads. Gồm 13 HTML (6 desktop, 6 mobile, 1 sheet) và Design System. Các con số dưới đây là kiểm thử kỹ thuật do agent thực hiện, không phải khảo sát người dùng.

| Kiểm tra | Kết quả |
|---|---|
| Luồng dữ liệu, đặt lịch, đổi giờ, quyết định và xác nhận | 24/24 đạt — [flow-results.json](../evidence/2026-12-01/flow-results.json) |
| Lỗi/thử lại, lọc rỗng, hộp thoại và bàn phím | 18/18 đạt — [state-results.json](../evidence/2026-12-01/state-results.json) |
| Cú pháp JavaScript nội tuyến | 26 khối qua node --check, 0 lỗi cú pháp |
| Mở 12 màn trong trình duyệt kiểm thử | Không ghi nhận pageerror trong lượt kiểm tra luồng |

Đã chạy HTML xuất trong Chrome headless với hồ sơ tạm độc lập qua localhost. Harness ánh xạ đường dẫn logic sang các folder do ZIP của Stitch đặt tên; không sửa snapshot gốc. Kiểm tra hành vi gọi các control/handler trong DOM và thao tác bàn phím; tài nguyên ngoài bị chặn trong lượt này. Bố cục được kiểm tra riêng với CSS thật.

## Cách nhóm kiểm tra lại

1. Mở project, chọn màn đặt lịch. Thay tên người liên hệ/người khám và gửi: kết quả phải giữ dữ liệu, hiển thị Chờ xác nhận.
2. Chọn giờ rồi đổi bác sĩ/ngày: giờ cũ phải được xóa, tên đã nhập còn nguyên; chọn giờ mới trước khi gửi.
3. Nhân viên chọn đề nghị13:30: phía người đặt phải thấy13:30. Đồng ý chỉ chuyển chờ xác nhận; nhân viên xác nhận mới chốt13:30.
4. Từ yêu cầu chưa xác nhận có giờ09:00, đề nghị13:30 rồi từ chối: nhân viên xác nhận phải chốt09:00, dù lịch sử còn ghi 13:30. Chạy lại cả desktop/mobile.
5. Bật lỗi mạng và thử lại: dữ liệu còn nguyên; thử tìm kiếm không khớp và slot hết chỗ.
6. Mở dialog, dùng Tab/Shift+Tab không thoát nền; Escape đóng và trả focus. Kiểm tra cả ba vị trí.

## Giới hạn cần giữ rõ

Đây là prototype dữ liệu mô phỏng trong bộ nhớ trình duyệt, chưa phải backend, gửi SMS hay đặt lịch thật. Kết quả trên chứng minh bản HTML xuất chạy qua các ca đã liệt kê; chưa chứng minh đầy đủ wiring/khả năng chia sẻ bộ nhớ giữa các iframe trong preview live của Stitch. ZIP vẫn cần ánh xạ đường dẫn để chạy thành website local, không chỉ giải nén rồi bấm mọi link. Chưa thực hiện thử người dùng thật hoặc audit screen reader toàn diện.

Báo cáo REVIEW-2026-12-01.md giữ nguyên như ảnh chụp tình trạng trước sửa; dùng báo cáo này và snapshot cuối để đánh giá trạng thái sau sửa. Chưa đánh dấu mọi tính năng ngoài phạm vi lịch hẹn là hoàn tất.
SHA256 bản ZIP cuối: `6c106ccfdcebe53ff43c88535be6e7bc68d38b34de448e8ea515897532e95a0e`.


> Cập nhật mới nhất: xem [nghiệm thu sau lượt sửa tiếp](COMPLETION-2026-12-01.md). Báo cáo này giữ kết quả của lượt sửa trước.
