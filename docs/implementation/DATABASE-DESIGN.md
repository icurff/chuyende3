# Thiết kế database Healthcare Portal

## Phạm vi và nguồn

Mô tả từ [9 migrations](../../supabase/migrations/) và [Supabase Contract](SUPABASE-CONTRACT.md), không phải kết quả truy vấn schema live trong lượt rà hồ sơ. Migrations đã áp dụng là nguồn chuẩn; đọc toàn chuỗi để thấy các thay đổi/hardening. [Kiến trúc](ARCHITECTURE-WEB-SUPABASE.md) giải thích giao tiếp của frontend.

## ERD các quan hệ khóa ngoại

~~~mermaid
erDiagram
    AUTH_USERS ||--o| PORTAL_PROFILES : id
    PORTAL_PROFILES ||--o{ PORTAL_REQUESTS : owner_id
    PORTAL_CATALOG |o--o{ PORTAL_REQUESTS : doctor_id
    PORTAL_PROFILES ||--o{ PORTAL_OPERATIONS : actor_id
    PORTAL_REQUESTS ||--o{ PORTAL_OPERATIONS : request_id
    PORTAL_PROFILES ||--o{ PORTAL_ENTRIES : owner_id
    PORTAL_PROFILES |o--o{ PORTAL_ENTRIES : peer_id

    AUTH_USERS {
        uuid id PK
    }
    PORTAL_PROFILES {
        uuid id PK,FK
        text display_name
        text phone
        text role
        jsonb metadata
    }
    PORTAL_CATALOG {
        text id PK
        text kind
        int revision
        jsonb data
    }
    PORTAL_REQUESTS {
        text id PK
        uuid owner_id FK
        jsonb data
        text doctor_id FK "generated"
        text status "generated"
        text appointment_date "generated"
        text confirmed_time "generated"
        int revision "generated"
        text submission_id "generated"
        timestamptz created_at
    }
    PORTAL_OPERATIONS {
        uuid actor_id PK,FK
        text operation_id PK
        text request_id FK
        jsonb command
    }
    PORTAL_ENTRIES {
        uuid id PK
        uuid owner_id FK
        uuid peer_id FK "nullable"
        text kind
        int revision
        jsonb data
        timestamptz created_at
    }
~~~

Sơ đồ thể hiện khóa ngoại vật lý. doctor_id là cột generated từ JSON; quy tắc bác sĩ hợp lệ nằm thêm trong RPC. Các tham chiếu trong JSON không tự trở thành khóa ngoại PostgreSQL.

## Từ điển bảng và trách nhiệm

| Bảng | Vai trò | Quy tắc chính |
|---|---|---|
| portal_profiles | Tài khoản và role tin cậy | id nối auth.users; metadata đăng ký không tự quyết định role đặc quyền. |
| portal_catalog | Bác sĩ, cơ sở, dịch vụ | data lưu thuộc tính từng loại, revision phục vụ kiểm xung đột. |
| portal_requests | Yêu cầu và lịch sử lịch khám | owner_id là người sở hữu; data chứa người khám, trạng thái/lịch sử; cột generated phục vụ query/ràng buộc. |
| portal_operations | Kết quả lệnh để retry/idempotency | Khóa ghép actor_id + operation_id; request_id nối yêu cầu. Không mở cho client đọc/ghi tùy ý. |
| portal_entries | Thành viên gia đình, phiếu, lab, thuốc, dose, tin nhắn và các loại hỗ trợ | Mỗi bản ghi có kind/owner/peer/revision. Quyền và validation phụ thuộc loại. |

data.requestId, medicineId hoặc liên kết hồ sơ trong JSON được kiểm theo loại trong RPC. catalog.data.userId liên kết bác sĩ với tài khoản theo contract. Không vẽ những quan hệ này như thể đã có FK vật lý.

## Ràng buộc nghiệp vụ đáng chú ý

- Unique theo owner_id/submission_id để nhận diện gửi yêu cầu.
- Unique có điều kiện trên bác sĩ/ngày/giờ khi confirmed; pending chưa giữ chỗ.
- Unique theo request cho check-in/record và theo ngày/số hàng chờ cho check-in.
- Unique theo owner/medicine/date cho dose, theo owner/request cho payment; quy tắc favorite được bổ sung ở migration sửa audit.
- RPC kiểm revision, quyền người thực hiện và trạng thái chuyển tiếp; transaction giữ dữ liệu và sự kiện liên quan nhất quán.
- Validation ngày và quan hệ hồ sơ được tăng cường qua các migration runtime-integrity/full-audit/required-patient-dates.

Nguồn schema và index ban đầu: [portal_core](../../supabase/migrations/202612040001_portal_core.sql). Phần sửa tiếp: [full_audit_fixes](../../supabase/migrations/202612090007_full_audit_fixes.sql), [required_patient_dates](../../supabase/migrations/202612090008_required_patient_dates.sql), [advisor_hardening](../../supabase/migrations/20261220092556_advisor_hardening.sql).

## Quyền và tệp

RLS kiểm các lần đọc theo tài khoản, role và phân công. RPC kiểm lệnh ghi, quyền và nội dung. Bucket medical-documents là private; đường dẫn và bản ghi lab phục vụ quyền đọc, không phải FK trực tiếp giữa JSON và storage.objects. Chi tiết [storage_realtime](../../supabase/migrations/202612040004_storage_realtime.sql) và contract; các migration sau có thể bổ sung/hardening chính sách.

[Kiểm thử SQL/RLS](TEST-EXECUTION-REPORT.md) là bằng chứng theo phiên đã chạy. Sơ đồ tài liệu không tự xác nhận database hosted đang cùng schema hoặc tất cả ca nghiệp vụ đã đạt.
