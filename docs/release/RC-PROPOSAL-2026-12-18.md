# Đề xuất release candidate (SPR-08, issue #27)

**Đề xuất do agent soạn ngày 18/12. Không phải quyết định release, không deploy hay merge gì.**

## Ứng viên

| Mục | Giá trị |
|---|---|
| SHA | `main` 98f8462 (Web checks và Vercel đạt) |
| URL bàn giao đề xuất | `https://chuyende3.vercel.app` |
| Migration cần có | 001–008 |
| Bản đang chạy trên URL | [Có các chuỗi do PR #19 thêm vào](../implementation/evidence/2026-12-18/hosted-bundle-markers.json); **chưa xác nhận đúng SHA** |

## Đối chiếu [release gate](RELEASE-GATE.md)

| Gate | Trạng thái | Căn cứ / việc còn thiếu |
|---|---|---|
| 1. SHA, URL, PR được review, CI đạt | Một phần | CI đạt; PR #19 không có GitHub review; SHA trên URL chưa đọc được |
| 2. Ký 84 AC | **Chưa đạt** | Chưa ký AC nào; đối chiếu nháp ở PR #49 |
| 3. Không còn lỗi nhầm người, lộ dữ liệu, quyền | **Chưa đạt** | #50: sửa tên người được khám vẫn giữ hồ sơ cũ (nhầm người) |
| 4. Smoke và recovery | **Chưa đạt** | Smoke có đăng nhập chưa chạy; email recovery mới đạt một phần (#25) |
| 5. UAT, hướng dẫn, release notes | **Chưa đạt** | UAT NOT_RUN (#24) |
| 6. Dữ liệu QA, secrets, phục hồi | Chưa xác nhận | Cần người quản lý Supabase và Vercel |

**Đề xuất: chưa release.** Việc chặn rõ nhất về mã là #50; #51–#54 nhẹ hơn. Cả năm lỗi đã có bản sửa ở PR #57, chưa review và merge. Sau khi merge cần chọn lại SHA.

## Kế hoạch quay lui (đề xuất, chưa diễn tập)

1. Web: người có quyền Vercel đưa deployment production trước đó lên lại (Instant Rollback), ghi ID trước khi deploy.
2. Database: migration chỉ đi tới. Không xoá hay sửa migration đã áp dụng; lỗi thì thêm migration sửa.
3. Không lùi web về trước PR #19 (fa72a63) khi database đã ở 008: PR #19 thêm migration 006–008 và tổ hợp web cũ với database mới **chưa được thử**.
4. Sau quay lui: chạy lại smoke và ghi vào sổ deployment.

## Smoke trên URL

- Ẩn danh, chỉ đọc: kết quả ở PR #55 (45 lượt mở trang đạt).
- Cần tài khoản QA và người được phép: S02–S11 trong [smoke checklist](SMOKE-CHECKLIST.md) (Auth, role, Storage, Realtime, recovery).

## Quyết định (chưa điền)

SHA/URL: …; người quyết định: …; kết quả: …; lý do: …; ngày: ….
