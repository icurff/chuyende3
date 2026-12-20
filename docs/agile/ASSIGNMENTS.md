# Phân công Backlog cho ba thành viên

[Mở bảng Scrum](https://github.com/users/nguyenthaison2408/projects/2/views/2). Đã gán assignee thật cho cả 38 mục. 15 mục Backlog có người phụ trách chính như dưới đây; không tự chuyển In progress hoặc ghi cam kết Sprint khi chưa bắt đầu.

## Trách nhiệm chính

| Tài khoản | Backlog được giao | Phạm vi |
|---|---|---|
| thuan09523 | 4 mục: #20, #22, #28, #30 | Nghiên cứu/giá trị, thực hành Skills Kit; tiếp tục hỗ trợ patient FE |
| il2dottore | 5 mục: #21, #24, #26, #29, #31 | Điều phối, UAT, review/AC, đóng góp và tổng duyệt; tiếp tục chuyên môn/admin/UI |
| icurff | 6 mục: #7, #10, #13, #23, #25, #27 | Đối chiếu BE, môi trường, email và release |
| nguyenthaison2408 | QA/sửa lỗi xuyên suốt, PR #19 | Tái kiểm thử, kiểm tra evidence/gate; không giao thêm module phát triển |

## Thứ tự phối hợp

1. Có thể bắt đầu song song #20, #21, #23, #7/#10/#13, #29 và #30.
2. #22 theo mục tiêu đã review ở #20. Sau môi trường #23, bắt đầu email #25 và review/AC #26; UAT #24 cần người phù hợp từ #22 và môi trường sẵn sàng.
3. #28 dùng nguồn thực của research/UAT; #27 chỉ đóng khi đủ review/gate. #31 có thể diễn tập trên preview có nhãn, không cần giả vờ đã release production.

Các phụ thuộc là thứ tự thực hiện đã chuẩn bị, chưa phải thời hạn/capacity. Gán #21 cho người điều phối không tự bổ nhiệm PO/SM.

## #20 — [SPR-01] Review OP-01..03 và Business Goals

**Chính:** thuan09523. **Phối hợp:** il2dottore, nguyenthaison2408.

**Phụ thuộc:** Có thể bắt đầu độc lập.

1. Đối chiếu OP-01..03 với Problem Statement, A01/A04 và phạm vi sản phẩm.
2. Đề xuất ưu tiên định tính, giữ cả phản chứng và câu hỏi cần kiểm chứng.
3. Tổng hợp ý kiến nhóm, ghi quyết định thật và người xác nhận.

**Đầu ra:** Opportunity Backlog, Business Goals và Decision Log khớp nhau.

**Điều kiện review:** Có ý kiến/decision có nguồn; không suy nhu cầu từ số màn/test.

## #21 — [SPR-02] Xác nhận Team Charter, PO/SM và người nhận việc

**Chính:** il2dottore. **Phối hợp:** thuan09523, icurff, nguyenthaison2408.

**Phụ thuộc:** Có thể bắt đầu độc lập.

1. Điều phối nhóm xác nhận PO/SM, trách nhiệm và cách review.
2. Chốt Sprint Goal, ngày/capacity và cách nhận task khi nhóm thống nhất.
3. Cập nhật Charter, Sprint Plan và issue; không gắn lịch quá khứ.

**Đầu ra:** Team Charter và kế hoạch Sprint có xác nhận thật.

**Điều kiện review:** Assignee là người điều phối việc này, không tự trở thành Scrum Master/PO.

## #22 — [SPR-03] Tiếp cận và phỏng vấn người phù hợp

**Chính:** thuan09523. **Phối hợp:** il2dottore, nguyenthaison2408.

**Phụ thuộc:** [#20](https://github.com/icurff/chuyende3/issues/20).

1. Tìm người phù hợp, xin đồng ý và đặt lịch phỏng vấn; nhóm tự liên hệ.
2. Dùng câu hỏi hành vi, ghi sự việc thực và phản chứng theo mã ẩn danh.
3. Cập nhật evidence register; chưa tiếp cận được thì ghi blocker.

**Đầu ra:** Bản tổng hợp nguồn thật đã loại nhận diện, liên kết A01/A04.

**Điều kiện review:** Không dùng SIM hoặc bạn học nhập vai như người dùng thực.

## #23 — [SPR-04] Chọn môi trường/commit và chuẩn bị dữ liệu UAT

**Chính:** icurff. **Phối hợp:** nguyenthaison2408, il2dottore.

**Phụ thuộc:** Có thể bắt đầu độc lập.

1. Chọn SHA/URL dùng cho UAT, phân biệt preview và production.
2. Đối chiếu ledger 001–008, role QA, doctor UID, catalog và Storage/Realtime.
3. Chuẩn bị dữ liệu giả được phép và cách cleanup; không đưa secrets lên Git.

**Đầu ra:** Phiếu môi trường gồm SHA/URL/migration/tài khoản vai trò/dữ liệu QA.

**Điều kiện review:** QA kiểm tra môi trường dùng được; không tự đổi backend live chỉ từ việc nhận issue.

## #24 — [SPR-05] Thực hiện UAT theo bốn vai trò phù hợp

**Chính:** il2dottore. **Phối hợp:** thuan09523, icurff, nguyenthaison2408.

**Phụ thuộc:** [#22](https://github.com/icurff/chuyende3/issues/22), [#23](https://github.com/icurff/chuyende3/issues/23).

1. Điều phối các phiên UAT theo vai trò; thuan09523 hỗ trợ phía patient.
2. Người tham gia tự làm tác vụ, ghi actual/trợ giúp/defect và phần chưa thử.
3. Gửi QA review kết quả, tách diễn tập nội bộ với UAT mục tiêu.

**Đầu ra:** Session/result có mã, SHA/URL, evidence và quyết định.

**Điều kiện review:** Chỉ ghi kết quả thật; thiếu người tham gia hoặc môi trường thì chưa đóng.

## #25 — [SPR-06] Kiểm chứng email tài khoản thử

**Chính:** icurff. **Phối hợp:** nguyenthaison2408.

**Phụ thuộc:** [#23](https://github.com/icurff/chuyende3/issues/23).

1. Kiểm tra Auth site URL/redirect và cấu hình email hiện hành.
2. Phối hợp QA dùng tài khoản thử và hộp thư được phép để kiểm tra thư/link/đổi mật khẩu/login.
3. Ghi actual hoặc blocker; nếu cần sửa, tạo thay đổi nhỏ và retest.

**Đầu ra:** Bằng chứng recovery trọn luồng hoặc blocker cụ thể, không có secrets.

**Điều kiện review:** HTTP 200 không đủ; không thay mật khẩu tài khoản cá nhân đang dùng.

## #26 — [SPR-07] Review PR #19 và đối chiếu đủ AC

**Chính:** il2dottore. **Phối hợp:** thuan09523, icurff, nguyenthaison2408.

**Phụ thuộc:** [#23](https://github.com/icurff/chuyende3/issues/23).

1. Review độc lập PR #19: UI/shared/chuyên môn; thuan09523 rà AC patient, icurff rà BE.
2. Đối chiếu từng AC với case/evidence; ghi phần chưa thử và không ký hàng loạt.
3. Tổng hợp nhận xét và yêu cầu sửa; QA tái kiểm thử, người có quyền quyết định merge.

**Đầu ra:** Review PR và sổ 84 AC có evidence/decision tương ứng.

**Điều kiện review:** Có thể bắt đầu review trước UAT; các AC còn thiếu email/UAT phải ghi thiếu, không tự merge.

## #27 — [SPR-08] Release candidate, smoke URL bàn giao

**Chính:** icurff. **Phối hợp:** il2dottore, nguyenthaison2408.

**Phụ thuộc:** [#24](https://github.com/icurff/chuyende3/issues/24), [#25](https://github.com/icurff/chuyende3/issues/25), [#26](https://github.com/icurff/chuyende3/issues/26), [#7](https://github.com/icurff/chuyende3/issues/7), [#10](https://github.com/icurff/chuyende3/issues/10), [#13](https://github.com/icurff/chuyende3/issues/13).

1. Đề xuất RC/URL/SHA và đối chiếu release gate với reviewer.
2. Sau quyết định được phép mới triển khai; kiểm tra deep link/Auth/role/Storage/Realtime trên URL bàn giao.
3. Phối hợp QA chạy smoke, cập nhật release notes/deployment register và rollback.

**Đầu ra:** Bản bàn giao xác định, smoke actual và quyết định release.

**Điều kiện review:** Nhận issue không tự cấp phép merge/deploy; preview xanh không là production đã nghiệm thu.

## #28 — [SPR-09] Đánh giá outcome từ dữ liệu thu được

**Chính:** thuan09523. **Phối hợp:** il2dottore, nguyenthaison2408.

**Phụ thuộc:** [#22](https://github.com/icurff/chuyende3/issues/22), [#24](https://github.com/icurff/chuyende3/issues/24).

1. Tổng hợp nguồn nghiên cứu/UAT theo BG-01..04 và các giả định.
2. Phân biệt output/outcome, ghi cả phản chứng và giới hạn lấy mẫu.
3. Cập nhật Value Assessment, đề xuất điều chỉnh có căn cứ.

**Đầu ra:** Đánh giá giá trị có nguồn và kết luận đúng phạm vi.

**Điều kiện review:** Không tạo KPI, tỷ lệ hoặc hiệu quả vận hành từ dữ liệu mô phỏng/test kỹ thuật.

## #29 — [SPR-10] Mỗi thành viên xác nhận đóng góp

**Chính:** il2dottore. **Phối hợp:** thuan09523, icurff, nguyenthaison2408.

**Phụ thuộc:** Có thể bắt đầu độc lập.

1. Thu tự xác nhận đóng góp và link PR/artifact của từng thành viên trong phạm vi nhóm xác nhận.
2. Phân biệt tác giả Git, người review, người bảo trì và phần agent hỗ trợ.
3. Cập nhật contribution register, để trống phần chưa có nguồn.

**Đầu ra:** Bảng đóng góp có evidence và xác nhận của chính người liên quan.

**Điều kiện review:** Điều phối thu thông tin, không ký thay hoặc biến assignee Done thành tác giả quá khứ.

## #30 — [SPR-11] Thử dùng bốn Skills Kit và review đầu ra

**Chính:** thuan09523. **Phối hợp:** il2dottore, icurff, nguyenthaison2408.

**Phụ thuộc:** Có thể bắt đầu độc lập.

1. thuan09523 thử quy trình PO; il2dottore thử BA; icurff thử Developer; người phụ trách QA thử QA.
2. Mỗi người lưu input, prompt/skill, output, lỗi phát hiện và giới hạn thật.
3. Tổng hợp usage log, đề xuất sửa kit và kiểm tra lại thay đổi.

**Đầu ra:** Bốn lượt thực hành do thành viên xác nhận và review đầu ra.

**Điều kiện review:** Ví dụ agent đã có không thay việc nhóm thực hành; thử skill không tự bổ nhiệm vai trò PO/SM.

## #31 — [SPR-12] Rehearsal và retrospective thật

**Chính:** il2dottore. **Phối hợp:** thuan09523, icurff, nguyenthaison2408.

**Phụ thuộc:** [#21](https://github.com/icurff/chuyende3/issues/21), [#23](https://github.com/icurff/chuyende3/issues/23), [#26](https://github.com/icurff/chuyende3/issues/26).

1. Điều phối tổng duyệt: thuan09523 patient/research, il2dottore staff/UI, icurff BE, người phụ trách QA trình bày test/giới hạn.
2. Chạy theo SHA/URL và lịch cơ sở hợp lệ; chuẩn bị bằng chứng ghi sẵn có nhãn nếu không tiếp đón được hôm nay.
3. Tổ chức retrospective thật, ghi người/ngày/nhận xét/action và người tự nhận.

**Đầu ra:** Rehearsal log, lỗi cần sửa và biên bản retro thực.

**Điều kiện review:** Có thể diễn tập preview có nhãn; không dùng kịch bản SIM làm biên bản đã họp.

## #7 — BE follow-up: enforce active facility and same-day time rules in portal_available

**Chính:** icurff. **Phối hợp:** il2dottore, nguyenthaison2408.

**Phụ thuộc:** Có thể bắt đầu độc lập.

1. Đối chiếu issue cũ với bản sửa và report PR #19 trước khi viết lại code.
2. Kiểm tra active facility, giờ đã qua theo Việt Nam và positive control hợp lệ qua RPC.
3. Nếu còn gap thì tạo migration mới/test; nếu đã giải quyết, dẫn evidence và chờ quyết định đóng.

**Đầu ra:** Liên kết source/test/actual cho portal_available và quyết định issue.

**Điều kiện review:** Không sửa migration 006–008 đã áp dụng hoặc đóng từ việc chỉ thấy code tương tự.

## #10 — BE follow-up: enforce one self family profile per patient

**Chính:** icurff. **Phối hợp:** thuan09523, nguyenthaison2408.

**Phụ thuộc:** Có thể bắt đầu độc lập.

1. Đối chiếu quy tắc một self profile với migration/report hiện có.
2. Kiểm tra tạo trùng và cập nhật hợp lệ, owner khác không tác động được.
3. Ghi ca thực, source và đề nghị đóng hoặc sửa gap bằng migration mới.

**Đầu ra:** Bằng chứng constraint/RPC/ownership cho self profile.

**Điều kiện review:** Kiểm chứng dữ liệu QA đúng quyền; không xóa dữ liệu lịch sử để làm báo cáo đẹp.

## #13 — BE follow-up: enforce medicine and daily dose integrity in RPC

**Chính:** icurff. **Phối hợp:** thuan09523, nguyenthaison2408.

**Phụ thuộc:** Có thể bắt đầu độc lập.

1. Đối chiếu ràng buộc thuốc/dose với bản sửa PR #19 và migrations đã áp dụng.
2. Rà xóa thuốc có dose, unique thuốc/ngày, ngày chuẩn và quyền owner.
3. Ghi test/actual/cleanup, yêu cầu sửa nếu còn lỗi và review quyết định đóng.

**Đầu ra:** Bằng chứng tích hợp medicine/dose và trạng thái giải quyết issue.

**Điều kiện review:** Phân biệt SQL local với hosted; không đổi ngày lịch sử hoặc sinh chỉ định y khoa.

## Assignee của việc Done

Assignee của 17 gói đầu ra là người bảo trì/tái kiểm tra từ thời điểm phân công này; không đổi người đó thành tác giả quá khứ. Năm PR đã merge được gán cho tác giả GitHub đã xác minh. PR #19 do nguyenthaison2408 phụ trách QA/sửa lỗi, reviewer vẫn là người khác theo #26.

| Mã đầu ra | Người bảo trì hiện tại |
|---|---|
| DONE-01 | thuan09523 |
| DONE-02 | thuan09523 |
| DONE-03 | thuan09523 |
| DONE-04 | il2dottore |
| DONE-05 | il2dottore |
| DONE-06 | il2dottore |
| DONE-07 | icurff |
| DONE-08 | icurff |
| DONE-09 | nguyenthaison2408 |
| DONE-10 | nguyenthaison2408 |
| DONE-11 | nguyenthaison2408 |
| DONE-12 | il2dottore |
| DONE-13 | nguyenthaison2408 |
| DONE-14 | icurff |
| DONE-15 | il2dottore |
| DONE-16 | nguyenthaison2408 |
| DONE-17 | nguyenthaison2408 |

## Cập nhật khi làm việc

Người được giao đọc issue, xác nhận có thể nhận việc/capacity, rồi chuyển In progress khi thực sự bắt đầu. Mỗi PR ghi issue/story/AC, lệnh/case và actual; QA tái kiểm thử. Không dùng assignee hay dữ liệu SIM làm bằng chứng nghiên cứu hoặc đóng góp lịch sử.

[Dữ liệu phân công và kết quả đọc lại](assignments.json) · [Sprint CSV](SPRINT-BACKLOG.csv) · [Các việc đã hoàn thành](COMPLETED-WORK.md).
