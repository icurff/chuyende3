# Product Value Assessment — Healthcare Portal

## 1. Tóm tắt đánh giá

Healthcare Portal đã có sản phẩm web cho người bệnh, lễ tân, bác sĩ và quản trị, với luồng đặt lịch, đề nghị đổi giờ, xác nhận, tiếp đón và xem kết quả theo quyền. Giá trị kỹ thuật nổi bật nằm ở việc mô tả trạng thái lịch rõ ràng, giữ đúng danh tính người khám và kiểm soát bàn giao dữ liệu giữa các vai trò.

Bằng chứng trong repository hỗ trợ kết luận rằng các hành vi cụ thể đã được triển khai và kiểm thử trên những phiên bản được ghi nguồn. Những bằng chứng đó chưa cho biết người dùng thực tế có hiểu trạng thái dễ hơn, giảm số lần liên hệ hoặc tiết kiệm thời gian hay không. Vì vậy, báo cáo đánh giá riêng **khả năng đã xây**, **kết quả kiểm kỹ thuật** và **giá trị sử dụng kỳ vọng**.

Kết luận cho phạm vi học phần: có sản phẩm và chuỗi artifact để trình diễn, giải thích và kiểm tra việc triển khai. Đề xuất giữ hạt nhân lịch hẹn–hồ sơ–phân quyền, hoàn thiện việc kiểm chứng trước khi mở rộng các tích hợp ngoài. Đây là nhận định từ hồ sơ, không phải điểm đánh giá của giảng viên hoặc quyết định nghiệm thu đã ký của nhóm.

## 2. Câu hỏi, phương pháp và căn cứ

Báo cáo trả lời bốn câu hỏi: sản phẩm phục vụ ai; khả năng nào xử lý vấn đề dự kiến; bằng chứng hiện có xác nhận tới đâu; và bước tiếp theo nào giúp quyết định đầu tư phát triển.

Phương pháp là đối chiếu mục tiêu, yêu cầu, mã nguồn được báo cáo review và kết quả kiểm thử đã lưu. Lượt viết báo cáo không thực hiện phỏng vấn/UAT hoặc chạy thêm test app.

| Mã nguồn | Tài liệu/bằng chứng | Sử dụng trong đánh giá |
|---|---|---|
| PV-S01 | [Problem Statement](../research-discovery/findings/problem-statement.md), [Business Goals](../research-discovery/findings/business-goals-outcomes.md) | Vấn đề và outcome dự kiến, chưa xem là nhu cầu đã xác thực. |
| PV-S02 | [PRD](../product-requirements/PRD.md), [Business Rules](../product-requirements/BUSINESS-RULES.md), [User Stories](../product-requirements/USER-STORIES.md) | Phạm vi, trạng thái và hành vi mong đợi. |
| PV-S03 | [Review tích hợp](../implementation/reviews/INTEGRATION-PR49-59.md) | Ví dụ lỗi tham chiếu hồ sơ, trạng thái danh mục và mở tệp đã sửa. |
| PV-S04 | [Hosted QA](../implementation/evidence/selected-release-qa/README.md), [report máy đọc](../implementation/evidence/selected-release-qa/hosted-qa.json) | Quyền, lịch, bàn giao, Storage và Realtime trong phiên QA cụ thể. |
| PV-S05 | [Summary local/readonly](../implementation/evidence/remaining-ac-accessibility/summary.json), [review AC](../implementation/reviews/AC-REMAINING-57-REVIEW.md) | Test kỹ thuật và giới hạn từng AC. |
| PV-S06 | [Test Data](../product-requirements/TEST-DATA.md), [Traceability](../product-requirements/TRACEABILITY.md) | Nối tình huống, story và kiểm thử. |
| PV-S07 | [UAT Results](../uat/UAT-RESULTS.md), [sổ AC](../product-requirements/AC-SIGNOFF.csv) | Phân biệt kiểm kỹ thuật với người dùng nghiệm thu. |
| PV-S08 | [Kiểm kê SDLC](../course/SDLC-AUDIT.md), [AI Skills Kit](../ai-skills/README.md) | Giá trị học phần và khả năng truy nguồn. |

Số ca kiểm thử khác lớp hoặc khác SHA không được cộng thành một tỷ lệ đạt chung. Nguồn QA dùng dữ liệu tổng hợp, không phải số khách hàng, lượt khám thực tế hoặc phản hồi người dùng.

## 3. Giá trị theo đối tượng và bối cảnh

So sánh dưới đây là **mô hình phân tích từ giả thuyết của dự án**. Nhóm chưa quan sát một phòng khám cụ thể để xác nhận “cách làm trước đây”; không coi bảng này là phép đo trước/sau.

| Đối tượng | Tình huống cần xử lý | Cơ chế trong sản phẩm | Giá trị kỳ vọng | Điều chưa biết |
|---|---|---|---|---|
| Người đặt/người bệnh | Biết yêu cầu đã chốt chưa, giờ nào có hiệu lực, bước tiếp theo là gì | Trạng thái, lịch sử đề nghị/phản hồi, giờ đã xác nhận | Có nơi đối chiếu tiến trình lịch hẹn | Người dùng có hiểu đúng khác biệt giữa đồng ý và confirmed không? |
| Người đặt hộ | Chọn đúng người thân, tìm đúng lịch/tài liệu | Liên kết bằng ID, tách người liên hệ với người khám | Hạn chế nhầm hồ sơ khi trùng tên | Mức dễ dùng khi quản lý nhiều người và khả năng tự phục hồi khi chọn nhầm |
| Lễ tân | Xử lý yêu cầu và công suất lịch, chuyển sang tiếp đón | Danh sách/trạng thái, lệnh xác nhận kiểm tại server, check-in theo ngày | Có đầu mối công việc và ràng buộc nhất quán | Có phải nhập lại vào hệ thống khác hoặc tăng thao tác không? |
| Bác sĩ | Nhận đúng lượt được phân công, ghi phiếu và trả kết quả | Liên kết request/queue/record/lab, quyền theo phân công | Duy trì ngữ cảnh khi bàn giao | Quy trình này có phù hợp công việc của bác sĩ thực tế không? |
| Quản trị | Quản lý danh mục/tài khoản và hạn chế thay đổi sai quyền | Role tin cậy, revision, danh mục và các quyền tại database | Kiểm soát thay đổi trên dữ liệu dùng chung | Nhu cầu báo cáo, phân quyền chi tiết và quy trình quản trị thực tế |

Từ các khả năng trên có thể nêu giá trị dự kiến, nhưng chưa thể tuyên bố giảm chờ, giảm nhân sự hay tăng hài lòng. Căn cứ: PV-S01, PV-S02 và PV-S07.

## 4. Những tình huống minh họa đã có bằng chứng

### PV-01 — Đề nghị giờ mới chưa tự trở thành lịch đã chốt

Tình huống: người bệnh gửi giờ mong muốn; lễ tân đề nghị giờ khác; người bệnh đồng ý; lễ tân xác nhận sau khi kiểm điều kiện lịch. Nếu hai lệnh chốt cạnh tranh cùng một slot, kết quả phải giữ tính nhất quán.

Nhóm đã tách các trạng thái và giữ lịch sử thay vì coi gửi yêu cầu hoặc đồng ý giờ mới là confirmed. [Hosted QA](../implementation/evidence/selected-release-qa/README.md) ghi các ca pending/idempotency, đề nghị–đồng ý–chốt, hai lệnh confirm đồng thời chỉ một thành công, hủy và giải phóng slot. Đây là bằng chứng kỹ thuật trên phiên QA, không phải quan sát người bệnh thực.

Giá trị được hỗ trợ: sản phẩm có cơ chế kiểm soát hiệu lực lịch và xử lý tranh chấp slot trong những ca đã chạy. Giá trị còn là giả thuyết: người dùng ít hiểu nhầm hơn hoặc giảm gọi điện xác nhận. Hướng kiểm chứng tiếp: sau một tác vụ, yêu cầu người tham gia giải thích trạng thái, giờ có hiệu lực và bước còn phải chờ, trước khi người điều phối giải thích.

### PV-02 — Danh tính người khám được giữ theo ID

Tình huống: người đặt có nhiều hồ sơ gia đình hoặc truy cập URL tham chiếu hồ sơ không hợp lệ. Việc tự rơi về người khác có thể làm giao diện tiếp tục một lựa chọn sai.

[Review tích hợp](../implementation/reviews/INTEGRATION-PR49-59.md) mô tả sửa lỗi giữ định danh cũ khi đổi thông tin người khám. [Review cuối PR #19](../implementation/reviews/PR19-FINAL-REVIEW.md) và báo cáo QA liên quan ghi guard tham chiếu bác sĩ/thành viên sai. [Tích hợp các Draft patient](../implementation/reviews/PATIENT-DRAFT-INTEGRATION.md) giữ kiểm hai hồ sơ cùng tên và không lấy lại fallback bác sĩ sai từ nhánh cũ.

Giá trị được hỗ trợ: các ca đã kiểm có hành vi chọn/giữ/chặn tham chiếu theo danh tính thay vì chỉ theo tên hoặc giá trị mặc định. Giá trị chưa đo: tỷ lệ người dùng chọn nhầm, tìm được đúng tài liệu hoặc phục hồi mà không cần trợ giúp. Không chuyển các kết quả này thành tuyên bố đã ngăn được mọi sai sót y tế.

### PV-03 — Bàn giao khám và tệp kết quả theo quyền

Tình huống: lịch confirmed đúng ngày được tiếp đón; bác sĩ được phân công nhận lượt, lưu phiếu/tệp; người bệnh đúng owner đọc lại. Vai trò không được phép phải bị chặn.

[Phiên hosted](../implementation/evidence/selected-release-qa/README.md) ghi số hàng chờ do server cấp, chặn check-in trùng, lưu record/hoàn tất queue, quyền đọc và signed URL của tệp private. [Review tích hợp](../implementation/reviews/INTEGRATION-PR49-59.md) ghi regression cho lỗi mở tệp: báo lỗi/thử lại khác trạng thái thực sự không có tệp.

Giá trị được hỗ trợ: chuỗi dữ liệu và kiểm quyền hoạt động trong những ca được ghi nguồn; giao diện có cách phân biệt lỗi truy cập với không có tài liệu. Giá trị chưa đo: giảm nhập lại, rút ngắn bàn giao hoặc phù hợp quy trình của cơ sở. Cần walkthrough cùng bối cảnh để kiểm tra điều đó.

## 5. Đánh giá theo Business Goals

| Goal | Kết quả triển khai | Mức bằng chứng hiện có | Kết luận |
|---|---|---|---|
| BG-01: lịch rõ ràng | Đã có trạng thái và phản hồi đề nghị | Rules, E2E fixture, hosted API theo PV-01 | Khả năng đã xây; outcome hiểu đúng trạng thái chưa đo. |
| BG-02: bàn giao công việc | Liên kết lịch, queue, record và kết quả | Contract và hosted QA theo PV-03 | Có bàn giao dữ liệu theo ca; chưa xác nhận giảm việc tại cơ sở. |
| BG-03: đúng hồ sơ | ID hồ sơ, guard tham chiếu và quyền tệp | Regression, SQL/RLS, hosted theo PV-02/PV-03 | Có cơ chế bảo vệ trong phạm vi kiểm; chưa có kết quả tác vụ người thật. |
| BG-04: tin cậy kỹ thuật | Quyền server, revision, idempotency và ràng buộc lịch | 63 unit, 134 SQL/RLS PGlite, 231 E2E local tại 4caa67b; hosted ở phiên riêng | Bằng chứng theo ca/môi trường, chưa kết luận tải cao hoặc vận hành dài hạn. |

Nguồn số liệu local là PV-S05; hosted thuộc PV-S04. 96 lượt quét axe có 0 vi phạm xác định và 39 lượt color-contrast chưa kết luận; không suy thành accessibility hoàn tất. Việc rà 84 AC và chữ ký nghiệm thu là hai loại bằng chứng khác nhau.

## 6. Giá trị học phần đã tạo ra

Nhóm có chuỗi đầu ra từ giả định, thiết kế, story/rule tới mã, test và bàn giao. [Mục lục nộp](../SUBMISSION-INDEX.md) và [kiểm kê](../course/SDLC-AUDIT.md) giúp giảng viên chọn một mục rồi kiểm nguồn liên quan, thay vì chỉ xem số màn hình.

Các quyết định kỹ thuật có thể giải thích: Supabase để dùng chung dữ liệu và quản lý quyền, pending chưa giữ chỗ, đúng người theo ID, tệp private và retry có kiểm soát. [Skills Kit](../ai-skills/README.md) cho thấy skill nào có dấu vết sử dụng, nguồn và đầu ra, đồng thời tách phần chỉ chuẩn bị/chưa đủ trace.

[Snapshot Project](PROJECT-FINAL-SNAPSHOT.json) ghi 71 mục Done theo quyết định đóng phạm vi. Đó là bằng chứng quản lý công việc tại thời điểm ghi, không phải 71 tính năng hoặc xác nhận đóng góp cho từng người. Giá trị học tập ở khả năng giải thích và truy vết quyết định, chưa có phép đo độc lập năng lực từng thành viên.

## 7. Đánh đổi và rủi ro còn lại

| Lựa chọn | Lợi ích trong dự án | Đánh đổi / điều cần quản lý |
|---|---|---|
| React/Vite và Supabase | Có frontend cùng Auth/database/Storage/Realtime dùng chung | Phải hiểu cấu hình, RLS/RPC và quy trình migration; dashboard hoạt động không đủ chứng minh mọi luồng. |
| Phạm vi bốn vai trò | Thể hiện bàn giao xuyên vai trò | Tăng số trạng thái, quyền và tổ hợp kiểm; dễ mở rộng vượt vấn đề ban đầu. |
| JSON theo từng bản ghi, revision và RPC | Giữ payload nghiệp vụ và kiểm cập nhật theo contract | Các liên kết JSON cần validation theo loại; tài liệu phải phân biệt với FK vật lý. |
| Local fixture và hosted QA riêng | Tái hiện UI thuận tiện và có thể kiểm dịch vụ thật theo phiên | Không gộp local switch-role thành Auth thật hoặc API PASS thành UI end-to-end. |
| Agent/skills | Hỗ trợ tạo và rà artifact/code/test | Cần review đầu ra, giữ nguồn và sửa diễn giải sai như việc tạo bộ kit không đúng trọng tâm. |

Chưa có số liệu giờ công, ngân sách, doanh thu hoặc chi phí vận hành được xác nhận. Báo cáo không tính ROI, tỷ lệ tiết kiệm hoặc điểm giá trị định lượng. Thanh toán trực tuyến, AI y tế, push/email nhắc lịch, camera QR và ký số chưa được coi là tích hợp hoạt động.

## 8. Hướng phát triển được đề xuất từ đánh giá

Đây là khuyến nghị của báo cáo, chưa phải backlog được nhóm biểu quyết hoặc lệnh triển khai mới.

| Hướng | Lý do | Điều kiện quyết định |
|---|---|---|
| Giữ hạt nhân lịch hẹn, danh tính và quyền | Liên hệ trực tiếp ba cơ hội ban đầu và đã có nhiều ca kỹ thuật | Duy trì truy vết story/rule/test khi thay đổi. |
| Làm rõ trạng thái và hướng phục hồi | Người dùng cần biết bước tiếp theo khi pending, xung đột hoặc mở tệp lỗi | Quan sát khả năng giải thích/tự xử lý tác vụ trước khi mở rộng giao diện. |
| Kiểm chứng quy trình ở bối cảnh thực | Chưa biết phần mềm có tăng nhập lại hoặc lệch công việc cơ sở không | Có nguồn phỏng vấn/walkthrough và ghi cả phản chứng. |
| Bổ sung evidence cho nhánh bàn giao cần dùng | Coverage local/hosted và từng mệnh đề AC còn khác nhau | Chọn rõ phạm vi cần nghiệm thu; không ký dựa vào số test tổng. |
| Hoãn kết luận về tích hợp ngoài/ROI | Chưa có cấu hình, dữ liệu đo và quy trình vận hành tương ứng | Chỉ quyết định khi rõ nhu cầu, nguồn lực và cách kiểm. |

## 9. Cách đo tiếp theo — đề xuất, chưa thực hiện

Với BG-01, cho người từng đặt lịch làm tác vụ và giải thích lịch nào có hiệu lực; ghi lời giải thích, trợ giúp và tình huống hiểu sai. Với BG-02, quan sát cùng loại công việc trong quy trình đang dùng và trên portal, ghi các lần đọc/ghi/nhập lại cùng nguyên nhân. Với BG-03, dùng hồ sơ tổng hợp phân biệt được danh tính, theo dõi lựa chọn và cách phục hồi. BG-04 tiếp tục cần ca kỹ thuật có positive/negative control trên đúng môi trường/SHA.

Chưa ấn định cỡ mẫu, ngưỡng đạt hoặc baseline sau khi xem kết quả. Nếu nhóm đặt ngưỡng, phải ghi rõ đề xuất/căn cứ trước phiên và giữ cả kết quả phản bác. Không đưa thông tin bệnh nhân thật vào bộ nộp. [Bảng outcome](OUTCOME-EVIDENCE-SHEET.md) là nơi tổng hợp kết luận, còn kết quả gốc lưu ở sổ nghiên cứu/UAT.

## 10. Kết luận cuối kỳ

Giá trị đã có căn cứ mạnh nhất là khả năng tổ chức và thực thi một chuỗi lịch hẹn–tiếp đón–kết quả theo trạng thái, danh tính và quyền trong các ca đã kiểm. Các artifact cho phép trình diễn và giải thích quá trình xây sản phẩm. Giá trị vận hành đối với người bệnh/phòng khám vẫn cần dữ liệu thực tế.

Do đó, báo cáo đề xuất ưu tiên kiểm chứng hạt nhân và tính dễ hiểu của quy trình trước khi mở rộng thêm dịch vụ. Không kết luận giảm chờ, tăng doanh thu hoặc hài lòng khi chưa có nguồn đo.
