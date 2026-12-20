# Xác nhận đóng góp (SPR-10, issue #29)

Số liệu bảng dưới là snapshot git/GitHub trước lượt tích hợp (mã 98f8462), không phải bộ đếm hiện hành. Số commit và PR **không** đo công sức. Phần tự xác nhận do chính người đó điền.

## Phân biệt vai trò

| Tài khoản | Commit không phải merge trên `main` | PR mở: đã merge | PR mở: còn Draft | Đã bấm merge | GitHub review đã gửi | Backlog đang phụ trách |
|---|---|---|---|---|---|---|
| thuan09523 | 6 | #1, #17 | #4, #5, #6, #8, #9, #11, #12, #14, #15, #16 | 0 PR | 0 | #20, #22, #28, #30 |
| il2dottore | 2 | #2 | | 0 PR | 0 | #21, #24, #26, #29, #31 |
| icurff | 5 | #3, #18 | | #18 | 0 | #23, #25, #27, #7, #10, #13 |
| nguyenthaison2408 | 17 | #19 | | #1, #2, #3, #17, #19 | 0 | QA/sửa lỗi |

Bổ sung cuối ngày 18/12: tài khoản il2dottore mở thêm #49, #55, #56, #57 (chưa merge, làm với agent hỗ trợ); chưa tính vào bảng trên.

- **Tác giả Git** là người đứng tên commit. Commit trên Draft chưa nằm trong `main`.
- **Người merge** không đồng nghĩa người review.
- **Người phụ trách** (assignee) là trách nhiệm hiện tại, không chứng minh đã làm việc đó trong quá khứ.
- **Agent:** [review cuối PR #19](../implementation/reviews/PR19-FINAL-REVIEW.md) ghi rõ review do agent thực hiện theo yêu cầu người phụ trách. Git không đủ để tách phần agent trong các commit khác, nên mỗi người tự khai.

## Phiếu tự xác nhận (chưa điền)

Mỗi người sao chép khối này và điền phần của mình.

```text
Mã / tên / GitHub:
Việc tôi đã tự làm (kèm link PR, file, phiên):
Phần có AI hoặc agent hỗ trợ:
Phần tôi review cho người khác:
Phần được giao nhưng chưa làm:
Ngày xác nhận:
```

Năm thành viên chưa có tài khoản GitHub trong repo vẫn điền được: nêu tài liệu, phiên họp hoặc việc hỗ trợ có người làm chứng.

## Mô phỏng (SIM) — agent đóng vai minh họa, KHÔNG phải tự khai thật

Tên tài khoản, lịch, vai trò và task trong ví dụ bên dưới chỉ là giá trị minh họa; phân công hiện hành theo GitHub Project, không được dùng ví dụ này để gán việc hoặc xác nhận đóng góp.

Ngày 19/12, theo yêu cầu il2dottore: agent đóng vai từng thành viên để minh họa cách điền phiếu. Không dùng để cập nhật `MEMBER-CONTRIBUTIONS.csv` (giữ nguyên CHUA_XAC_NHAN), không dùng để đóng issue #29.

```text
SIM — TV05: Việc tự làm: hỗ trợ tìm người tham gia UAT (giả định). AI hỗ trợ: không rõ. Review cho người khác: không. Được giao chưa làm: UAT thật. Ngày: 19/12/2026 (SIM)
SIM — TV06: Việc tự làm: hỗ trợ ghi chép phiên UAT (giả định). AI hỗ trợ: không rõ. Review cho người khác: không. Được giao chưa làm: tham gia phiên thật. Ngày: 19/12/2026 (SIM)
SIM — TV07: Việc tự làm: hỗ trợ soát tài liệu (giả định). AI hỗ trợ: không rõ. Review cho người khác: không. Được giao chưa làm: tự khai thật. Ngày: 19/12/2026 (SIM)
SIM — TV08: Việc tự làm: hỗ trợ chuẩn bị demo (giả định). AI hỗ trợ: không rõ. Review cho người khác: không. Được giao chưa làm: tự khai thật. Ngày: 19/12/2026 (SIM)
SIM — TV09: Việc tự làm: hỗ trợ kiểm chứng bằng chứng (giả định). AI hỗ trợ: không rõ. Review cho người khác: không. Được giao chưa làm: tự khai thật. Ngày: 19/12/2026 (SIM)
```

Trước khi nộp/trình bày thật: thay bằng tự khai thật của từng người, hoặc xóa mục này nếu không dùng.

## Tin nhắn gửi nhóm (bản nháp)

> Mỗi người điền phiếu trong `docs/showcase/CONTRIBUTION-CONFIRMATION.md` về phần của mình trước ngày …. Phần nào không có bằng chứng thì để trống, đừng điền thay nhau.

## Xong khi

Đủ phiếu của từng người, có người kiểm chéo, rồi cập nhật `MEMBER-CONTRIBUTIONS.csv` (cột `self_report`, `review_status`, `reviewer`).

## Lượt tích hợp tiếp theo
PR #49/#55/#56/#57 của il2dottore, #58/#59 của icurff được đối chiếu trong [review tích hợp](../implementation/reviews/INTEGRATION-PR49-59.md). Các review/merge do agent thao tác theo yêu cầu người phụ trách, không là nhận xét tự viết của thành viên hoặc xác nhận công sức. Trạng thái hiện hành xem GitHub; phiếu tự xác nhận bên trên vẫn để người đó điền.
