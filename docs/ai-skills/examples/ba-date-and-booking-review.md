# Áp dụng BA — ngày và đặt hộ
**Tác giả: agent; áp dụng trên tài liệu dự án, không phải câu trả lời người dùng hoặc đóng góp được gán cho sinh viên.**

Skill: [healthcare-ba-requirements](../../../.agents/skills/healthcare-ba-requirements/SKILL.md).
Nguồn: [stories](../../product-requirements/USER-STORIES.md), [rules](../../product-requirements/BUSINESS-RULES.md), [contract](../../implementation/SUPABASE-CONTRACT.md), [baseline](../../implementation/evidence/2026-12-09/round-02-fix-verification/baseline.json).

| Rule | Story/AC | Mã/bằng chứng | Giới hạn |
|---|---|---|---|
| Đúng ID; URL sai không đổi người | US-W05-AC1/2; US-W16-AC2/3 | Booking.tsx; invalid-member-fixed.png; RPC ownership | Chưa ký từng AC |
| Family cần birthDate chuẩn, không tương lai | US-W16-AC1 | Migration 008; SQL probes/hosted retest | Profile.birthDate vẫn có thể trống |
| Dose cần date chuẩn, đúng thuốc/ngày | US-W18-AC1/2 | Migration 008; SQL/RLS/regressions | Không chứng minh hiệu quả y khoa |
| Accepted chưa confirmed | US-W06-AC2; US-W09-AC2 | Contract portal_command | Không tự đổi state |
| Chỉ owner được đặt hộ | US-W05-AC2 | RPC/RLS positive/negative controls | Không gộp theo tên |

AC diễn giải đề xuất để review: Given form gia đình/nhật ký, When ngày rỗng/sai chuẩn/tương lai, Then UI và server từ chối, không tạo bản ghi; ngày ISO hợp lệ thuộc quyền thì lưu/reload được.
Ảnh hưởng: form, Booking guard, RPC, contract, migration tương thích và test ngày/quyền. Không sửa migration đã áp dụng hoặc tự gán ngày lịch sử. Cần nhóm xác nhận chính sách trường và nghiệm thu.
[84 AC](../../product-requirements/AC-SIGNOFF.csv) vẫn chưa ký, không suy từ vài test tương tự thành đạt toàn bộ.
