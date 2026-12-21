Tiến độ hiện hành: đã rà đủ 57 AC còn lại; xem [bản rà tiếp và giới hạn](AC-REMAINING-57-REVIEW.md). Các số “57 còn baseline” trong bản dưới là lịch sử của PR #70.

# Tiến độ kỹ thuật #26 và #62

Theo yêu cầu người phụ trách, agent sửa lỗi có thể tái hiện và bổ sung bằng chứng; không thu hẹp điều kiện nghiệm thu hoặc ký thay nhóm.

## #26 — đối chiếu AC

- Đã chạy bộ regression mới, chi tiết trong [evidence](../evidence/patient-visual-qa/README.md).
- Bổ sung kiểm chi tiết bác sĩ/cơ sở/chuyên khoa/phí, đổi bác sĩ/ngày giữ thông tin và xóa slot, tải đúng PNG QR, modal keyboard và responsive matrix.
- [AC-EVIDENCE-UPDATE.csv](../../product-requirements/reviews/AC-EVIDENCE-UPDATE.csv) có 15 AC, đúng layer/SHA/check và giới hạn. [AC-READINESS.csv](../../product-requirements/reviews/AC-READINESS.csv) được cập nhật tương ứng.
- Không sửa [sổ ký nghiệm thu](../../product-requirements/AC-SIGNOFF.csv): 84 NOT_SIGNED_OFF. Không chuyển toàn task Done.
- 57 AC còn baseline chưa tái đánh giá chi tiết; cần tiếp tục rà kỹ thuật từng mệnh đề và phản chứng. Không dùng 120 test hoặc 41 API để đánh dấu tất cả AC đạt.
- Đủ 10 Draft PR cũ đã được xử lý; không còn phải merge lại. Nguồn: [review tích hợp](PATIENT-DRAFT-INTEGRATION.md).

## #62 — patient visual/accessibility QA

- Đã sửa chữ hero/thao tác nhanh, tăng tương phản description và xử lý xuống dòng; không thay token/badge dùng chung.
- Đã sửa accessible name và focus restore cho EditModal dùng chung. Regression patient và staff đều có trong lượt E2E đầy đủ.
- Có ảnh trước/sau, 116 quan sát route/viewport và fixture tên dài. Chưa review trực quan mọi route/state.
- Giữ assignee thuan09523; phần agent thực hiện được ghi đúng nguồn. Đầu ra này không tự xác nhận đóng góp của thành viên.
- Còn browser zoom thật, screen reader, full contrast và state-by-state QA. Cần review phạm vi đã kiểm trước khi Done.

## Phần cần nhóm quyết định

1. Chọn reviewer/người nghiệm thu AC và xác nhận quyết định đúng nguồn; không ký hàng loạt theo số test.
2. Thống nhất ngưỡng chữ và ảnh hưởng token/badge chung trước khi áp dụng rộng.
3. Chấp nhận giới hạn hoặc bổ sung nguồn người thật/email nếu muốn nghiệm thu các nhánh liên quan; #24/#25 Done theo phạm vi thu hẹp không cung cấp bằng chứng này.

Các việc rà 57 AC và mở rộng QA còn lại là công việc kỹ thuật chưa xong; không gộp thành việc nhóm chỉ cần xác nhận.
