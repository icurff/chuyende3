# Team Retrospective — Tổng kết cách làm dự án Healthcare Portal

## 1. Mục đích và phạm vi

Bản retrospective tổng hợp những gì repository cho thấy về quá trình xây Healthcare Portal: phân chia công việc, dùng agent/skills, tích hợp thay đổi, kiểm thử và chuẩn bị bàn giao. Mục tiêu là chỉ ra việc nên giữ, việc cần đổi và hành động cụ thể cho vòng tiếp theo.

Đây là **phân tích từ hồ sơ dự án do agent hỗ trợ soạn theo yêu cầu người phụ trách**. Chưa có biên bản phiên retrospective hoặc ý kiến từng thành viên được cung cấp. Vì vậy, các kết luận dưới đây không được hiểu là cảm nhận của cả nhóm, kết quả biểu quyết hoặc cam kết mà thành viên đã nhận.

Nhận định về đóng góp giữ theo tác giả PR/artifact và xác nhận của chính người làm. Không dùng số commit, số task Done hay việc một người đứng tên assignee để tự chia tỷ lệ công sức.

## 2. Căn cứ để nhìn lại

| Nguồn | Dùng để rút bài học | Giới hạn |
|---|---|---|
| [Decision Log](../agile/DECISIONS.md), [bảng phân công](../agile/ASSIGNMENTS.md) | Phạm vi web bốn vai trò, lựa chọn React/Supabase, ba developer và người phụ trách QA/sửa lỗi | Không thay tự xác nhận vai trò PO/SM hoặc năng lực tham gia. |
| [Prototype completion](../design-prototype/reviews/COMPLETION-2026-12-01.md) | Xuất màn hình, sửa luồng liên màn và kiểm bản đóng gói | Prototype/local khác ứng dụng có Auth/backend. |
| [Review tích hợp PR #49–#59](../implementation/reviews/INTEGRATION-PR49-59.md) | Xung đột cấu hình, Storage retry, outputDir và CI | Số liệu giữ theo phiên nguồn. |
| [Tích hợp Draft patient](../implementation/reviews/PATIENT-DRAFT-INTEGRATION.md) | Chọn phần hữu ích, đóng phần trùng, giữ code/test hiện hành | Không gán phần sửa của agent thành tự khai của tác giả PR gốc. |
| [Hosted QA/cleanup](../implementation/evidence/selected-release-qa/README.md) | Đúng môi trường, dữ liệu QA theo ID, guard và thứ tự cleanup | Chưa là UAT hoặc vận hành phòng khám. |
| [Review AC](../implementation/reviews/AC-REMAINING-57-REVIEW.md), [báo cáo test](../implementation/TEST-EXECUTION-REPORT.md) | Coverage, giới hạn từng mệnh đề và lớp kiểm | Không coi tất cả AC đã nghiệm thu. |
| [Skills Kit](../ai-skills/README.md), [mục lục nộp](../SUBMISSION-INDEX.md) | Sửa cách ghi nguồn skill, đồng bộ slide/tài liệu, tổ chức bàn giao | Trạng thái trên nhánh tài liệu khác trạng thái đã merge vào main. |
| [Sổ họp](../agile/MEETING-LOG.csv), [bảng đóng góp](MEMBER-CONTRIBUTIONS.csv) | Kiểm điều gì chưa có nguồn về hoạt động nhóm | Các sổ hiện chưa đủ xác nhận để viết thay ý kiến thành viên. |

## 3. Các mốc công việc đáng chú ý

Các mốc dưới đây theo artifact và PR, không gán ngược thành Sprint hoặc buổi họp chưa có biên bản.

| Mốc | Điều quan sát được | Bài học gắn với mốc |
|---|---|---|
| Chuẩn bị Discovery/Prototype | Có giả định, ưu tiên, kịch bản phỏng vấn; prototype được sửa và kiểm bản xuất | Tài liệu ý tưởng/AI nhập vai cần giữ nhãn; hình đẹp chưa chứng minh luồng hoặc nhu cầu. |
| [PR #19](https://github.com/icurff/chuyende3/pull/19) và [#57](https://github.com/icurff/chuyende3/pull/57), đã merge | Có sửa integrity, tham chiếu hồ sơ, danh mục và mở tệp, kèm regression | Chất lượng cần xét cả nghiệp vụ, quyền và nhánh lỗi. |
| Tích hợp các Draft patient | Có phần main đã làm, phần giữ thêm và phần đóng superseded | Review theo chênh lệch hiện tại hiệu quả hơn merge mọi nhánh chỉ vì có PR. |
| [PR #61](https://github.com/icurff/chuyende3/pull/61), đã merge | Có ví dụ SIM minh họa cách ghi hồ sơ | Ví dụ mô phỏng không tự trở thành hoạt động nhóm/UAT thật. |
| [PR #64](https://github.com/icurff/chuyende3/pull/64), đã merge | Có validator evidence và build identity | Muốn nói đã kiểm cần biết nguồn, URL và bản đã chạy. |
| Hosted QA trên môi trường được chọn | Có tạo dữ liệu tổng hợp, chạy ca và cleanup theo manifest | Vòng đời dữ liệu thử cũng là một phần chất lượng. |
| [PR #70](https://github.com/icurff/chuyende3/pull/70), [#71](https://github.com/icurff/chuyende3/pull/71), đã merge | Bổ sung readability/focus và rà phần AC còn lại | Accessibility và mức bằng chứng phải được mô tả theo phạm vi cụ thể. |
| [PR #72](https://github.com/icurff/chuyende3/pull/72), đã merge; [#73](https://github.com/icurff/chuyende3/pull/73), nhánh hoàn thiện hồ sơ | Có bộ nộp, thiết kế lại slide, sửa Skills Kit và mục lục SDLC | Bàn giao là một đầu ra cần review nội dung và cách đọc, không chỉ xuất file. |

Trạng thái PR có thể thay đổi sau bản báo cáo; liên kết GitHub là nơi đối chiếu trực tiếp. [Snapshot 71/71 Done](PROJECT-FINAL-SNAPSHOT.json) được giữ đúng thời điểm ghi, không được dùng làm lịch sử các cuộc họp Scrum.

## 4. Những cách làm hiệu quả nên giữ

### 4.1. Làm rõ bất biến nghiệp vụ trước khi kết luận giao diện đúng

Việc phân biệt pending, đề nghị đổi giờ, đồng ý và confirmed giúp nhóm có tiêu chí kiểm cụ thể. Tương tự, “đúng người khám” phải giữ qua ID hồ sơ; “được xem kết quả” phải đi cùng quyền tại server.

[Business Rules](../product-requirements/BUSINESS-RULES.md), [stories](../product-requirements/USER-STORIES.md) và các regression cho thấy giá trị của cách làm này. Bài học giữ lại là dùng một quy tắc xuyên suốt UI, RPC và test, thay vì mỗi vai trò tự diễn giải trạng thái.

### 4.2. Review theo tác động toàn luồng FE/BE

Người phụ trách yêu cầu kiểm cả backend khi review thay đổi. Các báo cáo có SQL/RLS, ownership, Storage và Realtime tách khỏi fixture browser. Điều này giúp phát hiện trường hợp giao diện báo hợp lệ trong khi dữ liệu/quyền hoặc trạng thái chưa đủ.

Phạm vi review rộng cần có giới hạn rõ: một subscription thành công chưa chứng minh nhận event mới; API mutation đạt chưa chứng minh mọi màn Auth/reconnect hoạt động. [Hosted QA](../implementation/evidence/selected-release-qa/README.md) đã bổ sung một số bằng chứng trước đó còn thiếu. Nên giữ thói quen ghi rõ điều đã quan sát, không chỉ nói backend “xanh”.

### 4.3. Giữ test và contract hiện hành khi tích hợp nhánh

[Patient Draft Integration](../implementation/reviews/PATIENT-DRAFT-INTEGRATION.md) ghi rõ phần đã có ở main, phần hữu ích cần lấy và nhánh được đóng superseded. Ví dụ không lấy lại fallback bác sĩ sai hoặc provider/validation cũ chỉ để giữ nguyên một Draft.

Đây là bài học về review thay đổi trong bối cảnh mã nguồn đang phát triển: đóng PR trùng có thể là quyết định đúng, miễn là dẫn nguồn phần đã được bao phủ và giữ tác giả lịch sử.

### 4.4. Đặt bằng chứng cạnh kết luận

Việc có summary, case CSV, source SHA, report và công cụ kiểm hồ sơ giúp người khác kiểm lại lập luận. Mục lục SDLC cho phép chọn một story rồi đi tới rule, code và test. Các skill đã có dấu vết cũng được gắn đầu ra thay vì chỉ đưa danh sách cài sẵn.

Cách làm này giảm sự phụ thuộc vào lời kể khi báo cáo. Nó vẫn cần người review đọc nội dung và hiểu giới hạn, không chỉ nhìn checkbox hoặc số test.

## 5. Những vấn đề đã gặp và phân tích nguyên nhân

### RT-01 — Tích hợp có thể làm mất script hoặc cấu hình kiểm

**Quan sát:** [review PR #49–#59](../implementation/reviews/INTEGRATION-PR49-59.md) ghi xung đột package.json và playwright.config.ts; khi giải quyết phải giữ đủ scripts và cấu hình của các PR.

**Ảnh hưởng:** nếu chỉ giải conflict để build được, một suite chuyên biệt hoặc testIgnore có thể bị bỏ, làm phạm vi kiểm thay đổi mà người đọc không biết.

**Phân tích:** cấu hình chung chịu tác động từ nhiều nhánh. Đây là nguyên nhân kỹ thuật/phối hợp phù hợp với hồ sơ, không phải kết luận một thành viên đã thiếu trách nhiệm.

**Cách đổi đề xuất:** khi PR chạm cấu hình chung, người tích hợp đối chiếu danh sách scripts/suites trước–sau; reviewer xem phần coverage được giữ hoặc thay có chủ đích.

### RT-02 — Các suite dùng chung nơi ghi kết quả

**Quan sát:** báo cáo tích hợp ghi chạy song song từng gây trace bị xóa và ENOENT; lượt đó bị dừng, không tính PASS. Sau khi tách outputDir, các suite được chạy lại.

**Ảnh hưởng:** lỗi hạ tầng test làm khó đọc nguyên nhân và có thể tạo nhận định sai rằng ứng dụng lỗi hoặc toàn bộ test đã đạt.

**Cách đổi đề xuất:** mỗi suite có output riêng; kiểm được trace/report sau khi job kết thúc. Ghi riêng thất bại hạ tầng và lỗi sản phẩm, không bỏ dấu vết lượt đã dừng.

### RT-03 — Kiểm UI đơn lẻ chưa đủ bảo vệ danh tính và quyền

**Quan sát:** các ca tham chiếu bác sĩ/thành viên sai, giữ danh tính cũ và mở tệp lỗi được phát hiện/sửa qua các vòng review. Việc chọn tên hiển thị hoặc có màn kết quả chưa tự chứng minh người khám và quyền đúng.

**Ảnh hưởng:** tác vụ có thể tiếp tục trên lựa chọn sai hoặc giao diện giải thích sai nguyên nhân không xem được tệp.

**Cách đổi đề xuất:** bắt đầu review từ quan hệ ID/owner/role và trạng thái, sau đó mới xét bố cục. Luôn có negative case tương ứng với luồng hợp lệ.

### RT-04 — Cleanup dữ liệu thử gặp ràng buộc toàn vẹn

**Quan sát:** [hosted QA](../implementation/evidence/selected-release-qa/README.md) ghi guard chặn xóa medicine khi còn dose và rollback. Thứ tự được sửa thành xóa dose trước medicine, giữ guard; cleanup chỉ nhắm ID của phiên.

**Bài học:** dọn dữ liệu không phải bước phụ có thể làm tùy ý. Nó cần quan hệ phụ thuộc, phạm vi và kiểm đọc lại như lệnh nghiệp vụ. Không tắt guard hoặc xóa rộng để hoàn tất một phiên QA.

### RT-05 — Tiến độ, bản đang chạy và tài liệu có thể lệch nhau

**Quan sát:** có nhiều snapshot/đợt test; slide cũ từng giữ số task và trạng thái PR không còn hiện hành. Repo có mã nguồn và URL alias nhưng không được tự đồng nhất SHA hai nơi.

**Ảnh hưởng:** người báo cáo dễ mở đúng file nhưng giải thích bằng trạng thái cũ, hoặc xem preview xanh là bằng chứng runtime đang đúng bản cần bàn giao.

**Cách đổi đề xuất:** chọn điểm bắt đầu hiện hành, giữ snapshot lịch sử có nhãn và dẫn source SHA. Cập nhật docs/slide trong cùng thay đổi bàn giao; kiểm liên kết và file trong ZIP đã giải nén.

### RT-06 — Bộ Skills Kit ban đầu diễn giải chưa đúng trọng tâm

**Quan sát:** trước đó agent soạn bốn kit theo vai trò PO/BA/Dev/QA. Người phụ trách yêu cầu thay bằng skill thực dùng. [PR #73](https://github.com/icurff/chuyende3/pull/73) gỡ các kit đó, thay bằng nguồn, license, log và output của các skill có dấu vết.

**Bài học:** viết thêm tài liệu chưa chắc đã đúng yêu cầu đầu ra. Cần đối chiếu ý nghĩa của “Skills Kit”, phân biệt skill đã cài, đã đọc, đã áp dụng và đã được người khác review. Không đổ lỗi diễn giải này cho các thành viên khi không có nguồn.

### RT-07 — Bằng chứng người dùng và hoạt động nhóm chưa theo kịp đầu ra kỹ thuật

**Quan sát:** có giả định/kịch bản và nhiều lớp test, nhưng [UAT](../uat/UAT-RESULTS.md), [sổ nghiên cứu](../research-discovery/validation/2026-12-02/evidence-register.csv), [sổ họp](../agile/MEETING-LOG.csv) và [đóng góp](MEMBER-CONTRIBUTIONS.csv) chưa cung cấp đủ nguồn thực tế.

**Ảnh hưởng:** có thể đánh giá triển khai nhưng chưa kết luận outcome, cảm nhận thành viên hoặc Scrum ceremonies đã diễn ra đầy đủ.

**Phân tích có giới hạn:** hồ sơ cho thấy khoảng trống bằng chứng; không đủ để xác định lý do cá nhân, mức tham gia hoặc việc nào đã xảy ra nhưng chưa được ghi.

**Cách đổi đề xuất:** theo dõi việc thu nguồn từ đầu, đồng thời với phát triển; ghi actual ngay khi hoạt động diễn ra thay vì bổ sung hồi tưởng để đủ biểu mẫu.

## 6. Phối hợp, vai trò và trách nhiệm với AI

Hồ sơ phân công mô tả ba developer cùng người phụ trách QA/sửa lỗi trong nhóm học phần chín người. Người phụ trách về sau nhận các task #20–#31 theo [Decision Log](../agile/DECISIONS.md). Những dữ kiện này cho biết cách giao việc đã được ghi, không đủ để xác nhận thời lượng/công sức của từng người.

Cần phân biệt tác giả PR gốc, người tích hợp, người review và agent thực hiện sửa/test. Báo cáo [tích hợp Draft patient](../implementation/reviews/PATIENT-DRAFT-INTEGRATION.md) đã tách tác giả thuan09523 với công việc agent xử lý theo yêu cầu người phụ trách. Không dùng người merge để thay tên tác giả hoặc dùng assignee hiện tại để gán ngược toàn bộ lịch sử.

Agent hỗ trợ tăng lượng artifact và khả năng rà lỗi, đồng thời tạo thêm trách nhiệm kiểm nguồn. Việc sửa lại kit/slide cho thấy con người vẫn cần kiểm yêu cầu và chất lượng đầu ra. [Usage log](../ai-skills/USAGE-LOG.csv) ghi executor và mức bằng chứng; việc gọi skill không chứng minh thành viên đã hiểu output hoặc tự kiểm đúng.

## 7. Start / Stop / Continue — đề xuất từ bản tổng kết

| Nhóm hành động | Nội dung | Căn cứ |
|---|---|---|
| Start | Thu bằng chứng người dùng và xác nhận đóng góp cùng lúc làm việc; chọn nguồn hiện hành cho mỗi lần bàn giao | Khoảng trống sổ nghiên cứu/UAT/meeting; sự lệch snapshot. |
| Stop | Dùng “có file”, “CI xanh” hoặc “Done” thay cho mọi loại nghiệm thu; merge phần trùng chỉ để đóng PR | Các tầng evidence khác nhau, lịch sử tích hợp Draft và phạm vi đóng task. |
| Continue | Định nghĩa bất biến, review FE/BE, giữ regression và ghi rõ môi trường/SHA | Các ca danh tính, Storage retry, SQL/RLS và hosted QA đã có nguồn. |

Đây là khuyến nghị phân tích, chưa phải kết quả biểu quyết của phiên retrospective.

## 8. Kế hoạch cải tiến đề xuất có tiêu chí xem lại

Người nhận cụ thể và thời điểm thực hiện chưa được nhóm xác nhận. Mốc dưới đây là điều kiện tương đối để nhóm cân nhắc, không phải lịch đã cam kết.

| Mã / ưu tiên | Hành động | Vai trò đề xuất | Khi nên áp dụng | Đầu ra / tiêu chí kiểm lại |
|---|---|---|---|---|
| RT-A01 / P0 | Review contract và bất biến trước thay luồng | Developer liên quan + QA | Trước PR tác động trạng thái/quyền tiếp theo | Chỉ rõ ảnh hưởng UI/RPC/RLS; có ca hợp lệ và ca bị từ chối cùng nguồn. |
| RT-A02 / P0 | Kiểm scripts/suites khi tích hợp cấu hình chung | Người tích hợp + reviewer | Trong PR chạm package/Playwright/CI | Danh sách suite trước–sau được đối chiếu; phần bỏ có lý do; report không ghi đè. |
| RT-A03 / P0 | Tiếp cận người có trải nghiệm phù hợp và ghi phản chứng | Người điều phối sản phẩm/nghiên cứu | Trước kết luận hiệu quả sử dụng hoặc mở rộng phạm vi | Có nguồn ẩn danh, tình huống thực và quyết định thay đổi/giữ giả thuyết. |
| RT-A04 / P1 | Duy trì một mục lục bàn giao và kiểm bản nén | Người quản lý repo | Mỗi đợt nộp/release | File/liên kết trong repo và bản giải nén đều kiểm được; snapshot/URL/SHA có phạm vi. |
| RT-A05 / P1 | Review một lượt áp dụng skill theo input/output | Người thực hiện + reviewer chéo | Khi ghi thêm usage log | Đủ nguồn skill, prompt/input, output, correction và loại executor. |
| RT-A06 / P1 | Thu tự xác nhận đóng góp và ý kiến retrospective | Từng thành viên, người điều phối tổng hợp | Khi nhóm review bản tổng kết | Ý kiến có nguồn, phân biệt việc làm và AI hỗ trợ; action có người tự nhận. |

Không tự gán RT-A01..06 thành task đã bắt đầu, đã hoàn thành hoặc đã được thành viên nhận. Các action này không mở lại hay đổi trạng thái GitHub Project trong lượt viết báo cáo.

## 9. Đánh giá cách áp dụng Agile/Scrum trong phạm vi có nguồn

Repository cho thấy nhóm dùng issue/backlog, phân công, PR, review, CI và các vòng sửa–kiểm lại. Đây là những cơ chế phối hợp có đầu ra kiểm được. Việc rà tác động và lấy phần hữu ích từ nhánh cũ thể hiện cần quản lý thay đổi theo tình trạng hiện tại.

Chưa có đủ biên bản để kết luận nhóm đã thực hiện đầy đủ Planning, Daily, Review, Retrospective hoặc đã thống nhất PO/SM, Sprint Goal/capacity ở từng giai đoạn. Không suy các hoạt động đó từ ngày merge hoặc gán Sprint cho commit đã có. Đây là hạn chế đánh giá quy trình, không phải kết luận mọi hoạt động nhóm đều không diễn ra.

## 10. Kết luận và phần cần nhóm xác nhận

Dự án đã đi từ ý tưởng và prototype tới web tích hợp, nhiều vòng sửa và kho artifact có thể truy vết. Các bài học cụ thể nhất là giữ bất biến chung, tích hợp cấu hình không mất kiểm thử, quản lý dữ liệu QA theo vòng đời và kiểm lại diễn giải do AI hỗ trợ.

Bản retrospective hiện hoàn chỉnh ở mức phân tích hồ sơ: có sự việc, nguồn, hệ quả, bài học và hành động đề xuất. Để dùng như kết quả một phiên retrospective của nhóm, vẫn cần bổ sung nguồn ý kiến thành viên, xác nhận điều nhóm chọn giữ/đổi và người tự nhận action. Các thông tin đó chưa được tạo thay trong báo cáo này.

[Member Contributions](MEMBER-CONTRIBUTIONS.csv), [Contribution Confirmation](CONTRIBUTION-CONFIRMATION.md) và [Meeting Log](../agile/MEETING-LOG.csv) là nơi ghi xác nhận khi có nguồn thật.
