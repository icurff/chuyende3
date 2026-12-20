import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bell,
  Check,
  CheckCheck,
  LifeBuoy,
  MessageCircle,
  Send,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { usePortal } from '../data/PortalProvider';
import { Heading, NoData, Notice, SearchInput } from './ui';
import { val, type Profile } from './types';
export function Messages() {
  const { profile, catalog, entries, saveEntry, isCloud, contacts } = usePortal(),
    [selected, setSelected] = useState(''),
    [query, setQuery] = useState(''),
    [drafts, setDrafts] = useState<Record<string, string>>({}),
    [errors, setErrors] = useState<Record<string, string>>({}),
    [sendingTo, setSendingTo] = useState<string | null>(null),
    sendLock = useRef(false),
    end = useRef<HTMLDivElement>(null);
  const localContacts: Profile[] =
    profile?.role === 'doctor'
      ? [
          {
            id: 'local-patient',
            displayName: 'Nguyễn An',
            role: 'patient',
            email: '',
            phone: '',
            metadata: {},
          },
        ]
      : catalog
          .filter((c) => c.kind === 'doctor')
          .map((c) => ({
            id: val(c, 'userId'),
            displayName: val(c, 'name'),
            role: 'doctor',
            email: '',
            phone: '',
            metadata: {},
          }));
  const peers = (isCloud ? contacts : localContacts).filter((c) => c.id !== profile?.id);
  const peer = peers.find((p) => p.id === selected) ?? peers[0],
    list = peers.filter((p) => p.displayName.toLowerCase().includes(query.trim().toLowerCase()));
  const body = peer ? (drafts[peer.id] ?? '') : '',
    error = peer ? (errors[peer.id] ?? '') : '',
    busy = sendingTo === peer?.id;
  const messages = entries
    .filter(
      (e) =>
        e.kind === 'message' &&
        peer &&
        ((e.ownerId === profile?.id && e.peerId === peer.id) ||
          (e.ownerId === peer.id && e.peerId === profile?.id)),
    )
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  useEffect(() => {
    end.current?.scrollIntoView({ block: 'nearest' });
  }, [messages.length, peer?.id]);
  async function send() {
    if (!body.trim() || !peer || sendLock.current) return;
    const recipient = peer.id,
      submitted = body;
    sendLock.current = true;
    setSendingTo(recipient);
    setErrors((all) => ({ ...all, [recipient]: '' }));
    try {
      await saveEntry(
        'message',
        { body: submitted.trim(), senderName: profile?.displayName, peerName: peer.displayName },
        undefined,
        { peerId: recipient },
      );
      setDrafts((all) => (all[recipient] === submitted ? { ...all, [recipient]: '' } : all));
    } catch (err) {
      setErrors((all) => ({
        ...all,
        [recipient]: err instanceof Error ? err.message : 'Không gửi được tin nhắn.',
      }));
    } finally {
      sendLock.current = false;
      setSendingTo(null);
    }
  }
  return (
    <>
      <Heading
        overline="KẾT NỐI VỚI ĐỘI NGŨ CHĂM SÓC"
        title="Tin nhắn"
        description="Trao đổi trong hội thoại riêng giữa người bệnh và nhân viên chuyên môn."
      />
      <div className="messenger card">
        <aside>
          <div className="messenger-heading">
            <h2>Hội thoại</h2>
            <MessageCircle size={19} />
          </div>
          <SearchInput value={query} onChange={setQuery} placeholder="Tìm người liên hệ" />
          {list.map((p) => (
            <button
              className={'conversation ' + (peer?.id === p.id ? 'active' : '')}
              key={p.id}
              onClick={() => {
                setSelected(p.id);
                setErrors((all) => ({ ...all, [p.id]: '' }));
              }}
            >
              <span className="user-avatar">
                {p.displayName.split(' ').at(-1)?.slice(0, 2).toUpperCase()}
              </span>
              <span>
                <strong>{p.displayName}</strong>
                <small>{p.role === 'doctor' ? 'Bác sĩ' : 'Người bệnh'}</small>
              </span>
            </button>
          ))}
          {!list.length && (
            <NoData title="Chưa có người liên hệ">
              Danh sách xuất hiện khi cơ sở cấp tài khoản bác sĩ hoặc phân công lịch khám.
            </NoData>
          )}
        </aside>
        <section className="conversation-main">
          {peer ? (
            <>
              <header>
                <span className="user-avatar">
                  {peer.displayName.split(' ').at(-1)?.slice(0, 2).toUpperCase()}
                </span>
                <div>
                  <h2>{peer.displayName}</h2>
                  <p>
                    <ShieldCheck size={12} />
                    Hội thoại riêng · không phải kênh cấp cứu
                  </p>
                </div>
              </header>
              <div className="message-list">
                {!isCloud && (
                  <p className="chat-local-notice">
                    Tin nhắn đang lưu cục bộ. Chưa có kết nối tới người nhận trên thiết bị khác.
                  </p>
                )}
                {messages.length ? (
                  messages.map((m) => (
                    <div
                      key={m.id}
                      className={'message-bubble ' + (m.ownerId === profile?.id ? 'mine' : '')}
                    >
                      <p>{val(m, 'body')}</p>
                      <small>
                        {new Intl.DateTimeFormat('vi-VN', {
                          hour: '2-digit',
                          minute: '2-digit',
                        }).format(new Date(m.createdAt))}
                        {m.ownerId === profile?.id && <Check size={11} />}
                      </small>
                    </div>
                  ))
                ) : (
                  <NoData title="Bắt đầu cuộc trao đổi">
                    Gửi nội dung liên quan đến lịch khám hoặc hướng dẫn đã được cung cấp.
                  </NoData>
                )}
                <div ref={end} />
              </div>
              <Notice error>{error}</Notice>
              <form
                className="message-compose"
                onSubmit={(e) => {
                  e.preventDefault();
                  void send();
                }}
              >
                <input
                  value={body}
                  onChange={(e) => setDrafts((all) => ({ ...all, [peer.id]: e.target.value }))}
                  maxLength={4000}
                  placeholder="Nhập nội dung tin nhắn…"
                  aria-label="Nội dung tin nhắn"
                  required
                />
                <button
                  className="button"
                  disabled={sendingTo !== null || !body.trim()}
                  aria-busy={busy}
                  aria-label="Gửi tin nhắn"
                >
                  <Send size={18} />
                </button>
              </form>
            </>
          ) : (
            <NoData title="Chọn một hội thoại" />
          )}
        </section>
      </div>
    </>
  );
}
export function Notifications() {
  const { db, entries, saveEntry, profile } = usePortal(),
    [error, setError] = useState(''),
    [message, setMessage] = useState(''),
    [busy, setBusy] = useState(false);
  const savingRead = useRef(false);
  const read = entries.find(
      (e) => e.kind === 'preference' && val(e, 'key') === 'notificationsReadAt',
    ),
    at = val(read, 'at');
  const events = (db?.requests ?? [])
    .flatMap((r) => r.events.map((e) => ({ ...e, request: r })))
    .sort((a, b) => b.at.localeCompare(a.at));
  const unreadCount = events.filter((event) => event.at > at).length;
  async function markRead() {
    if (savingRead.current || unreadCount === 0) return;
    savingRead.current = true;
    setBusy(true);
    setError('');
    setMessage('');
    try {
      await saveEntry(
        'preference',
        {
          key: 'notificationsReadAt',
          at: [new Date().toISOString(), ...events.map((event) => event.at)].sort().at(-1)!,
        },
        read,
      );
      setMessage('Đã đánh dấu các thông báo hiện tại là đã đọc.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể cập nhật trạng thái thông báo.');
    } finally {
      savingRead.current = false;
      setBusy(false);
    }
  }
  return (
    <>
      <Heading
        overline="KHÔNG BỎ LỠ CẬP NHẬT"
        title="Thông báo"
        description="Các thay đổi và phản hồi liên quan đến yêu cầu đặt lịch của bạn."
        action={
          <button
            className="button secondary"
            disabled={busy || unreadCount === 0}
            onClick={() => void markRead()}
          >
            <CheckCheck size={16} />
            {busy ? 'Đang lưu…' : 'Đánh dấu đã đọc'}
          </button>
        }
      />
      <Notice error>{error}</Notice>
      <Notice>{message}</Notice>
      <div className="notification-list">
        {events.map((e) => (
          <Link
            key={e.eventId}
            className={'card notification-row ' + (e.at > at ? 'unread' : '')}
            to={
              profile?.role === 'doctor'
                ? '/chuyen-mon/ho-so?request=' + e.request.id
                : profile?.role === 'patient'
                  ? '/lich-hen/' + e.request.id
                  : '/quan-ly/lich-hen/' + e.request.id
            }
          >
            <span className="quick-icon blue">
              <Bell size={21} />
            </span>
            <div>
              <h3>{e.detail}</h3>
              <p>
                {e.request.patientName} · {e.request.id}
              </p>
              <small>
                {new Intl.DateTimeFormat('vi-VN', {
                  dateStyle: 'short',
                  timeStyle: 'short',
                }).format(new Date(e.at))}
              </small>
            </div>
            <ArrowRight size={17} />
          </Link>
        ))}
      </div>
      {!events.length && (
        <NoData title="Bạn chưa có thông báo">
          Thông báo sẽ hiển thị khi lịch hẹn được cập nhật.
        </NoData>
      )}
    </>
  );
}
const faqs = [
  {
    q: 'Làm thế nào để đặt lịch?',
    a: 'Chọn bác sĩ, chọn ngày và giờ, điền thông tin liên hệ/người khám, sau đó gửi yêu cầu. Theo dõi phản hồi trong mục Lịch hẹn của tôi.',
    to: '/dat-lich',
    label: 'Đặt lịch khám',
  },
  {
    q: 'Gửi yêu cầu có nghĩa là đã được xác nhận chưa?',
    a: 'Chưa. Lễ tân cần kiểm tra khả dụng và xác nhận. Nếu có đề nghị đổi giờ, người đặt phản hồi trước khi lễ tân chốt lịch.',
    to: '/lich-hen',
    label: 'Theo dõi lịch hẹn',
  },
  {
    q: 'Tôi có thể đặt lịch cho người thân không?',
    a: 'Có. Tạo hồ sơ người thân trong Hồ sơ gia đình, sau đó chọn đặt lịch cho thành viên đó. Kiểm tra tên người khám khác tên người liên hệ.',
    to: '/gia-dinh',
    label: 'Hồ sơ gia đình',
  },
  {
    q: 'Tôi xem kết quả khám và đơn thuốc ở đâu?',
    a: 'Vào Hồ sơ sức khỏe để xem phiếu khám đã được bác sĩ lưu, hoặc Kết quả xét nghiệm để mở tài liệu đính kèm.',
    to: '/ho-so-y-te',
    label: 'Xem hồ sơ',
  },
  {
    q: 'Tôi có thể hủy lịch khi nào?',
    a: 'Bạn có thể gửi yêu cầu hủy khi lịch còn hợp lệ và chưa được tiếp đón hoặc bắt đầu khám; cần nêu lý do. Hệ thống không cho phép hủy lịch đã qua ngày hẹn, đã tiếp đón hoặc đã khám. Nếu giao diện vẫn còn nút hủy, thao tác gửi đi cũng sẽ bị từ chối. Nếu cần hỗ trợ, hãy liên hệ cơ sở khám.',
    to: '/lich-hen',
    label: 'Quản lý lịch hẹn',
  },
  {
    q: 'Khi nào tôi nhận được mã QR phiếu hẹn?',
    a: 'Mã QR chỉ xuất hiện sau khi lễ tân xác nhận lịch. Yêu cầu đang chờ, đã từ chối hoặc đã hủy không có phiếu QR hợp lệ. Mã QR chỉ chứa mã yêu cầu, không chứa nội dung sức khỏe.',
    to: '/lich-hen',
    label: 'Xem trạng thái lịch',
  },
  {
    q: 'Tôi mở tệp kết quả khám như thế nào?',
    a: 'Vào mục Kết quả xét nghiệm và chọn tệp được cấp quyền. Hệ thống hỗ trợ PDF, PNG hoặc JPG tối đa 2 MB; liên kết tệp cloud là liên kết bảo mật có thời hạn. Nếu không có tệp hoặc liên kết lỗi, hãy kiểm tra lại hoặc liên hệ cơ sở.',
    to: '/ket-qua',
    label: 'Mở kết quả',
  },
  {
    q: 'Trợ lý có thể chẩn đoán hoặc kê thuốc không?',
    a: 'Không. Trợ lý hiện chỉ tìm trong nội dung hướng dẫn tĩnh, không kết nối AI y tế, không chẩn đoán và không kê đơn. Nội dung trên website không thay thế tư vấn của bác sĩ.',
    to: '/tro-ly',
    label: 'Xem giới hạn trợ lý',
  },
  {
    q: 'Tôi có thể dùng tin nhắn cho tình huống cấp cứu không?',
    a: 'Không. Tin nhắn là kênh trao đổi không khẩn cấp và có thể không được đọc ngay. Nếu có dấu hiệu cấp cứu, hãy gọi dịch vụ cấp cứu tại địa phương hoặc đến cơ sở cấp cứu gần nhất.',
    to: '/tin-nhan',
    label: 'Mở tin nhắn',
  },
  {
    q: 'Website đã hỗ trợ thanh toán trực tuyến chưa?',
    a: 'Hiện chưa cấu hình cổng thanh toán trực tuyến. Bạn có thể chọn thanh toán tại cơ sở; website hiện chỉ lưu lựa chọn thanh toán tại cơ sở với trạng thái chưa thanh toán, chưa có luồng xác nhận thu tiền.',
    to: '/lich-hen',
    label: 'Xem lịch khám',
  },
  {
    q: 'Vì sao máy khác chưa thấy thay đổi của tôi?',
    a: 'Kiểm tra trạng thái kết nối và tài khoản trên từng thiết bị. Khi chưa kết nối, dữ liệu chỉ lưu trên trình duyệt đó. Khi có kết nối, dữ liệu hiển thị theo tài khoản và vai trò; thay đổi của người khác chỉ xuất hiện nếu bạn có quyền xem.',
    to: '/cai-dat',
    label: 'Kiểm tra kết nối',
  },
];
export function Help({ assistant = false }: { assistant?: boolean }) {
  const [query, setQuery] = useState('');
  const list = faqs.filter((f) =>
    (f.q + ' ' + f.a).toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <Heading
        overline={assistant ? 'HƯỚNG DẪN SỬ DỤNG' : 'LUÔN SẴN SÀNG HỖ TRỢ'}
        title={assistant ? 'Góc hỗ trợ chăm sóc' : 'Trung tâm trợ giúp'}
        description={
          assistant
            ? 'Tìm nhanh quy trình, dịch vụ và cách theo dõi hồ sơ.'
            : 'Câu trả lời cho các thắc mắc thường gặp khi sử dụng Healthcare Portal.'
        }
      />
      {assistant && (
        <section className="assistant-info">
          <span className="quick-icon purple">
            <Sparkles size={29} />
          </span>
          <div>
            <h2>Mình có thể giúp bạn tìm đúng nơi</h2>
            <p>
              Công cụ hiện tìm trong hướng dẫn của hệ thống. Chưa kết nối mô hình AI và không đưa ra
              chẩn đoán hoặc đơn thuốc.
            </p>
          </div>
        </section>
      )}
      <SearchInput value={query} onChange={setQuery} placeholder="Tìm nội dung cần trợ giúp" />
      <div className="faq-list">
        {list.map((f) => (
          <details className="card" key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
            <Link className="text-link" to={f.to}>
              {f.label}
              <ArrowRight size={15} />
            </Link>
          </details>
        ))}
      </div>
      {!list.length && (
        <NoData title="Chưa có hướng dẫn phù hợp">
          Thử từ khóa ngắn hơn hoặc liên hệ nhân viên của cơ sở.
        </NoData>
      )}
      <div className="card help-contact">
        <LifeBuoy size={28} />
        <div>
          <h2>Cần hỗ trợ thêm?</h2>
          <p>Trao đổi với nhân viên qua mục tin nhắn. Kênh này không tiếp nhận cấp cứu.</p>
        </div>
        <Link className="button secondary" to="/tin-nhan">
          Mở tin nhắn
        </Link>
      </div>
    </>
  );
}
