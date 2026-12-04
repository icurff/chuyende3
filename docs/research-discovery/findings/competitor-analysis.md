# Healthcare Portal — Đối chiếu nguồn tham khảo

## Mục đích

Hiểu cách các nguồn đang thu thập mô tả đặt khám, phối hợp cơ sở và hồ sơ; dùng làm câu hỏi nghiên cứu/thiết kế cho Healthcare Portal web. Chưa có thử nghiệm cạnh tranh hoặc dữ liệu người dùng chứng minh nhóm vượt trội.

## Nhóm tham khảo

| Nguồn | Vai trò trong project | Giới hạn |
|---|---|---|
| [MediCare Plus](https://github.com/nguyenthaison2408/medicare-plus) | Hướng chức năng: bốn vai trò, lịch/QR/tiếp đón, gia đình, hồ sơ, thuốc, chat; chuyển concept sang web | Kết quả/test/đóng góp của dự án đó thuộc nguồn; không cộng vào kết quả nhóm |
| BookingCare — S01/S02/S03 | Nguồn đã thu về đặt, phản hồi/thay đổi và quản trị | Nội dung công bố, không phải bằng chứng nhu cầu tại cơ sở mục tiêu |
| Medpro — S04/S05/S06 | Nguồn đã thu về phiếu khám/quy trình và quản lý cơ sở | Phạm vi/chính sách phụ thuộc dịch vụ; giữ giới hạn truy cập S06 |
| YouMed — S07/S08/S09 | Nguồn đã thu về đặt hộ, công cụ cơ sở và hồ sơ | Không suy thị phần, giá hiện hành hoặc trải nghiệm từ bài giới thiệu |
| S10–S14 | Bối cảnh phần mềm/quy trình/kênh cơ sở trong desk research ban đầu | Chưa quan sát quy trình của khách hàng Healthcare Portal |

Các nguồn công khai bên dưới giữ mô tả và mốc truy cập của bằng chứng đã thu. Chưa tra cứu lại để khẳng định thông tin hiện hành trong việc thống nhất tài liệu.

## Liên hệ với phạm vi sản phẩm

Nhóm chọn xây hành trình từ đặt lịch đến đọc kết quả, thay vì dừng ở yêu cầu hẹn. Việc có nguồn tham khảo giúp lập màn và quy tắc cần kiểm chứng; vẫn cần nghiên cứu N01–N07 và A01/A04, đồng thời kiểm thử cloud A08.

Chưa xác định lợi thế khó sao chép, mức giá bán hoặc hiệu quả sử dụng. [Vision](product-vision-v2.md) và [Canvas](lean-canvas-v2.md) trình bày giá trị dự kiến, không dùng sự tồn tại của đối thủ để xác nhận nhu cầu.

<a id="phu-luc-nguon"></a>

## Phụ lục — Nguồn và giới hạn bằng chứng

Tra cứu ngày **21/11/2026** bằng cách tìm theo dịch vụ và quy trình đặt/xác nhận/đổi/hủy; ưu tiên hướng dẫn, chính sách và trang sản phẩm chính thức. Có 14 mục nguồn: 13 trang đọc được và S06 chỉ đọc được qua chỉ mục. Các trang cùng nhà cung cấp không phải nghiên cứu độc lập. CB là nội dung công bố; SL là suy luận; H là giả thuyết; CX là chưa xác định; DA là định hướng dự án.

### S01 — BookingCare: hướng dẫn sử dụng

[Hướng dẫn sử dụng BookingCare](https://bookingcare.vn/benh-nhan-thuong-hoi/huong-dan-su-dung-f2). Truy cập 21/11/2026; không thấy ngày cập nhật rõ.

Vị trí: các câu hỏi về đặt lịch, thay đổi/hủy, đổi bác sĩ và thủ tục khi đến.

Nội dung công bố: chọn nơi/bác sĩ → điền thông tin → xác nhận. Có hủy qua ứng dụng và hỗ trợ qua Zalo; đổi bác sĩ được hướng dẫn hủy lịch cũ rồi đặt mới. Đến cơ sở vẫn xác nhận lại thông tin tại quầy.

Giới hạn: không chứng minh mọi lịch được duyệt tự động, không đo công việc nội bộ.

### S02 — BookingCare: FAQ

[Câu hỏi thường gặp](https://bookingcare.vn/page/cau-hoi-thuong-gap-p3). Truy cập 21/11/2026; không thấy ngày cập nhật rõ.

Vị trí: chi phí đặt lịch; nguồn thu; giờ đã hẹn; thay đổi lịch bác sĩ.

Nội dung công bố: FAQ mô tả người bệnh không trả phí đặt lịch, cơ sở trả phí dịch vụ; giờ khám thực tế có thể lệch giờ hẹn và bác sĩ có thể đổi lịch.

Giới hạn: phí nền tảng khác phí khám; mô tả giảm chờ là tuyên bố của nhà cung cấp, không có số đo độc lập đi kèm.

### S03 — BookingCare DX

[Gói chuyển đổi số](https://bookingcare.vn/goi-chuyen-doi-so). Truy cập 21/11/2026; không thấy ngày cập nhật rõ.

Vị trí: “Gói chuyển đổi số dành cho Bệnh viện/Phòng khám”, “Trang Admin quản trị”.

Nội dung công bố: trang công bố gói miễn phí có website đặt khám và quản trị lịch/bác sĩ/nội dung.

Giới hạn: chưa xác minh điều kiện hợp đồng, hỗ trợ, giới hạn gói hoặc luồng ngoại lệ bằng tài khoản thật.

### S04 — Medpro: quy định sử dụng

[Quy định sử dụng](https://medpro.vn/quy-dinh-su-dung). Truy cập 21/11/2026; trang ghi cập nhật **21/08/2026**.

Vị trí: “THAY ĐỔI THÔNG TIN KHÁM”, “QUY TRÌNH HỦY PHIẾU”.

Nội dung công bố: thông tin khám thường không sửa sau đăng ký; có ngoại lệ bác sĩ đổi lịch. Mục hủy phiếu đã thanh toán nêu tự hủy trước 15h ngày trước ngày khám; trong/sau ngày khám liên hệ hỗ trợ, phụ thuộc bệnh viện.

Giới hạn: đoạn ngoại lệ khác nêu mốc 16h30 và giới hạn đổi/hủy khi bác sĩ thay đổi đột xuất. Chưa rõ cách các đoạn giao nhau trong từng cơ sở; không gộp thành quy tắc duy nhất. Không chuyển chính sách này sang Medpro Clinic hoặc phòng khám nhỏ.

### S05 — Medpro: hướng dẫn lấy số thứ tự

[Đặt lịch online lấy số thứ tự](https://medpro.vn/tin-tuc/dat-lich-kham-lay-so-thu-tu-tren-medpro). Truy cập 21/11/2026; xuất bản/cập nhật **23/11/2025**.

Vị trí: đăng ký qua ứng dụng, các lưu ý khi đặt khám.

Nội dung công bố: hướng dẫn chọn cơ sở và thông tin khám, tài khoản/hồ sơ, thanh toán; giữ mã khám để đối chiếu. Bài mô tả muốn đổi lịch thì hủy rồi đặt lại.

Giới hạn: bài hướng dẫn cũ hơn S04; phát biểu tổng quát không loại bỏ ngoại lệ trong chính sách mới. Không xem hướng dẫn như kết quả chạy app hiện tại.

### S06 — Medpro Clinic: nguồn chỉ đọc đầy đủ qua chỉ mục

[Hợp tác phòng mạch / Medpro Clinic](https://medpro.vn/hop-tac-phong-mach). Tra cứu và thử mở 21/11/2026; không thấy ngày cập nhật rõ.

Mức kiểm tra: **CX về kiểm tra trang đích**. Tìm kiếm trả nội dung dài; mở trực tiếp bằng web và HTTP chỉ nhận lớp trang gần như trống. Chưa xác nhận nội dung đang hiển thị cho người dùng.

Vị trí trong nội dung chỉ mục: các gói dịch vụ; quản lý lịch hẹn; bác sĩ và lịch làm việc.

Nội dung công bố có điều kiện: chỉ mục mô tả công cụ quản lý phòng mạch, kết nối đặt khám, gói Free và Pro.

Giới hạn: không chốt giá hiện hành. Nội dung chỉ mục còn lệch giữa thông báo liên thông “Coming Soon” và FAQ mô tả đã hỗ trợ. Không dùng phần đó để kết luận khả năng tích hợp.

### S07 — YouMed: FAQ đặt khám

[FAQ YouMed](https://youmed.vn/faqs/faq/). Truy cập 21/11/2026; không thấy ngày cập nhật rõ.

Vị trí: đặt cho người thân; kiểm tra đăng ký thành công; hủy/hoàn; đặt không thanh toán trước.

Nội dung công bố: có hồ sơ người thân; FAQ mô tả phiếu điện tử và điều kiện hủy theo bệnh viện. Mốc được ghi là **16h30 ngày đặt lịch**, không phải ngày khám. Một mục yêu cầu thanh toán để hoàn tất, mục khác cho phép trả tại quầy tùy cơ sở.

Giới hạn: giữ nguyên mốc bất thường và mâu thuẫn phạm vi, không tự sửa hay áp dụng toàn hệ thống. Không phải xác nhận hành vi đặt hộ trong phân khúc mục tiêu.

### S08 — YouMed HCP

[YouMed HCP](https://youmed.vn/hcp/). Truy cập 21/11/2026; không thấy ngày cập nhật rõ.

Vị trí: phần mềm quản lý phòng khám; ứng dụng quản lý lịch khám.

Nội dung công bố: YouMed công bố công cụ phía bác sĩ/phòng khám để xem lịch và hồ sơ, bên cạnh đặt khám cho bệnh nhân.

Giới hạn: không dùng số cơ sở tự công bố làm thị phần; không xác nhận khả năng dùng, mức giảm việc hoặc tuyên bố bảo mật bằng trang marketing.

### S09 — YouMed Doctor Workspace

[Phần mềm quản lý phòng khám trong Doctor Workspace](https://youmed.vn/tin-tuc/phan-mem-quan-ly-phong-kham/). Truy cập 21/11/2026; đăng **16/05/2023**, cập nhật **18/12/2025**.

Vị trí: chi phí công cụ quản lý phòng khám, hỗ trợ/khiếu nại.

Nội dung công bố: bài ghi **3.000.000 đồng/năm** cho công cụ quản lý phòng khám và có hỗ trợ từ nhà cung cấp.

Giới hạn: đây là giá trong bài đã có ngày cập nhật, **chưa phải báo giá xác nhận ngày nghiên cứu**; không đồng nhất mọi công cụ HCP/Clinic/Workspace thành cùng gói.

### S10 — Nano Smart Clinic

[Tính năng nổi bật Smart Clinic](https://nanosoft.com.vn/tinh-nang-noi-bat-cua-phan-mem.htm). Truy cập 21/11/2026; không thấy ngày cập nhật rõ.

Vị trí: giới thiệu phân khúc, mục tiếp nhận và mục 5 đặt lịch.

Nội dung công bố: nhắm phòng khám vừa/nhỏ, ngoài giờ; mô tả tiếp đón kiêm thu ngân và lịch hẹn liên kết website/app/SMS/Call Centre.

Giới hạn: “nhanh”, “tiết kiệm”, số cơ sở và hiệu quả là tự công bố; chưa đo độc lập. Chưa kiểm tra thao tác đổi/hủy hay báo giá cùng phạm vi.

### S11 — KiotViet: hướng dẫn chuyên ngành phòng khám

[Giải pháp quản lý phòng khám](https://www.kiotviet.vn/huong-dan-su-dung-kiotviet/salon-chuyen-nganh-phong-kham/giai-phap-quan-ly-phong-kham/). Truy cập 21/11/2026; không thấy ngày cập nhật rõ.

Vị trí: II.2; IV.1–2.

Nội dung công bố: nhân viên tạo lịch, chọn/thêm khách, dịch vụ và người phụ trách; phân biệt lưu lịch với bắt đầu khám. Bản di động có thao tác sửa và hủy lịch.

Giới hạn: chưa biết đồng bộ với công cụ khác có buộc nhập lại; tài liệu không chứng minh xử lý xung đột đồng thời hay năng suất ca làm.

### S12 — KiotViet: trang sản phẩm phòng khám

[Quản lý phòng khám](https://www.kiotviet.vn/quan-ly-phong-kham). Truy cập 21/11/2026; không thấy ngày cập nhật rõ.

Vị trí: đặt lịch/phân ca; nhận xét; FAQ.

Nội dung công bố: công bố lịch theo bác sĩ/ca, cảnh báo trùng/quá tải và nhắc hẹn.

Giới hạn chất lượng: trang phòng khám có nhận xét và FAQ về salon/spa; không dùng chúng làm lời bệnh nhân hoặc bằng chứng phòng khám. Chưa kiểm nghiệm các cam kết chống trùng/giảm bỏ hẹn.

### S13 — CarePlus: nguồn trực tiếp từ đơn vị phòng khám

[Ứng dụng CarePlus Vietnam](https://app.careplusvn.com/). Truy cập 21/11/2026; không thấy ngày cập nhật rõ.

Vị trí: đặt hẹn phòng khám, các bước chọn người khám/bác sĩ/thời gian, thông báo thành công, đặt hẹn qua trò chuyện.

Nội dung công bố: có đặt cho bản thân/gia đình, xác nhận hiển thị chi tiết lịch; công bố đổi/hủy trong ứng dụng và kênh chat hỗ trợ.

Giới hạn: chuỗi phòng khám là bối cảnh tham chiếu, không đại diện phòng khám nhỏ độc lập; chưa đọc được điều kiện hủy chi tiết. Các FAQ có dấu hiệu câu hỏi/đáp án lệch nhau nên không dùng phần đó.

### S14 — YouMed: hướng dẫn cụ thể tại Bình An Quận 8

[Hướng dẫn đặt khám Bình An Quận 8](https://youmed.vn/tin-tuc/dat-lich-kham-phong-kham-da-khoa-binh-an-quan-8/). Truy cập 21/11/2026; trang ghi đăng **25/08/2026**, cập nhật **24/08/2026** — thứ tự ngày bất thường được giữ nguyên.

Vị trí: hai cách đặt khám và các kênh liên hệ.

Nội dung công bố: bài trình bày đặt qua YouMed và website phòng khám, cùng kênh điện thoại/Zalo/Messenger.

Giới hạn: sự tồn tại nhiều kênh không chứng minh nhân viên nhập lại hoặc dữ liệu bị phân mảnh. Chưa xác minh quy mô cơ sở thuộc nhóm nhỏ/vừa.

### Nguồn không dùng làm căn cứ chính

Moss Clinic gặp lỗi timeout/chứng chỉ và danh mục Make in Viet Nam trả 502; trang Nano Clinic bản đầy đủ trả 404. Hai trang hướng dẫn Medpro chỉ trả khung tải; hướng dẫn YouMed cập nhật 07/07/2022 không được dùng để khẳng định giao diện hiện hành. Các lỗi truy cập không chứng minh sản phẩm ngừng hoạt động. Nguồn thay thế sử dụng là S04–S05, S07, S10 và S13–S14.

Mẫu nguồn có chủ đích, thiên về nhà cung cấp và có bối cảnh khác nhau; chưa có đo thị phần, hành vi chuyển đổi, lỗi/no-show, hiệu suất tác vụ hoặc kết luận tuân thủ. Những giới hạn riêng về giá, chính sách và chất lượng nguồn được giữ tại từng mục ở trên.
