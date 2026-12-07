# FE1-10 — Chat và thông báo phía người bệnh

## Phạm vi đối chiếu

- `CommunicationPages.tsx`: Messages, Notifications, Help/assistant.
- `PortalProvider.saveEntry/reload`: message entries, preferences, contacts và Realtime.
- `portal_contacts`, `portal_entry_visible`, message branch trong `portal_save_entry`.
- US-W19/20, BR-W13/17/18.

## Phát hiện và thay đổi

| Mức | Phát hiện | Thay đổi |
|---|---|---|
| P1 | Trong lúc gửi, người dùng vẫn có thể đổi hội thoại hoặc nhập tin khác; khi gửi xong `setBody('')` có thể xóa nội dung vừa nhập | Khóa danh sách hội thoại và ô nhập trong lúc request đang gửi |
| P1 | Local patient contacts bao gồm bác sĩ inactive hoặc thiếu userId | Chỉ liệt kê bác sĩ active có userId |
| P1 | Local adapter không kiểm tra peer/body message như RPC | Bổ sung validation local: recipient hợp lệ theo role, không tự gửi cho mình, body trim 1–4000 ký tự |
| P2 | Đánh dấu đã đọc có thể gửi lặp, không có trạng thái đang lưu hoặc phản hồi thành công | Thêm busy guard, disable khi không còn unread và thông báo kết quả |
| P2 | Hội thoại local có thể trông như đã gửi tới người khác dù chỉ lưu trên trình duyệt | Giữ notice phân biệt local và cloud; không tuyên bố tin nhắn đã tới thiết bị khác |

## Quy tắc và ranh giới

- Patient có thể mở hội thoại với bác sĩ active; doctor thấy patient sau khi có request được phân công hoặc đã có hội thoại.
- Tin nhắn chỉ hiển thị cho owner và peer theo RLS; local E2E kiểm tra vai trò thứ ba không thấy tin.
- Tin đầu tiên không yêu cầu phải có lịch hẹn trước nếu recipient nằm trong contacts được cấp.
- Nội dung tối đa 4.000 ký tự; không tự sinh câu trả lời.
- Notifications được tạo từ request events trong phạm vi dữ liệu được phép; mark-read là preference theo tài khoản.
- Trạng thái in-app không chứng minh email/push đã được gửi.
- Help/assistant chỉ tìm FAQ tĩnh; không kết nối AI y tế, không chẩn đoán hoặc kê đơn.
- Chat không phải kênh cấp cứu.

## Kiểm thử được bổ sung

| Ca | Kịch bản |
|---|---|
| MSG-01 | Patient gửi tin đầu tiên khi chưa tạo lịch; doctor local nhận và trả lời |
| MSG-02 | Vai trò thứ ba không thấy hội thoại riêng của patient/doctor |
| MSG-03 | Body rỗng/whitespace không được gửi; busy khóa input và đổi peer |
| MSG-04 | Notification events hiển thị unread; mark-read lưu preference; reload vẫn giữ |
| MSG-05 | Help assistant luôn nêu rõ chỉ tìm hướng dẫn tĩnh, không phải AI y tế |

## Trạng thái

- [x] Rà soát contacts, send flow, RLS visibility và notification read marker.
- [x] Khóa thao tác gửi/đổi peer trong lúc gửi.
- [x] Lọc contacts local theo bác sĩ active có userId.
- [x] Thêm local message validation.
- [x] Bổ sung mark-read busy/success state.
- [x] Bổ sung E2E notification persistence và role isolation.
- [ ] Chạy build, unit test, Playwright và format check.
- [ ] Xác minh hai tài khoản cloud thực nhận đúng tin và người thứ ba bị RLS từ chối.
- [ ] Xác minh Realtime reconnect, read marker giữa hai thiết bị và contact list khi không có lịch.
- [ ] Xác nhận email/push chưa được tích hợp trong tài liệu demo/UAT.

**Không đánh dấu Done:** hosted chat/RLS/Realtime chưa có bằng chứng kiểm thử.
