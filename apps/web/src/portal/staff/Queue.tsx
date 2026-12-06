import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { QrCode, ScanLine, UserCheck } from 'lucide-react';
import { usePortal } from '../../data/PortalProvider';
import { QueueBadge } from '../../components/ui';
import { formatDate, labels, type Request } from '../../domain/model';
import { Heading, NoData, Notice } from '../ui';
import { num, today, val, type Entry } from '../types';
import { checkInRequest, explainError, isMockBackend, parseTicketCode } from '../staffApi';

/** FE2-06 — Quầy tiếp đón bằng mã/QR và hàng chờ trong ngày. */
export function ReceptionQueue() {
  const { db, entries, catalog, saveEntry } = usePortal(),
    [code, setCode] = useState(''),
    [error, setError] = useState(''),
    [notice, setNotice] = useState(''),
    [busy, setBusy] = useState(''),
    [doctorFilter, setDoctorFilter] = useState('all');
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    input.current?.focus();
  }, []);
  const day = today();
  const doctorName = (id: string) =>
    val(
      catalog.find((c) => c.id === id),
      'name',
      id,
    );
  const checkins = entries.filter((e) => e.kind === 'checkin');
  const queue = checkins
    .filter(
      (e) =>
        val(e, 'date') === day && (doctorFilter === 'all' || val(e, 'doctorId') === doctorFilter),
    )
    .sort((a, b) => num(a, 'queueNumber') - num(b, 'queueNumber'));
  const expected = (db?.requests ?? [])
    .filter(
      (r) =>
        r.status === 'confirmed' &&
        r.date === day &&
        !checkins.some((e) => val(e, 'requestId') === r.id) &&
        (doctorFilter === 'all' || r.doctorId === doctorFilter),
    )
    .sort((a, b) => (a.confirmedTime ?? '').localeCompare(b.confirmedTime ?? ''));
  const doctorsToday = [
    ...new Set(
      (db?.requests ?? [])
        .filter((r) => r.status === 'confirmed' && r.date === day)
        .map((r) => r.doctorId),
    ),
  ];
  async function admit(r: Request) {
    setBusy(r.id);
    try {
      const saved = await checkInRequest(saveEntry, r, entries);
      setNotice(
        `Đã tiếp đón ${r.patientName} (${r.id}). Số thứ tự do hệ thống cấp: ${val(saved, 'queueNumber')}.`,
      );
      setCode('');
    } catch (err) {
      setError(explainError(err));
    } finally {
      setBusy('');
      input.current?.focus();
    }
  }
  async function submit() {
    setError('');
    setNotice('');
    const id = parseTicketCode(code);
    if (!id) return;
    // So khớp chính xác mã — không mở yêu cầu "gần giống".
    const r = db?.requests.find((x) => x.id.toUpperCase() === id);
    if (!r) return setError(`Không tìm thấy mã ${id}. Kiểm tra lại phiếu hẹn.`);
    if (r.status === 'cancelled')
      return setError(`Yêu cầu ${r.id} đã hủy; phiếu không còn hiệu lực.`);
    if (r.status !== 'confirmed')
      return setError(
        `Yêu cầu ${r.id} chưa được xác nhận (${labels[r.status]}). Chưa thể tiếp đón.`,
      );
    if (r.date !== day)
      return setError(
        `Lịch khám của ${r.id} là ngày ${formatDate(r.date)}${r.date < day ? ' (đã qua)' : ''}; chỉ tiếp đón đúng ngày khám.`,
      );
    const old = checkins.find((e) => val(e, 'requestId') === r.id);
    if (old)
      return setNotice(
        `${r.patientName} đã được tiếp đón trước đó — số ${val(old, 'queueNumber')}. Không cấp số mới.`,
      );
    await admit(r);
  }
  async function callIn(e: Entry) {
    setError('');
    setNotice('');
    setBusy(e.id);
    try {
      await saveEntry('checkin', { ...e.data, status: 'examining' }, e);
      setNotice(`Đã gọi số ${val(e, 'queueNumber')} — ${val(e, 'patientName')} vào khám.`);
    } catch (err) {
      setError(explainError(err));
    } finally {
      setBusy('');
    }
  }
  return (
    <>
      <Heading
        overline="QUẦY TIẾP ĐÓN"
        title="Tiếp đón & hàng chờ"
        description={`Hôm nay ${formatDate(day)}. Nhập mã từ phiếu hẹn hoặc dùng máy quét; hệ thống kiểm tra đúng ngày và trạng thái.`}
      />
      <div className="queue-layout">
        <section className="card queue-scanner">
          <span className="scanner-symbol" aria-hidden="true">
            <QrCode size={63} />
          </span>
          <h2>Tiếp đón bằng phiếu hẹn</h2>
          <p>
            Hỗ trợ máy quét QR/mã vạch dạng bàn phím (USB/Bluetooth HID) gửi phím Enter sau mã. Chưa
            hỗ trợ quét bằng camera trên trình duyệt.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void submit();
            }}
          >
            <label>
              Mã yêu cầu / nội dung QR
              <input
                ref={input}
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="YC-XXXXXXXX hoặc ANTAM:YC-…"
                autoComplete="off"
                spellCheck={false}
                required
              />
            </label>
            <Notice error>{error}</Notice>
            <Notice>{notice}</Notice>
            <button className="button full" disabled={!!busy}>
              <ScanLine size={16} />
              {busy ? 'Đang tiếp đón…' : 'Kiểm tra và tiếp đón'}
            </button>
          </form>
          {isMockBackend && (
            <p className="muted small">
              Chế độ cục bộ: số thứ tự được mô phỏng. Khi kết nối Supabase, số do server cấp.
            </p>
          )}
        </section>
        <section>
          <div className="section-title">
            <h2>Hàng chờ hôm nay</h2>
            <span className="soft-tag">{queue.length} lượt tiếp đón</span>
          </div>
          {doctorsToday.length > 1 && (
            <label className="inline-filter">
              Bác sĩ
              <select value={doctorFilter} onChange={(e) => setDoctorFilter(e.target.value)}>
                <option value="all">Tất cả bác sĩ</option>
                {doctorsToday.map((d) => (
                  <option key={d} value={d}>
                    {doctorName(d)}
                  </option>
                ))}
              </select>
            </label>
          )}
          <ol className="queue-list" aria-label="Hàng chờ hôm nay">
            {queue.map((e) => (
              <li className="card queue-row" key={e.id}>
                <span className="queue-number" aria-label={'Số ' + val(e, 'queueNumber')}>
                  {val(e, 'queueNumber').padStart(2, '0')}
                </span>
                <div>
                  <h3>{val(e, 'patientName')}</h3>
                  <p>
                    <Link to={'/quan-ly/lich-hen/' + val(e, 'requestId')}>
                      {val(e, 'requestId')}
                    </Link>{' '}
                    · {doctorName(val(e, 'doctorId'))}
                  </p>
                </div>
                <QueueBadge status={val(e, 'status')} />
                {val(e, 'status') === 'waiting' && (
                  <button
                    className="button secondary"
                    disabled={!!busy}
                    onClick={() => void callIn(e)}
                  >
                    {busy === e.id ? 'Đang gọi…' : 'Gọi vào khám'}
                  </button>
                )}
              </li>
            ))}
          </ol>
          {!queue.length && (
            <div className="card">
              <NoData title="Hàng chờ đang trống">Tiếp đón lịch đã xác nhận để cấp số.</NoData>
            </div>
          )}
          <div className="section-title expected-title">
            <h2>Lịch đã chốt chưa tiếp đón</h2>
            <span className="soft-tag">{expected.length}</span>
          </div>
          {expected.map((r) => (
            <article className="card queue-row" key={r.id}>
              <span className="queue-number muted-number">{r.confirmedTime}</span>
              <div>
                <h3>{r.patientName}</h3>
                <p>
                  {r.id} · {doctorName(r.doctorId)}
                </p>
              </div>
              <button
                className="button secondary"
                disabled={!!busy}
                onClick={() => {
                  setError('');
                  setNotice('');
                  void admit(r);
                }}
              >
                <UserCheck size={15} />
                {busy === r.id ? 'Đang tiếp đón…' : 'Tiếp đón'}
              </button>
            </article>
          ))}
          {!expected.length && (
            <p className="muted small">Không còn lịch đã chốt nào chờ tiếp đón hôm nay.</p>
          )}
        </section>
      </div>
    </>
  );
}
