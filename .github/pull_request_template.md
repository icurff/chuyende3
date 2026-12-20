## Vấn đề và hành vi sau sửa

References #ISSUE; Story/AC: ghi đúng mã. Dùng Closes chỉ khi issue thực sự đạt Done.

## Thay đổi và ảnh hưởng

Màn, role, contract/RPC/migration, dữ liệu và compatibility khi liên quan.

## Kiểm chứng đã thực hiện

- Lệnh/case, SHA/môi trường, expected/actual và evidence.
- Local fixture/PGlite và hosted Supabase ghi riêng; chưa chạy thì ghi chưa chạy.
- Khi liên quan backend: ownership/RLS/role, RPC/revision, Storage/Realtime, dữ liệu QA và cleanup.

## Giới hạn và review

Blocker, rollback/deploy nếu có; phần chờ người review/AC/UAT. File mô phỏng không là evidence đã test, nghiên cứu hoặc nghiệm thu. Không đưa secrets/bệnh án thật vào PR.
