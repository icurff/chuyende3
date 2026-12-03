# Design System: An Tâm Healthcare Portal

**Project ID:** `17731225245642953956`  
**Tên trên canvas:** Cổng Đặt Lịch Khám Agile  
**Nguồn thiết kế:** Snapshot 21/11/2026 — Asia/Saigon  
**Phiên bản tài liệu:** 1.2 — cập nhật 01/12/2026<br>
**Trạng thái:** Đã sửa trực tiếp giao diện trên Stitch và kiểm thử bản xuất/prototype local; trạng thái áp dụng chi tiết ở phần 9. Preview hosted còn lỗi 502.


**Cách đọc v1.2:** phần 1–5 giữ hiện trạng thị giác từ snapshot 21/11; phần 6 giữ đặc tả tham chiếu v1.1; phần 7–8 lưu nguồn/lịch sử. Phần 9 đối chiếu các hành vi đã áp dụng và kiểm thử từ snapshot mới ngày 01/12. Không coi toàn bộ thông số đề xuất ở phần 6 đã được đo xác nhận.

## Phạm vi và cách phân biệt thông tin

Áp dụng hướng phân tích của skill `design-md`: nhận diện ngôn ngữ thị giác, màu theo vai trò, typography, hình khối, thành phần và bố cục. Phiên làm việc chưa có Stitch MCP, nên không thực hiện được tuyến lấy metadata qua MCP như skill mô tả. Thay vào đó, đã mở đúng project bằng Opera GX và dùng Export → chọn các màn hình → `.zip` để đọc tài nguyên xuất trực tiếp từ project. Ghi nhận này thuộc lần trích xuất ban đầu. Các lượt sửa trực tiếp trên Stitch ngày 01/12 được cập nhật tại phần 9; Design System hiện có được giữ lại.

Nguồn gồm một tài liệu Design System và sáu màn hình HTML. Các giá trị chính xác dưới đây lấy từ tài liệu/HTML, không lấy mẫu màu hoặc ước lượng pixel từ ảnh canvas. Không khẳng định đây là toàn bộ màn hình của project ngoài tập đã xuất.

Quy ước:

- **ĐÃ CÓ — khai báo:** được ghi trong Design System hoặc cấu hình HTML, chưa đồng nghĩa đã dùng ở mọi màn hình.
- **ĐÃ CÓ — áp dụng:** tìm thấy thành phần/lớp hoặc nội dung tương ứng trong HTML xuất; chưa phải kết quả thử tương tác trên trình duyệt.
- **ĐỀ XUẤT:** bổ sung của agent, chưa duyệt và chưa thay đổi project. Không tự coi là quy tắc hiện có.

## 1. Visual Theme & Atmosphere

### ĐÃ CÓ

Tài liệu xuất mô tả hướng **Corporate / Modern Minimalism**: nền sáng, xanh ngọc đậm cho hành động chính, phân cấp nội dung bằng khoảng cách, tiêu đề và lớp bề mặt thay vì hiệu ứng trang trí.

HTML dùng nền xanh xám rất nhạt `#F7FAF8`, thẻ trắng `#FFFFFF`, chữ đậm `#181C1C`, viền xám xanh và góc bo vừa phải. Không tìm thấy lớp `shadow-*` hoặc khai báo `box-shadow` trong sáu HTML được đọc. Giao diện vì vậy thể hiện chiều sâu chủ yếu bằng bề mặt và viền; tên component `card-elevated` không chứng minh có bóng đổ.

Mục tiêu được khai báo trong nguồn là giúp người đặt khám và nhân viên quét thông tin, nhận biết trạng thái. Đây là ý đồ thiết kế, chưa phải hiệu quả đã được kiểm tra với người dùng.

Header chung có nhận diện phòng khám, nhãn “Dữ liệu mẫu” và điều hướng chuyển vai trò. Footer ghi rõ demo Agile/Scrum. Các tên, lịch và thông tin người khám trong bản xuất là dữ liệu mẫu, không được xem như dữ liệu nghiên cứu thực tế.

## 2. Color Palette & Roles

### 2.1. ĐÃ CÓ — màu nền và tương tác của giao diện sáng

Các token dưới đây được khai báo trong tài liệu gốc và cấu hình của cả sáu HTML. Vai trò được đối chiếu với lớp sử dụng trong màn hình.

| Token | Giá trị | Mô tả và vai trò hiện có |
|---|---|---|
| `light-primary` | `#00544F` | Xanh ngọc đậm; nút chính, liên kết/điểm nhấn, viền lựa chọn |
| `light-on-primary` | `#FFFFFF` | Chữ/icon trên nền primary |
| `light-primary-container` | `#0D6E68` | Xanh ngọc sáng hơn; được dùng cho hover nút chính |
| `light-on-primary-container` | `#9CEDE5` | Xanh ngọc nhạt; cặp chữ khai báo cho primary-container |
| `light-secondary` | `#476461` | Xanh xám; màu hỗ trợ được khai báo |
| `light-secondary-container` | `#C9E9E5` | Nền xanh rất nhạt; avatar/nhóm lựa chọn, có nơi dùng thêm độ trong suốt |
| `light-on-secondary-container` | `#183533` | Chữ xanh đậm trên nền secondary-container |
| `light-tertiary` | `#753A21` | Nâu ấm; màu bổ trợ khai báo, không mặc định là trạng thái lịch hẹn |
| `light-tertiary-container` | `#925136` | Nền bổ trợ nâu; thuộc palette khai báo |
| `light-surface`, `light-background` | `#F7FAF8` | Nền trang sáng, tách nhẹ với các khối trắng |
| `light-surface-container-lowest`, `light-surface-bright` | `#FFFFFF` | Bề mặt header, form, card và khối nội dung |
| `light-surface-container-low` | `#F1F4F3` | Lớp bề mặt thấp được khai báo |
| `light-surface-container` | `#EBEFED` | Nhóm lựa chọn, nền trung tính, ô giờ không khả dụng |
| `light-surface-container-high` | `#E6E9E7` | Lớp bề mặt cao được khai báo |
| `light-surface-container-highest` | `#E0E3E2` | Lớp bề mặt cao nhất được khai báo |
| `light-on-surface`, `light-on-background` | `#181C1C` | Chữ chính |
| `light-on-surface-variant` | `#3E4947` | Mô tả, nhãn phụ, thông tin thứ cấp |
| `light-outline` | `#6E7977` | Viền/chi tiết nhấn phụ |
| `light-outline-variant` | `#BEC9C7` | Viền khối, input, đường phân cách; HTML có dùng biến thể opacity |
| `light-error` / `light-on-error` | `#BA1A1A` / `#FFFFFF` | Cặp màu lỗi đã khai báo; chưa đủ bằng chứng có đầy đủ UI lỗi form |
| `light-error-container` / `light-on-error-container` | `#FFDAD6` / `#93000A` | Cặp nền/chữ lỗi đã khai báo |

### 2.2. ĐÃ CÓ — màu ngữ nghĩa lịch hẹn

| Trạng thái | Màu chính | Nền badge | Chữ badge |
|---|---|---|---|
| Chờ xác nhận | `status-pending: #92400E` | `#FEF3C7` | `#78350F` |
| Đã xác nhận | `status-confirmed: #065F46` | `#D1FAE5` | `#064E3B` |
| Đề nghị thời gian khác | `status-reschedule: #3730A3` | `#E0E7FF` | `#312E81` |

Các badge dùng màu nền/chữ cùng icon và nhãn; viền có biến thể `status-*/20`. Màu trên là giá trị token gốc; khi lớp có `/20`, `/40`, `/50` thì kết quả hiển thị còn phụ thuộc độ trong suốt và nền phía sau. Không coi màu badge là màu thương hiệu mới.

### 2.3. Theme tối và giới hạn xác minh

Nguồn có khai báo theme tối, ví dụ primary `#84D5CD`, on-primary `#003734`, surface/background `#101414`, on-surface `#E0E3E2`, outline `#889391`. Tuy nhiên body của cả sáu HTML đang dùng `bg-light-surface text-light-on-surface`; chưa xác nhận có công tắc hoặc quy tắc đổi toàn bộ giao diện sang tối. Theme tối là **khai báo hiện có, chưa xác nhận áp dụng hoàn chỉnh**.

Tài liệu gốc có tuyên bố tương phản đạt WCAG AA; lần phân tích này chưa đo tất cả cặp màu, trạng thái và nội dung hiển thị. Không lặp lại tuyên bố đó như kết quả kiểm định. Các giá trị bổ sung đầy đủ được giữ nguyên trong tài liệu nguồn ở thư mục `assets`.

## 3. Typography Rules

### 3.1. ĐÃ CÓ — font và phân vai

- **Plus Jakarta Sans:** headline/display; HTML cũng dùng `font-headline` ở tên phòng khám và tên bác sĩ.
- **Be Vietnam Pro:** nội dung, form, nhãn và thao tác; các alias `title`, `body`, `label` được khai báo cùng font này.
- **Source Code Pro:** mã yêu cầu, giờ và các dữ liệu cần căn số; HTML dùng `font-mono` và `tabular-nums` ở nhiều chỗ.
- **Material Symbols Outlined:** bộ icon; có khai báo kích thước 16/18/20/22px trong các phần đã đọc. Đây là font icon, không phải font nội dung.

HTML liên kết Google Fonts cho ba font chữ và font icon. Đây là bằng chứng có yêu cầu tải font, không chứng minh font luôn tải thành công trong mọi môi trường hoặc bản demo offline.

### 3.2. ĐÃ CÓ — thang chữ khai báo

| Token | Cỡ / chiều cao dòng | Độ đậm | Giãn chữ | Vai trò trong thiết kế |
|---|---|---|---|---|
| `display-lg` | 36 / 44px | 700 | −0.5px | Tiêu đề lớn được khai báo |
| `display-lg-mobile` | 28 / 36px | 700 | −0.25px | Biến thể mobile khai báo; không tự khẳng định đã áp dụng breakpoint |
| `headline-lg` | 28 / 36px | 700 | −0.25px | Tiêu đề trang; tìm thấy trong HTML |
| `headline-md` | 22 / 30px | 600 | −0.15px | Tiêu đề bước/nhóm |
| `title-lg` | 18 / 26px | 600 | 0px | Tên bác sĩ/khối, nhận diện header |
| `title-md` | 16 / 24px | 600 | 0px | Thông tin nhấn trong khối |
| `body-lg` | 16 / 24px | 400 | 0px | Mô tả chính |
| `body-md` | 14 / 22px | 400 | 0px | Nội dung thường, mô tả, form |
| `label-lg` | 14 / 20px | 600 | 0px | Nhãn thao tác chính |
| `label-md` | 12 / 16px | 600 | +0.2px | Nhãn trường, filter, badge |
| `label-sm` | 11 / 16px | 500 | +0.2px | Nhãn nhỏ/footer |
| `mono-md` | 13 / 18px | 500 | 0px | Mã và khung giờ |

Các con số trong bảng là token trong source, không phải đo từ ảnh. Font thực tế của một phần tử phải xem thêm lớp `font-*`; không suy ra font chỉ từ tên `title-lg` hoặc `headline-*` của cỡ chữ.

### 3.3. ĐÃ CÓ — nội dung giao diện

- Thuật ngữ “Yêu cầu đặt lịch” và “Gửi yêu cầu đặt lịch” xuất hiện cùng giải thích gửi chưa đồng nghĩa đã xác nhận.
- Ba trạng thái chính: “Chờ xác nhận”, “Đã xác nhận”, “Đề nghị thời gian khác”.
- Mã dùng tiền tố `YC-`, giờ định dạng 24h, ngày hiển thị `DD/MM/YYYY` trong dữ liệu mẫu.
- Màn hình đặt đã tách “Người đặt / Người liên hệ” và “Người được khám”, có lựa chọn đặt cho người thân hoặc chính mình.

## 4. Component Stylings

### 4.1. ĐÃ CÓ — Buttons

Nút chính là khối xanh ngọc đậm `#00544F`, chữ trắng, góc 8px. CTA gửi yêu cầu trong HTML dùng chiều cao tối thiểu 44px, padding ngang 24px/dọc 8px; hover sang `#0D6E68`, có lớp focus-visible cho viền nhấn cách phần tử 2px. Các liên kết điều hướng được tạo hình giống nút, nên không coi mọi CTA là phần tử `<button>`.

Lựa chọn phụ thường là nền trắng/trung tính, viền xanh xám, chữ xanh đậm hoặc chữ phụ. Chuyển vai trò, lọc chuyên khoa và chế độ đặt hộ dùng nhóm lựa chọn; phần đang chọn được phân biệt bằng nền/viền/chữ.

Chưa thấy trạng thái loading chung được xác lập trong tập tài nguyên. Không khẳng định nút có đầy đủ ngữ nghĩa disabled và thao tác bàn phím chỉ vì hình thức giống nút.

### 4.2. ĐÃ CÓ — Inputs & Forms

Input nền trắng, viền `#BEC9C7`, góc 8px, padding ngang 16px/dọc 8px; nhãn đặt phía trên. Trong màn hình chọn lịch, label liên kết với input bằng `for`/`id`. Focus được khai báo bằng viền và ring primary. Trường số điện thoại dùng `type="tel"`, font mono; trường “Lý do khám” được ghi không bắt buộc.

Nhóm thông tin người đặt và người được khám được tách bằng nhãn cùng đường phân cách. Đây là cách phân nhóm đang có, không phải đề xuất mới của tài liệu này.

Token màu lỗi đã có nhưng không tìm thấy `aria-invalid` trong sáu HTML. Điều đó chưa chứng minh không có mọi cách validation; chỉ chưa đủ bằng chứng về một hệ thống lỗi form đầy đủ, liên kết thông báo với trường và trạng thái gửi không hợp lệ.

### 4.3. ĐÃ CÓ — Cards & Containers

- Thẻ bác sĩ: nền trắng, góc 12px, padding 24px, cấu trúc tên/chuyên khoa/phòng/mô tả và footer. Thẻ đang chọn có viền primary 2px và nhãn “Đang chọn”; thẻ thường viền 1px, có lớp đổi màu viền khi hover.
- Avatar: dạng tròn, dùng chữ viết tắt trong dữ liệu mẫu và nền trung tính/xanh nhạt.
- Tóm tắt yêu cầu: góc 16px, nền trắng, viền mảnh, padding 24px; đặt bên phải trên bố cục desktop. Chiều sâu đến từ tương phản bề mặt, không phải bóng đổ nặng.
- Khối thông báo quy trình: nền pending pha trong suốt, viền pending nhạt, icon thông tin và nội dung giải thích.

Tên component dạng `card-interactive-2`/`card-elevated` trong source là định danh, không được suy ra hành vi đã kiểm thử chỉ từ tên đó.

### 4.4. ĐÃ CÓ — Ô chọn ngày và khung giờ

Ngày hiển thị dạng nút/thẻ có thứ và ngày. Ngày đang chọn dùng viền primary 2px, nền secondary-container pha trong suốt; ngày khác dùng nền trắng và viền nhẹ.

Ô giờ chia sáng/chiều. Trong từng buổi, lưới có ba cột và khoảng cách 8px. Góc 8px, font Source Code Pro 13px, padding 8px:

| Trạng thái giờ | Biểu hiện trong HTML |
|---|---|
| Khả dụng | Nền trắng, chữ chính, viền nhẹ, hover viền primary |
| Đang chọn | Nền primary, chữ trắng, viền primary 2px |
| Không khả dụng | `disabled`, nền surface-container, chữ phụ, gạch ngang và con trỏ không cho phép |

Màn hình ghi khung giờ 30 phút. Đây là thông số bối cảnh mô phỏng hiện có, không phải quy tắc thiết kế bắt buộc cho mọi phòng khám. Chưa kiểm tra hành vi khi hai yêu cầu cùng chọn hoặc khung giờ vừa mất khả dụng.

### 4.5. ĐÃ CÓ — Status Badges

Badge dạng viên thuốc, góc 9999px, padding ngang 8px/dọc 4px, khoảng cách icon/chữ 4px. Nhãn dùng cỡ 12px, icon thường 16px, kết hợp nền/chữ/viền theo trạng thái ở mục 2.2. Tìm thấy `role="status"` ở nhiều badge và `aria-hidden="true"` ở icon trang trí.

Không dùng primary xanh ngọc để thay thế tùy ý ba màu trạng thái. Trạng thái được giải thích bằng chữ; không buộc người dùng chỉ suy ra từ màu.

### 4.6. ĐÃ CÓ — Danh sách và bảng nhân viên

Màn hình danh sách có vùng thống kê/lọc phía trên và bảng yêu cầu. Các ô dữ liệu có padding ngang/dọc 16px ở các phần đã đọc; tên người đặt và người khám được phân biệt; mã/giờ dùng cách căn số nhất quán. Badge và thao tác được đặt theo từng dòng.

Tài liệu nguồn mô tả không cần cuộn ngang; lần này chưa thử chiều rộng nhỏ và nội dung dài nên chưa xác nhận tuyên bố đó. Các liên kết trong HTML có đường dẫn prototype logic; chưa khẳng định ZIP xuất ra chạy liền mạch nếu mở trực tiếp.

## 5. Layout Principles

### 5.1. ĐÃ CÓ — khung trang và lưới

- Header và main dùng vùng căn giữa, giới hạn `max-width: 1280px` trong HTML, lề/padding ngang 24px. Header sticky ở đầu trang.
- Màn hình đặt: một cột ở cấu hình nền, chuyển thành lưới 12 cột ở biến thể `lg`; phần chọn/nhập chiếm 8, tóm tắt chiếm 4; khoảng cách 32px. Tóm tắt có `lg:sticky lg:top-24`.
- Danh sách nhân viên: main một cột rộng, phân nhóm lọc/thống kê và bảng. Các màn hình chi tiết/kết quả được giữ trong cùng app shell.
- HTML chứa lớp responsive `sm`, `md`, `lg`; đây là bằng chứng có khai báo đáp ứng, chưa phải kết quả kiểm tra đủ mobile/tablet.
- Wrapper trang có `min-h-[1024px]` cùng dữ liệu chuyển đổi từ `min-h-screen` trong bản xuất. Không biến 1024px thành yêu cầu chiều cao mọi thiết bị.

### 5.2. ĐÃ CÓ — spacing và hình khối

| Token | Giá trị | Vai trò |
|---|---|---|
| `gutter-xs` | 4px | Icon–chữ, khoảng vi mô |
| `gutter-sm` | 8px | Ô giờ, lựa chọn nhỏ, padding badge |
| `gutter-md` | 16px | Nhóm thông tin, cột form, khoảng cách nội dung |
| `gutter-lg` | 24px | Padding card và lề trang |
| `gutter-xl` | 32px | Khoảng giữa khối lớn/cột |
| `section` | 48px | Khoảng section được khai báo; không mặc định mọi section đều dùng |
| `page-margin` | 24px | Token lề trang được khai báo |

Bo góc khai báo: 4, 8, 12, 16, 24 và 9999px. HTML áp dụng 8px cho nút/input/ô giờ, 12px cho thẻ bác sĩ, 16px cho tóm tắt, dạng tròn/viên thuốc cho avatar/badge.

Tài liệu nguồn nói khoảng cách theo bước 8px, có bước nhỏ 4px. HTML vẫn có ngoại lệ như `mt-0.5`, viền 1/2px và kích thước icon riêng; không khẳng định mọi giá trị hình học đều là bội số 8.

### 5.3. ĐÃ CÓ — chuyển động khai báo

Cấu hình có state-change 120ms, surface-enter 200ms, surface-exit 150ms. Nút và lựa chọn có lớp chuyển màu theo state-change. Tài liệu nguồn yêu cầu tôn trọng `prefers-reduced-motion`, nhưng không tìm thấy chuỗi này trong sáu HTML. Chưa kiểm tra CSS được sinh hoặc hiệu ứng lúc chạy; không ghi là đã đáp ứng giảm chuyển động.

## 6. Đặc tả tham chiếu v1.1 — đối chiếu trạng thái áp dụng tại phần 9

Phần 1–5 mô tả thiết kế quan sát được trong snapshot 21/11/2026. Phần 6 hoàn thiện các quyết định còn thiếu thành đặc tả có thể dùng để thiết kế và review; đây không phải kết quả kiểm thử hoặc tuyên bố project đã có các trạng thái đó. Toàn bộ kích thước, hành vi và nội dung mới ở phần này là đề xuất v1.1, cần nhóm rà soát trước khi áp dụng.

### 6.1. Nguyên tắc dùng chung

- Giữ theme sáng và ba font hiện có; không tự bổ sung theme tối vào prototype trước khi đủ trạng thái sáng.
- Một thao tác chính trong mỗi vùng tác vụ; nhãn mô tả việc sẽ xảy ra. Dùng nút cho hành động, liên kết cho điều hướng.
- Màu trạng thái chỉ mô tả trạng thái nghiệp vụ. Lỗi nhập liệu không đồng nghĩa yêu cầu đã bị từ chối; loading không đồng nghĩa đã xác nhận.
- Giữ người đặt/người liên hệ và người được khám thành hai khái niệm riêng. Nội dung không đổi nghĩa giữa giao diện người đặt và nhân viên.
- Các nhánh mới chỉ nằm trong luồng lịch hẹn. Không tự đưa hồ sơ bệnh án, kho thuốc, thanh toán thật hoặc AI vào component library.

### 6.2. Button — ma trận biến thể và trạng thái

| Biến thể | Hình thức đề xuất dựa trên token đang có | Ví dụ nhãn |
|---|---|---|
| Primary | Primary / on-primary, góc 8px, cao tối thiểu 44px, padding ngang 24px; chiều cao tăng theo nội dung | Gửi yêu cầu đặt lịch; Xác nhận lịch |
| Secondary | Nền trắng, chữ primary, viền outline-variant, cùng kích thước Primary | Đề nghị thời gian khác |
| Tertiary | Nền trong suốt, chữ primary; vùng bấm vẫn đủ rõ và không dựa vào màu để mô tả nghĩa | Quay lại danh sách |
| Destructive, chỉ khi có thao tác hủy đã được chọn | Chữ error trên nền trắng hoặc error-container; nhãn nêu rõ hành động, không dùng thay lỗi form | Hủy yêu cầu |
| Icon-only | Vùng tương tác đề xuất tối thiểu 44 × 44px; có tên truy cập và tooltip khi phù hợp | Đóng hộp thoại |

| Trạng thái | Hành vi và phản hồi đề xuất |
|---|---|
| Default | Có nhãn, vai trò và thao tác rõ; kích thước nhất quán với nhóm nút |
| Hover | Primary đổi sang primary-container; các biến thể khác đổi bề mặt/viền nhẹ, không đổi kích thước |
| Focus-visible | Viền primary 2px, offset 2px; không bị cắt hoặc che bởi sticky header |
| Pressed | Dùng phản hồi bề mặt, không thay màu ngữ nghĩa hoặc làm nội dung dịch chuyển |
| Disabled | Nền surface-container, chữ on-surface-variant; không kích hoạt; giải thích điều kiện còn thiếu gần tác vụ nếu cần |
| Loading | Giữ chiều rộng, có chỉ báo kèm nhãn “Đang gửi…”/“Đang xác nhận…”; chặn gửi lặp và công bố trạng thái xử lý |
| Success/Error sau thao tác | Chuyển về trạng thái có thể thao tác; hiển thị kết quả riêng, không giữ loading khi lỗi |

Không dùng disabled thay cho loading, không báo thành công trước khi có kết quả, không đổi trạng thái nghiệp vụ chỉ vì nút đã được bấm trong bản dựng sau này. Trong prototype, các kết quả phải được ghi rõ là mô phỏng.

### 6.3. Form — cấu trúc, validation và nội dung lỗi

Các trường hiện có được giữ làm căn cứ hình thức. Quy tắc bắt buộc dưới đây là **đề xuất cho demo**, chưa xác nhận là chính sách phòng khám thực tế.

| Nhóm | Trường | Quy tắc đề xuất |
|---|---|---|
| Lịch mong muốn | Bác sĩ, ngày, khung giờ | Cần một lựa chọn hợp lệ trước khi gửi; đổi bác sĩ/ngày phải kiểm tra lại giờ đang chọn |
| Người liên hệ | Họ tên, số điện thoại | Không để trống; cho phép tên tiếng Việt; không áp đặt họ tên chỉ gồm ký tự ASCII |
| Người được khám | Họ tên | Cần có khi gửi; đặt cho bản thân có thể điền từ người liên hệ sau lựa chọn rõ ràng của người dùng |
| Người được khám | Tuổi/quan hệ | Không tự coi là bắt buộc; xác định lại mục đích trường gộp trước khi yêu cầu người dùng cung cấp |
| Nội dung thêm | Lý do khám | Không bắt buộc theo source; cho phép bỏ trống |

Không cố định định dạng số điện thoại thành một regex mới trong đặc tả này. Cần thống nhất vùng sử dụng/định dạng được chấp nhận trước khi triển khai kiểm tra; nguyên mẫu có thể dùng các tình huống dữ liệu mẫu đã xác định.

| Trạng thái input | Hình thức và hành vi đề xuất |
|---|---|
| Default | Label cố định phía trên; placeholder chỉ là ví dụ, không thay label |
| Focus | Viền/ring primary; nhập liệu không làm mất label hoặc xóa giá trị |
| Filled | Giữ style cơ bản; không tự tô xanh thành công cho mọi trường chỉ vì có ký tự |
| Required-error | Viền error, icon/nhãn lỗi, thông báo ngay dưới trường; không chỉ đổi màu |
| Disabled | Phân biệt không thể chỉnh và giải thích lý do khi cần; không làm mất dữ liệu quan trọng |
| Read-only | Vẫn đọc/sao chép được; không tạo cảm giác dữ liệu bị vô hiệu hóa |

Thông báo mẫu **đề xuất**, chưa được kiểm tra với người dùng:

- “Vui lòng nhập họ tên người liên hệ.”
- “Vui lòng chọn bác sĩ, ngày và khung giờ mong muốn.”
- “Khung giờ này không còn khả dụng. Thông tin của bạn vẫn được giữ; vui lòng chọn giờ khác.”
- “Chưa gửi được yêu cầu. Vui lòng thử lại.”

Kiểm tra lúc gửi và khi người dùng đã tương tác với trường theo quy tắc nhóm chọn, không báo lỗi hàng loạt ngay khi mở form. Khi lỗi: giữ dữ liệu, đưa focus tới phần lỗi phù hợp và liên kết thông báo với trường bằng ngữ nghĩa truy cập ở bản dựng. Một lỗi ở nguồn dữ liệu không được trình bày thành lỗi người dùng nhập sai.

### 6.4. Card, tabs và lựa chọn ngày/giờ

Giữ card bác sĩ 12px và summary 16px như source. Bổ sung contract lựa chọn:

| Thành phần | Quy tắc đề xuất |
|---|---|
| Card bác sĩ | Chọn đơn; viền 2px và nhãn “Đang chọn”; có tên truy cập gồm tên bác sĩ/chuyên khoa. Nếu dùng radio, hỗ trợ ngữ nghĩa radio; không chỉ thêm role button rồi coi đã đủ |
| Ngày | Chọn đơn; phân biệt thứ/ngày; ngày không có giờ cần nhãn giải thích, không chỉ giảm opacity |
| Khung giờ | Có available/selected/unavailable như source; bổ sung focus và trạng thái đang tải lại lịch |
| Đổi ngày/bác sĩ | Không giữ một lựa chọn giờ không còn phù hợp; thông báo cần chọn lại giờ, giữ thông tin người liên hệ đã nhập |
| Filter | Cho biết lựa chọn đang áp dụng; nếu không có kết quả phải phân biệt “không tìm thấy” với “không tải được” |
| Summary | Cập nhật theo lựa chọn; trước khi gửi dùng “Trạng thái sau khi gửi: Chờ xác nhận”, không làm người dùng tưởng yêu cầu đã được tạo |

Giữ nhãn 30 phút/khung như cấu hình mô phỏng hiện có; không tự khẳng định đây là chuẩn nghiệp vụ. Các nhóm lựa chọn nên giữ kích thước ổn định khi selected để tránh xê dịch.

### 6.5. Badge và mô hình trạng thái trình bày

Ba badge pending/confirmed/reschedule giữ nguyên màu, góc và nhãn ở phần 2.2/4.5. Trạng thái mới chưa có bằng chứng trong snapshot không được tự thêm vào bảng “ĐÃ CÓ”.

| Thời điểm/tình huống | Cách trình bày đề xuất |
|---|---|
| Chưa gửi | Tóm tắt thông tin và giải thích trạng thái sau gửi; chưa hiển thị mã yêu cầu như một bản ghi đã tồn tại |
| Đang gửi | Thông báo tiến trình; chưa hiển thị thành công |
| Gửi được yêu cầu | Mã yêu cầu + “Chờ xác nhận” + lịch mong muốn; giải thích ai sẽ xử lý |
| Nhân viên xác nhận | “Đã xác nhận” + lịch được xác nhận; kết quả ở hai vai trò phải cùng nghĩa |
| Nhân viên đề nghị đổi | “Đề nghị thời gian khác”; tách thời gian cũ và thời gian đề nghị, không tự coi lịch mới đã được người đặt chấp nhận |
| Người đặt đồng ý thời gian khác | Nhóm cần chốt bước xác nhận tiếp theo; đặc tả UI chưa tự chuyển thành đã xác nhận |
| Hủy / không đến | Chưa có badge hoàn chỉnh trong snapshot; chỉ bổ sung nếu chọn nhánh này, đồng thời xác định quy tắc và quyền, không dùng màu error tùy ý |

### 6.6. Responsive và bảng dữ liệu

Các ngưỡng dưới đây là **đề xuất layout để nhóm dựng và kiểm tra**, không phải số đo đã xác nhận từ project live.

| Chiều rộng viewport | Bố cục đề xuất |
|---|---|
| Dưới 640px | Một cột, lề 16px; card bác sĩ một cột; form một cột; summary theo sau form, bỏ sticky; CTA có thể rộng toàn khối |
| 640–1023px | Lề 24px; card/form chuyển hai cột khi nội dung đủ chỗ; summary vẫn theo luồng, không ép lưới 8/4 |
| Từ 1024px | Max-width 1280px, lề 24px; luồng đặt dùng lưới 12 cột 8/4, gap 32px; summary sticky với khoảng chừa header |

Các cỡ 360, 768 và 1280px là **viewport thử đề xuất**, không phải kết quả đã kiểm tra hoặc giới hạn thiết bị hỗ trợ. Phải thử thêm tên dài và phóng to chữ; không ép một chiều cao trang cố định chỉ để giống ảnh.

Đối với bảng nhân viên: giữ mã, người khám/người liên hệ, thời gian, trạng thái và thao tác rõ nghĩa. Tên có thể xuống dòng; không cắt mất thông tin cần quyết định. Trên màn hình hẹp, đề xuất chuyển thành danh sách card có label, hoặc dùng vùng cuộn ngang riêng với chỉ dẫn; chọn một phương án và kiểm tra, không hứa “không cuộn ngang” khi chưa thử. Bộ lọc xuống dòng, không đẩy thao tác ra ngoài viewport.

Không dùng đồng thời hai bản bảng/card cùng được đọc bởi công cụ hỗ trợ. Cần rõ tiêu đề cột, trạng thái sort nếu bổ sung, và thao tác cụ thể theo yêu cầu.

### 6.7. Loading, empty, error và kết quả thao tác

| Ngữ cảnh | Đặc tả đề xuất |
|---|---|
| Đang tải lịch/danh sách | Giữ vùng bố cục, chỉ báo có nhãn; không cho chọn dữ liệu cũ như thể vẫn hợp lệ |
| Không có yêu cầu | “Chưa có yêu cầu đặt lịch”; không hiện như lỗi hệ thống |
| Không khớp bộ lọc | “Không có yêu cầu phù hợp bộ lọc”; có thao tác xóa bộ lọc |
| Không tải được | Nêu phần không tải được, có “Thử lại”; giữ dữ liệu nhập và lựa chọn còn hợp lệ |
| Không còn khung giờ | Gợi ý chọn ngày/bác sĩ khác; không tự chọn giờ thay người dùng |
| Kết quả thành công | Hiển thị mã và trạng thái; không chỉ toast tự biến mất |
| Thao tác nhạy với lịch đã thay đổi | Thông báo dữ liệu đã thay đổi, yêu cầu kiểm tra lại; không tự coi là xung đột đã được xử lý kỹ thuật |

### 6.8. Hộp thoại, thông báo và chuyển động

Hộp thoại đề xuất dùng nền trắng, góc 16px, padding 24px, tiêu đề nêu hành động, nội dung chỉ ra yêu cầu/lịch liên quan và hai lựa chọn có nhãn cụ thể. Với thao tác đề nghị đổi, hiển thị lịch cũ/lịch mới; với hủy, có đường quay lại giữ nguyên dữ liệu. Trên mobile vừa viewport và cuộn nội dung bên trong khi cần, không che nút đóng.

Ở bản dựng có tương tác: đưa focus vào hộp thoại, giới hạn focus trong lúc mở, đóng bằng cách phù hợp và trả focus về nơi mở. Không yêu cầu xác nhận cho mọi thao tác nhỏ. Thông báo lỗi ở gần chỗ phát sinh; banner toàn trang chỉ cho vấn đề toàn trang.

Giữ mốc motion khai báo 120/200/150ms nếu dùng; bổ sung chế độ giảm chuyển động cho animation không thiết yếu. Đây là yêu cầu đề xuất, chưa được chứng minh trong HTML snapshot.

### 6.9. Khả năng tiếp cận và nội dung

- Mỗi control có tên, label và trạng thái rõ; trình tự Tab bám thứ tự đọc; không có bẫy bàn phím ở nhóm chọn hoặc modal.
- Focus phải nhìn thấy. Hình thức 2px/offset 2px là quy ước đề xuất của nhóm, không phải tuyên bố mọi tiêu chí WCAG chỉ yêu cầu đúng thông số đó. Tham khảo [W3C — Focus Visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html).
- Mục tiêu tương phản chữ thường tối thiểu 4.5:1, chữ lớn theo định nghĩa của chuẩn tối thiểu 3:1; đo trên cặp màu thực tế sau opacity, không suy từ ảnh. Đây là mục tiêu kiểm tra, không phải kết quả đã đạt. Tham khảo [W3C — Contrast Minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).
- Không phân biệt trạng thái chỉ bằng màu. Icon trang trí ẩn khỏi tên truy cập; nút chỉ icon cần tên riêng.
- Hỗ trợ đầy đủ dấu tiếng Việt; label không biến thành placeholder khi nhập. Dùng văn phong trung lập và thuật ngữ nhất quán, không hứa “đúng giờ khám” nếu chỉ là giờ tiếp nhận.
- Trên màn hình nhỏ đề xuất body/input 16px khi cần để dễ đọc, giữ cấp bậc tiêu đề và cho phép chiều cao tự tăng. Đây là điều chỉnh đề xuất, không thay lịch sử token body-md 14px trong source.

### 6.10. Áp dụng vào sáu màn hình và tiêu chí review

| Màn hình | Phần cần rà/bổ sung theo đề xuất | Dấu hiệu để kiểm tra |
|---|---|---|
| S01 Chọn lịch | Chọn đơn, form required/error, giữ dữ liệu, summary trước gửi, responsive | Không tưởng yêu cầu đã tồn tại; người đặt/người khám rõ; đổi ngày không giữ giờ sai |
| S02 Kết quả gửi | Pending, mã yêu cầu, thông tin liên hệ và bước tiếp theo | Không báo đã xác nhận ngay khi gửi; kết quả không chỉ là toast |
| S03 Đề nghị đổi | So sánh lịch cũ/mới, hành động đồng ý/không phù hợp và bước xác nhận còn mở | Không tự chốt lịch mới hoặc làm mất dấu lịch cũ |
| S04 Chi tiết nhân viên | Dữ liệu khớp S01/S02, quyền thao tác, loading và thông báo khi thông tin đổi | Không gửi lặp; kết quả mô phỏng có cùng trạng thái với phía người đặt |
| S05 Danh sách | Filter, empty/error/loading, tên dài, layout hẹp | Mã/trạng thái/thao tác không bị mất; phân biệt không có dữ liệu và lỗi tải |
| S06 Kết quả xác nhận | Confirmed, lịch đã chốt và đường quay lại | Nội dung nhất quán S04; không tự suy ra đã gửi thông báo thật |

Checklist bàn giao **chưa chạy**:

- [ ] Có ví dụ và kiểm tra default/hover/focus/disabled/loading cho các thao tác liên quan.
- [ ] Có ví dụ lỗi form, dữ liệu không bị xóa, thông báo dẫn được tới trường.
- [ ] Có trạng thái available/selected/unavailable cho ngày/giờ và ngữ nghĩa chọn phù hợp.
- [ ] Có trường hợp empty, filter không có kết quả và lỗi tải khác nhau.
- [ ] Review các viewport đề xuất và nội dung dài, không tràn mất thông tin quyết định.
- [ ] Chạy hai vai trò với cùng mã yêu cầu; đi hết luồng và nhánh thay đổi đã chọn.
- [ ] Kiểm tra bàn phím, focus và tương phản; lưu bằng chứng thay vì đánh dấu đạt từ đặc tả.
- [ ] Nhóm rà soát các quy tắc mới trước khi upload/apply Design System; chưa thêm tài sản trùng lặp.

### 6.11. Quyền sửa, phiên bản và cách dùng với skills

TV01 phụ trách thống nhất; TV03 rà Design System; TV02 tích hợp project chính theo bản phân công đề xuất. Chưa gán tên thật hoặc đánh dấu nhóm đã duyệt.

`DESIGN.md` v1.1 là bản tham chiếu và review. Trước khi áp dụng tự động, tách phần quy tắc nhóm đã chọn thành tài liệu áp dụng, không đưa ghi chú audit/checklist như token cần sinh. Nếu dùng `stitch::manage-design-system`, phải nhận diện tài sản hiện có trước, không tạo mới chỉ vì có phiên bản file mới. Nếu dùng `stitch::generate-design`, nội dung prompt mới tập trung bố cục/tác vụ khi theme đã có ở cấp project; không lặp palette đối nghịch.

Không cần chạy `stitch-loop` hoặc sinh code React để coi đặc tả này hoàn thiện. Hoàn thiện tài liệu, hoàn thiện màn hình và kiểm thử prototype là ba trạng thái khác nhau; chỉ ghi hoàn tất từng phần khi có bằng chứng tương ứng.


## 7. Nguồn đối chiếu và giới hạn

### 7.1. Tài nguyên đi kèm

Thư mục `assets` giữ nguyên file nguồn xuất từ project. Đây là dữ liệu đầu vào để tái kiểm tra, không phải bản nguồn đã sửa:

| Mã | Nguồn tương đối | Nội dung |
|---|---|---|
| DS0 | [Design System gốc](./archive/2026-11-21/an-tâm-healthcare-portal-design-system.md) | Palette, typography, spacing và ý đồ thiết kế khai báo |
| S01 | [Chọn bác sĩ và thời gian](./archive/2026-11-21/người-đặt-khám-chọn-bác-sĩ-và-thời-gian/code.html) | Card, ngày/giờ, form, tóm tắt, CTA |
| S02 | [Kết quả gửi yêu cầu](./archive/2026-11-21/người-đặt-khám-kết-quả-gửi-yêu-cầu-chờ-xác-nhận/code.html) | Trạng thái chờ và chi tiết yêu cầu mẫu |
| S03 | [Đề nghị thời gian khác](./archive/2026-11-21/người-đặt-khám-đề-nghị-thời-gian-khác/code.html) | Bối cảnh reschedule phía người đặt |
| S04 | [Chi tiết yêu cầu nhân viên](./archive/2026-11-21/nhân-viên-tiếp-nhận-chi-tiết-yêu-cầu-yc-1046/code.html) | Thông tin và xử lý yêu cầu |
| S05 | [Danh sách yêu cầu](./archive/2026-11-21/nhân-viên-tiếp-nhận-danh-sách-yêu-cầu/code.html) | Bộ lọc, bảng, badge, thao tác dòng |
| S06 | [Kết quả xác nhận](./archive/2026-11-21/nhân-viên-tiếp-nhận-kết-quả-xác-nhận-lịch/code.html) | Trạng thái đã xác nhận |

Đối chiếu tự động cho thấy đoạn cấu hình `globalThis.tailwind.config` của sáu HTML giống nhau. Điều này xác nhận tính nhất quán của cấu hình trong tập xuất, không chứng minh mọi component dùng đúng token hoặc mọi tương tác hoạt động.

### 7.2. Hồ sơ xuất và phương pháp

- Project: https://stitch.google.com/projects/17731225245642953956.
- ZIP tải về: `C:/Users/ACER/Downloads/stitch_c_ng_t_l_ch_kh_m_agile.zip`.
- SHA256 ZIP: `E6B55434273D3C8DE6E73E8F5B69BEABEE34A97F5DA173F2D4A355F817D798AD`.
- Skill local: `C:/Users/ACER/.codex/skills/design-md/SKILL.md`.
- Tuyến thu thập thay thế: Opera GX → Export ZIP → đọc tài liệu gốc, cấu hình, lớp và nội dung HTML. Chưa lấy project/screen metadata hoặc screen ID qua MCP.
- Đã thử mở hướng dẫn prompting tại https://stitch.withgoogle.com/docs/learn/prompting/ nhưng công cụ đọc web không trích được nội dung. Không tuyên bố đã áp dụng đầy đủ nội dung hướng dẫn chưa đọc được.
- Chưa chạy audit tương phản, responsive, bàn phím, runtime font hoặc kiểm thử tương tác. Các đề xuất không được xem là lỗi đã chứng minh bằng kiểm thử người dùng.
- Chỉ chọn/xuất tài nguyên trên canvas và ghi tài liệu local; không sửa nội dung, theme, màn hình hay logic của project Stitch.

## 8. Nhật ký v1.1 và kiểm tra tài liệu

Ngày 01/12/2026: giữ palette, typography và snapshot nguồn; mở rộng phần 6 thành đặc tả component, responsive, nội dung, trạng thái và review. Không tạo màn hình mới, sửa HTML nguồn, upload hoặc apply Design System. Chưa xác định được asset ID qua MCP.

### Phép tính tương phản tĩnh trên một số token gốc

Đã tính theo luminance sRGB của các cặp dưới đây để kiểm tra tài liệu. Chỉ xét màu đặc không opacity; không dùng ảnh chụp hoặc kiểm thử trình duyệt. Tỷ số hiển thị làm tròn hai chữ số, kết luận so sánh dùng giá trị chưa làm tròn. Không thay thế audit toàn giao diện.

| Cặp | Chữ | Nền | Tỷ số tính được | So với mục tiêu chữ thường 4.5:1 |
|---|---|---|---|---|
| Chữ CTA / primary | `#FFFFFF` | `#00544F` | 8.82:1 | Đạt cho cặp màu đặc này |
| Chữ chính / nền trang | `#181C1C` | `#F7FAF8` | 16.36:1 | Đạt cho cặp màu đặc này |
| Badge pending | `#78350F` | `#FEF3C7` | 8.15:1 | Đạt cho cặp màu đặc này |
| Badge confirmed | `#064E3B` | `#D1FAE5` | 8.57:1 | Đạt cho cặp màu đặc này |
| Badge reschedule | `#312E81` | `#E0E7FF` | 9.27:1 | Đạt cho cặp màu đặc này |

Chưa đo biến thể opacity, chữ trên ảnh, trạng thái hover/disabled, focus và màu nền thực sau khi render. Các ô checklist ở phần 6 vẫn chưa đánh dấu.

## 9. Trạng thái áp dụng và kiểm thử v1.2 — 01/12/2026

Nguồn mới gồm 13 HTML và Design System, xuất sau các lượt sửa trực tiếp. Xem [nghiệm thu](reviews/COMPLETION-2026-12-01.md) và [ZIP nguồn cuối](evidence/2026-12-01/completed/stitch-source.zip). Không tạo Design System trùng.

| Quy tắc/hạng mục | Đã kiểm chứng trên bản xuất/prototype local |
|---|---|
| Sáu màn desktop và sáu bản mobile | Có đủ; 375px mobile, 1440px desktop không tràn ngang ở lượt đo |
| Form và lựa chọn bác sĩ/ngày/giờ | Validation, lỗi/thử lại giữ dữ liệu; đổi bác sĩ/ngày xóa giờ cũ |
| Dữ liệu giữa các màn | Cùng mã và thông tin người đặt/người khám; mỗi lần gửi tạo yêu cầu mới |
| Trạng thái yêu cầu | Gửi → chờ; đề nghị → phản hồi; chỉ nhân viên xác nhận mới chốt; confirmedTime giữ giờ đúng |
| Từ chối đổi giờ | Xác nhận lại giờ cũ, không lấy giờ đề nghị bị từ chối |
| Không tìm thấy/dữ liệu lưu lỗi | Trạng thái riêng, không hiện hồ sơ khác hoặc thông tin mẫu phía dưới lỗi |
| Hộp thoại và bàn phím | Focus khi mở, Tab/Shift+Tab, inert nền, Escape/đóng và trả focus ở ba vị trí |
| Component & State Sheet | Có bảng minh họa và hộp thoại tương tác |

Phần 6 vẫn giữ lịch sử đề xuất, không tự đổi mọi kích thước, tiêu chí accessibility hay hành vi chưa thử thành “đã đạt”. Có 69 ca kiểm tra hành vi tự động và kiểm tra click thật trên bản đóng gói. Hosted preview Stitch trả 502 trong lần mở trực tiếp; chỉ bản local được nghiệm thu cho demo. Chưa có bằng chứng thử người dùng thật.