import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import QRCode from 'qrcode';
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  CreditCard,
  Download,
  QrCode,
  XCircle,
} from 'lucide-react';
import { usePortal } from '../data/PortalProvider';
import { Badge } from '../components/ui';
import { RequestDetail } from '../components/RequestDetail';
import { formatDate } from '../domain/model';
import { EditModal, Heading, NoData, Notice, SearchInput } from './ui';
import { money, num, today, val } from './types';
export function Appointments() {
  const { db, catalog, entries, run } = usePortal(),
    [tab, setTab] = useState('upcoming'),
    [query, setQuery] = useState(''),
    [cancelId, setCancelId] = useState<string | null>(null);
  const completedIds = entries.filter((e) => e.kind === 'record').map((e) => val(e, 'requestId'));
  const checkedInIds = entries.filter((e) => e.kind === 'checkin').map((e) => val(e, 'requestId'));
  const requests = (db?.requests ?? []).filter(
    (r) =>
      (tab === 'cancelled'
        ? r.status === 'cancelled'
        : tab === 'completed'
          ? completedIds.includes(r.id)
          : r.status !== 'cancelled' && !completedIds.includes(r.id)) &&
      [r.id, r.patientName].join(' ').toLowerCase().includes(query.trim().toLowerCase()),
  );
  const cancelRecord = db?.requests.find((r) => r.id === cancelId);
  return (
    <>
      <Heading
        overline="HÀNH TRÌNH THĂM KHÁM"
        title="Lịch hẹn của tôi"
        description="Theo dõi trạng thái, xem phiếu hẹn và phản hồi các đề nghị đổi giờ."
        action={
          <Link className="button" to="/dat-lich">
            <CalendarDays size={17} />
            Đặt lịch mới
          </Link>
        }
      />
      <div className="catalog-toolbar">
        <div className="pill-filters">
          {[
            ['upcoming', 'Đang theo dõi'],
            ['completed', 'Đã có hồ sơ khám'],
            ['cancelled', 'Đã hủy'],
          ].map(([id, label]) => (
            <button key={id} className={tab === id ? 'active' : ''} onClick={() => setTab(id)}>
              {label}
            </button>
          ))}
        </div>
        <SearchInput value={query} onChange={setQuery} placeholder="Tìm mã hoặc người khám" />
      </div>
      <div className="appointment-list">
        {requests.map((r) => {
          const doctor = catalog.find((d) => d.id === r.doctorId);
          return (
            <article className="card appointment-item" key={r.id}>
              <div className="appointment-date">
                <strong>{r.date.slice(-2)}</strong>
                <span>THÁNG {r.date.slice(5, 7)}</span>
                <small>{r.date.slice(0, 4)}</small>
              </div>
              <div className="appointment-content">
                <div className="section-title">
                  <Badge status={r.status} />
                  <code>{r.id}</code>
                </div>
                <h2>{val(doctor, 'name', r.doctorId)}</h2>
                <p>
                  {val(doctor, 'specialty')} · {r.patientName}
                </p>
                <div className="appointment-details">
                  <span>
                    <Clock3 size={14} />
                    {r.confirmedTime ?? r.requestedTime} · {formatDate(r.date)}
                  </span>
                  <span>{r.status === 'confirmed' ? 'Giờ đã xác nhận' : 'Giờ mong muốn'}</span>
                </div>
                <div className="inline-actions">
                  <Link className="button secondary" to={'/lich-hen/' + r.id}>
                    Chi tiết <ArrowRight size={14} />
                  </Link>
                  {r.status === 'confirmed' && (
                    <Link className="button" to={'/phieu-hen/' + r.id}>
                      <QrCode size={15} />
                      Phiếu hẹn QR
                    </Link>
                  )}
                  {r.status !== 'cancelled' &&
                    !completedIds.includes(r.id) &&
                    !checkedInIds.includes(r.id) &&
                    r.date >= today() && (
                      <button className="text-button danger" onClick={() => setCancelId(r.id)}>
                        <XCircle size={14} />
                        Hủy lịch
                      </button>
                    )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
      {!requests.length && (
        <NoData
          title="Chưa có lịch hẹn phù hợp"
          action={
            <Link className="button" to="/dat-lich">
              Tạo yêu cầu mới
            </Link>
          }
        />
      )}
      {cancelRecord && (
        <EditModal
          title="Hủy yêu cầu đặt lịch"
          fields={[{ name: 'reason', label: 'Lý do hủy', type: 'textarea', required: true }]}
          onClose={() => setCancelId(null)}
          onSave={(data) =>
            run({
              type: 'cancel',
              id: cancelRecord.id,
              revision: cancelRecord.revision,
              reason: String(data.reason).trim(),
              operationId: crypto.randomUUID(),
            })
          }
        >
          <p className="muted small">
            Thao tác được lưu vào lịch sử. Phiếu đã tiếp đón hoặc đã khám không thể hủy bằng luồng
            này.
          </p>
        </EditModal>
      )}
    </>
  );
}
export function AppointmentDetail() {
  const { id } = useParams(),
    { db } = usePortal();
  const r = db?.requests.find((r) => r.id === id);
  return (
    <>
      {r && (
        <div className="appointment-detail-links">
          <Link className="text-link" to="/lich-hen">
            ← Lịch hẹn của tôi
          </Link>
          <div>
            {r.status === 'confirmed' && (
              <Link className="button secondary" to={'/phieu-hen/' + id}>
                <QrCode size={16} />
                Phiếu hẹn
              </Link>
            )}
            <Link className="button secondary" to={'/thanh-toan/' + id}>
              <CreditCard size={16} />
              Thông tin chi phí
            </Link>
          </div>
        </div>
      )}
      <RequestDetail />
    </>
  );
}
export function Ticket() {
  const { id } = useParams(),
    { db, catalog, entries } = usePortal(),
    [qr, setQr] = useState(''),
    [error, setError] = useState('');
  const r = db?.requests.find((item) => item.id === id),
    checkin = entries.find((e) => e.kind === 'checkin' && val(e, 'requestId') === id);
  useEffect(() => {
    let active = true;
    setQr('');
    setError('');
    if (r?.status === 'confirmed')
      void QRCode.toDataURL('ANTAM:' + r.id, {
        width: 280,
        margin: 2,
        color: { dark: '#006194', light: '#ffffff' },
      })
        .then((value) => {
          if (active) setQr(value);
        })
        .catch(() => setError('Không tạo được mã QR.'));
    return () => {
      active = false;
    };
  }, [r?.id, r?.status]);
  if (!r) return <NoData title="Không tìm thấy phiếu hẹn" />;
  if (r.status !== 'confirmed')
    return (
      <NoData title="Lịch hẹn chưa được xác nhận">
        Phiếu QR chỉ được tạo sau khi lễ tân xác nhận giờ khám.
      </NoData>
    );
  const doctor = catalog.find((d) => d.id === r.doctorId);
  return (
    <>
      <Heading
        overline="PHIẾU HẸN ĐIỆN TỬ"
        title="Sẵn sàng cho lịch khám của bạn"
        description="Xuất trình mã này tại quầy tiếp đón vào ngày hẹn."
      />
      <section className="ticket-card card">
        <div className="ticket-brand">
          AN TÂM <span>HEALTHCARE</span>
        </div>
        <Badge status={r.status} />
        <h2>{r.patientName}</h2>
        <p>{val(doctor, 'name')}</p>
        {qr && <img className="ticket-qr" src={qr} alt={'Mã QR phiếu hẹn ' + r.id} />}
        <Notice error>{error}</Notice>
        <code>{r.id}</code>
        <div className="ticket-facts">
          <span>
            Ngày khám<strong>{formatDate(r.date)}</strong>
          </span>
          <span>
            Giờ xác nhận<strong>{r.confirmedTime}</strong>
          </span>
        </div>
        {checkin && (
          <div className="queue-ticket-number">
            Số tiếp đón <strong>{val(checkin, 'queueNumber')}</strong>
          </div>
        )}
        <div className="info-panel">
          Mã QR chứa mã yêu cầu, không chứa thông tin sức khỏe. Tiếp đón được kiểm tra theo ngày
          khám.
        </div>
        {qr && (
          <a className="button full" href={qr} download={'phieu-hen-' + r.id + '.png'}>
            <Download size={17} />
            Tải mã QR
          </a>
        )}
        <Link className="text-link" to={'/lich-hen/' + r.id}>
          Xem chi tiết lịch hẹn <ArrowRight size={15} />
        </Link>
      </section>
    </>
  );
}
export function Payment() {
  const { id } = useParams(),
    { db, catalog, entries, saveEntry } = usePortal(),
    [message, setMessage] = useState(''),
    [error, setError] = useState(''),
    [busy, setBusy] = useState(false);
  const r = db?.requests.find((item) => item.id === id);
  if (!r) return <NoData title="Không tìm thấy yêu cầu" />;
  const doctor = catalog.find((d) => d.id === r.doctorId),
    existing = entries.find((e) => e.kind === 'payment' && val(e, 'requestId') === id);
  return (
    <>
      <Heading
        overline="THÔNG TIN CHI PHÍ"
        title="Chi phí & phương thức thanh toán"
        description="Xem phí khám tham khảo và chọn thanh toán trực tiếp tại cơ sở."
      />
      <div className="portal-two-column">
        <section className="card payment-method">
          <h2>Phương thức thanh toán</h2>
          <div className="payment-option selected">
            <CreditCard size={24} />
            <div>
              <strong>Thanh toán tại cơ sở</strong>
              <p>Nhân viên sẽ xác nhận số tiền thực tế khi bạn đến khám.</p>
            </div>
            <span>✓</span>
          </div>
          <div className="payment-option disabled">
            <QrCode size={24} />
            <div>
              <strong>Thanh toán trực tuyến</strong>
              <p>Chưa cấu hình cổng thanh toán; chưa thu tiền qua website.</p>
            </div>
          </div>
          <Notice error>{error}</Notice>
          <Notice>{message}</Notice>
          {r.status === 'cancelled' && (
            <p className="muted small">Yêu cầu đã hủy; không thể lưu phương thức thanh toán.</p>
          )}
          <button
            disabled={busy || r.status === 'cancelled'}
            className="button"
            onClick={async () => {
              setBusy(true);
              setError('');
              try {
                await saveEntry(
                  'payment',
                  { requestId: r.id, method: 'at_clinic', status: 'unpaid' },
                  existing,
                );
                setMessage('Đã lưu phương thức thanh toán tại cơ sở. Chưa có khoản tiền được thu.');
              } catch (err) {
                setError(String(err));
              } finally {
                setBusy(false);
              }
            }}
          >
            {busy ? 'Đang lưu…' : 'Lưu phương thức thanh toán'}
          </button>
        </section>
        <aside className="card checkout-summary">
          <h2>Thông tin lịch khám</h2>
          <h3>{val(doctor, 'name')}</h3>
          <p>{r.patientName}</p>
          <p>
            {formatDate(r.date)} · {r.confirmedTime ?? r.requestedTime}
          </p>
          <hr />
          <div className="section-title">
            <span>Phí khám tham khảo</span>
            <strong>{money(num(doctor, 'fee'))}</strong>
          </div>
          <p className="muted small">
            Phí phát sinh và BHYT cần được cơ sở xác nhận. Website chưa ghi nhận thanh toán thành
            công.
          </p>
        </aside>
      </div>
    </>
  );
}
