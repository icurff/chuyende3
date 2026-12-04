# Kế hoạch Research & Discovery

## Công việc

| Bước | Người phụ trách | Đầu ra |
|---|---|---|
| Rà vấn đề, persona và journey phía người bệnh | Thành viên 1 | Ghi rõ hành vi giả thuyết và điểm chưa có căn cứ |
| Rà hành trình lễ tân/bác sĩ/quản trị | Thành viên 2 | Quy trình cần xác minh, trường dữ liệu và ngoại lệ |
| Rà khả thi dùng chung và quyền | Thành viên 3 | Mô hình quyền, kịch bản Supabase và kết quả kỹ thuật |
| Tổng hợp/refine yêu cầu và kiểm tra kết luận | Cả ba, phối hợp QA | Bằng chứng → giả định → quyết định → story/task |

Đọc [giả định ưu tiên](prioritized-assumptions.md) trước khi tuyển. Thành viên phụ trách đề xuất đối tượng/kênh tiếp cận; chưa có người nào được coi là đã tuyển chỉ vì được ghi trong kế hoạch.

## Phân biệt hai loại kiểm chứng

**Nhu cầu/quy trình:** phỏng vấn người thật về sự việc đã xảy ra, sau đó quan sát tác vụ phù hợp. Chưa có dữ liệu thực hiện.

**Kỹ thuật:** build/unit/browser/SQL local đã có bằng chứng; cloud cần project Supabase và kiểm tra giữa tài khoản/thiết bị. Hai loại không thay thế nhau.

## Thứ tự thực hiện

1. Rà rubric của thầy và phạm vi PRD.
2. Chốt các câu hỏi trọng tâm cho A01/A04/A08, giữ tối đa ba ưu tiên đợt đầu.
3. Tuyển đúng vai trò, xin đồng ý, dùng mã người tham gia; không thu bệnh án.
4. Phỏng vấn theo [guide](interview-guide.md), ghi lời kể và phản chứng.
5. Tổ chức thử tác vụ bằng dữ liệu giả nếu phù hợp; ghi mức trợ giúp.
6. Tổng hợp trong bảng dưới, cập nhật Vision/Journey/rules khi có căn cứ.
7. Cập nhật backlog và task có lý do, không tự chuyển thành Done.

## Sổ bằng chứng và quyết định

| Mã bằng chứng | Loại/nguồn | Điều thực sự ghi nhận | Giả định | Giới hạn/phản chứng | Quyết định và ảnh hưởng |
|---|---|---|---|---|---|
| [chưa có] | [trống] | [trống] | [trống] | [trống] | [trống] |

Đường dẫn tệp nghiên cứu người thật giữ trong nơi riêng được cho phép, không công khai dữ liệu thô. Dùng [biểu mẫu validation](validation/2026-12-02/04-session-notes-template.md) nếu cần, ghi mã giả định trong bộ tài liệu hiện tại.

## Điều kiện kết luận

Chỉ nêu điều dữ liệu hỗ trợ. Ý kiến nội bộ là feedback nhóm; AI nhập vai là mô phỏng; test kỹ thuật là hành vi phần mềm. Chưa đặt số người tham gia, tỷ lệ thành công, ngân sách hoặc mốc hoàn thành nghiên cứu khi nhóm chưa có căn cứ.
