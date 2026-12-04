# Triển khai Healthcare Portal Web v0.3

**Hiện hành 04/12/2026:** sản phẩm web cho bài cuối kỳ, mở rộng theo hướng MediCare Plus và dùng Supabase cho dữ liệu dùng chung.

- [Screen map và thao tác đầy đủ](FRONTEND-SCREEN-MAP.md).
- [Gallery web hiện tại](PRODUCT-GALLERY.md).
- [Kiến trúc React + Supabase](ARCHITECTURE-WEB-SUPABASE.md).
- [Kết nối project Supabase của nhóm](../../supabase/README.md).
- [Phân công 3 người + QA](../team/VIBE-CODING-WEB-SUPABASE.md).
- [PRD web v0.3](../product-requirements/PRD-WEB-v0.3.md).
- [Design web v2](../design-prototype/DESIGN-WEB-v2.md).
- [Báo cáo kiểm tra](WEB-REVIEW-2026-12-04.md).
- [Chạy frontend](../../apps/web/README.md).

Các tài liệu CONCEPT-GALLERY, CONCEPT-REVIEW và BACKEND-PROPOSAL ghi phương án giai đoạn trước. Đọc ngày/phiên bản nguồn; hiện tại không giới hạn sản phẩm ở ba trang hoặc một người thao tác. Backend chính là Supabase, Express dành cho tích hợp ngoài nếu cần về sau.

Nhóm chưa tạo project Supabase tại thời điểm triển khai; vì vậy các dịch vụ hosted Auth/Realtime/Storage chưa được xác nhận chạy giữa nhiều máy. Mã tích hợp và migration đã chuẩn bị, kiểm tra cục bộ. Bộ dữ liệu phát triển không tự được nhập sang cloud.
