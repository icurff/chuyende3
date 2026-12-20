# Đối chiếu phiên bản build
Phần triển khai mới tạo asset /build-info.json trong production build. Asset chỉ gồm schemaVersion, commit, commitSource, workingTree, builtAt; không đưa env, khóa hoặc thông tin tài khoản vào JSON. Dev server không tự tạo bằng chứng production.

## Quy trình
1. Ghi URL mục tiêu do nhóm chọn, loại preview/production và SHA từ GitHub/deployment có nguồn.
2. Chạy từ apps/web: node scripts/check-build-identity.mjs https://<origin> <full-40-character-sha>.
3. Lưu output: PASS nghĩa là metadata khớp SHA chọn và workingTree clean; FAIL nghĩa là commit khác; BLOCKED khi trang bị bảo vệ, không có JSON, metadata thiếu/sai (gồm builtAt ISO UTC hợp lệ) hoặc working tree dirty/unknown.
4. Đối chiếu nguồn deployment/CI cùng phiên bản, Auth redirect và Supabase project thực sự dùng. Marker không tự chọn môi trường hoặc ký release gate.
URL chỉ nhận origin HTTPS; HTTP cho loopback local. Không dùng URL có token, thông tin đăng nhập hoặc đường dẫn. Công cụ không tự sửa Auth, deploy, seed hoặc ghi backend.

## Nguồn metadata
Build ưu tiên VERCEL_GIT_COMMIT_SHA hợp lệ trong môi trường VERCEL=1, nếu không thì đọc Git HEAD. Không có nguồn thì commit null, source unknown. Trạng thái working tree được ghi rõ; local build với thay đổi chưa commit không được báo là release đã xác minh.
Vercel cấu hình no-store cho endpoint để giảm nhầm metadata cũ. Cần build/deploy thay đổi này trước khi kiểm trên web thật; nhánh code có endpoint không chứng minh URL đang chạy đã có endpoint.

## Dữ liệu UAT
Có số đếm QA không đồng nghĩa đủ ca UAT. Cần đúng tài khoản/role, ID, ngày tiếp đón hợp lệ, nguồn đã được phép chia sẻ và cleanup được thống nhất. Dùng công cụ chỉ đọc node scripts/inspect-uat-data.mjs để lấy exact HEAD counts theo RLS; error/count null được ghi UNAVAILABLE, không biến thành 0.

## Artifact Vercel và trạng thái dirty
Thư mục .vercel/ chứa metadata/output do công cụ deploy sinh, được ignore ở root và package con. Rule này không bỏ qua file nguồn chưa commit: thay đổi file đã track hoặc file source mới vẫn báo dirty, Git không đọc được vẫn unknown; CLI tiếp tục BLOCKED cho cả hai trạng thái.
Regression dùng Git repo tạm: artifact ở root/package không làm dirty; sửa source hoặc thêm source chưa track vẫn dirty; ngoài repo là unknown. Không ép clean theo biến VERCEL.
Nguồn quy ước: [Vercel CLI — keep local metadata out of the repository](https://vercel.com/academy/build-and-launch-with-ai/use-vercel-cli).
