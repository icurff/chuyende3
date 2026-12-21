# Rà 57 AC còn lại của #26 và tiến độ #62

Đã rà đủ 57 dòng từng còn HISTORICAL_BASELINE_NOT_REASSESSED, đối chiếu tiêu chí với code và test hiện tại. Đây là review kỹ thuật của agent; quyết định nghiệm thu do nhóm cung cấp.

## Kết quả theo nguồn

| Loại | Số AC | Ý nghĩa |
|---|---:|---|
| LOCAL_TESTED | 44 | Có test local liên quan và code đã đối chiếu; reviewer vẫn phải xem test đủ từng mệnh đề hay chưa |
| PARTIAL | 11 | Có nguồn/test cho một phần, còn nhánh cần evidence riêng |
| SOURCE_ONLY | 2 | Chỉ kết luận từ mã nguồn cho nội dung cụ thể, không gắn test không liên quan làm bằng chứng đạt |

Chi tiết: [AC-REMAINING-57.csv](../../product-requirements/reviews/AC-REMAINING-57.csv), gồm criterion, source SHA, code/test/line/marker, observation và remaining_check. [AC-READINESS.csv](../../product-requirements/reviews/AC-READINESS.csv) không còn dòng baseline chưa rà. [AC-SIGNOFF.csv](../../product-requirements/AC-SIGNOFF.csv) giữ nguyên **84 NOT_SIGNED_OFF**.

## Mệnh đề vẫn chưa được kiểm chứng đầy đủ

| AC | Việc còn thiếu |
|---|---|
| W01-AC1 | Signup mới qua hosted Auth; SQL trigger guard không thay ca đăng ký thật |
| W01-AC2, W21-AC2 | Logout/đổi tài khoản Auth hosted, dữ liệu cũ bị xóa đúng lúc; cross-tab local không thay ca này |
| W04-AC3 | Race/chỗ đổi qua hosted UI nhiều máy, tách khỏi SQL concurrency |
| W06-AC1 | Nhận thay đổi request trên hosted UI; event message trước đây không thay request event |
| W11-AC1 | Đọc/giải mã QR bằng công cụ độc lập nếu cần xác nhận payload end-to-end |
| W18-AC2 | Xung đột dose qua hosted UI hai tab/account |
| W18-AC3 | Test riêng mọi nhánh số đếm overview; hiện chỉ rà nguồn taken/meds |
| W22-AC3 | Mọi loại danh mục tạm dừng có liên kết lịch sử |
| W24-AC3 | Rà nguồn mọi review hosted; hiện chỉ rà fixture và logic approved |
| W26-AC2 | Mở rộng lỗi mạng/unknown outcome cho các RPC, không coi timeout là rollback |
| W26-AC3 | Reconnect thật và auth switch hosted |
| W28-AC3 | Dịch vụ ngoài/email/camera chưa chạy; mã không có tính năng không phải bằng chứng tích hợp |

Các mục trên vẫn là khoảng trống kỹ thuật hoặc dữ liệu, không gộp thành chỉ cần chữ ký. Những giới hạn còn ghi ở 27 AC đã rà từ trước vẫn giữ nguyên.

## #62

[Bằng chứng](../evidence/remaining-ac-accessibility/README.md) gồm audit từng route/state và ảnh. Đã sửa contrast trong phạm vi patient/Auth và vòng focus modal; không thay global token hoặc palette staff. Màu gradient đã xem ảnh bổ sung. Chưa chạy browser zoom thật, screen reader hoặc kiểm mọi pixel/state; task chưa Done.

## Cần nhóm xác nhận

1. Chọn reviewer/người nghiệm thu và ghi quyết định từng AC đúng nguồn.
2. Review ảnh, sắc độ chữ và cách dùng token/badge nếu muốn đưa các sửa scoped này thành quy tắc chung.
3. Xác định nhánh nào phải bổ sung evidence trước bàn giao và quyết định phạm vi các nhánh chưa có nguồn; không ký thay nhóm.
4. Cung cấp người tham gia/bản ghi hoặc hộp thư QA riêng nếu nghiệm thu đòi UAT/email thật; không tạo dữ liệu khảo sát hoặc phát biểu thay người tham gia.

Giữ #26/#62 mở theo phạm vi hiện hành; việc hoàn tất rà 57 dòng không tự hoàn tất mọi AC hoặc yêu cầu accessibility.
