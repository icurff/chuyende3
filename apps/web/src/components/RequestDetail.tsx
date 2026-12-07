import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Ban,
  CalendarDays,
  Check,
  CircleCheck,
  Clock3,
  Info,
  RefreshCw,
  Send,
  UserRound,
} from 'lucide-react';
import { clinicAvailable } from '../portal/availability';
import { usePortal } from '../data/PortalProvider';
import { formatDate, slots, type Command, type Request } from '../domain/model';
import { today, val } from '../portal/types';
import { explainError } from '../portal/staffApi';
import { Badge, ConfirmDialog, Empty, ErrorMessage, QueueBadge } from './ui';

export function RequestDetail({ staff = false }: { staff?: boolean }) {
  const { id } = useParams(),
    location = useLocation(),
    { db, run, catalog, entries, reload } = usePortal();
  const record = db?.requests.find((r) => r.id === id);
  const [error, setError] = useState(''),
    [time, setTime] = useState(''),
    [reason, setReason] = useState(''),
    [cancelReason, setCancelReason] = useState(''),
    [showProposal, setShowProposal] = useState(false),
    [showCancel, setShowCancel] = useState(false),
    [confirming, setConfirming] = useState<{ id: string; revision: number } | null>(null),
    [busy, setBusy] = useState(false),
    [unclear, setUnclear] = useState(false),
    // Phiên bản người dùng đang xem. Nếu dữ liệu realtime đổi revision → buộc xem lại trước khi thao tác.
    [seen, setSeen] = useState<number | undefined>(record?.revision);
  const [notice, setNotice] = useState('');
  useEffect(() => {
    setSeen(record?.revision);
    setError('');
    setNotice('');
    setShowProposal(false);
    setShowCancel(false);
    // Chỉ chạy khi đổi sang yêu cầu khác; revision mới của cùng yêu cầu phải hiện cảnh báo stale.
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (seen === undefined && record) setSeen(record.revision);
  }, [seen, record]);
  const backList = (location.state as { back?: string } | null)?.back?.startsWith('?')
    ? '/quan-ly/lich-hen' + (location.state as { back: string }).back
    : '/quan-ly/lich-hen';
  if (!db) return null;
  if (!record)
    return (
      <Empty title="Không tìm thấy yêu cầu" back={staff ? '/quan-ly/lich-hen' : '/tra-cuu'}>
        Mã yêu cầu <code>{id}</code> không tồn tại hoặc tài khoản không có quyền xem. Kiểm tra lại
        mã; hệ thống không mở yêu cầu gần giống.
      </Empty>
    );
  const stale = staff && seen !== undefined && seen !== record.revision;
  const doctorRow = catalog.find((d) => d.id === record.doctorId);
  const doctor = {
    name: String(doctorRow?.data.name ?? record.doctorId),
    initials: String(doctorRow?.data.initials ?? 'BS'),
    color: String(doctorRow?.data.color ?? 'sage'),
    specialty: String(doctorRow?.data.specialty ?? ''),
  };
  const currentTime =
    record.status === 'reschedule_accepted' ? record.proposal?.time : record.requestedTime;
  const canConfirm = ['pending', 'reschedule_declined', 'reschedule_accepted'].includes(
    record.status,
  );
  const slotFree =
    !!currentTime && clinicAvailable(db, catalog, record.doctorId, record.date, currentTime);
  const recovery = record.status === 'reschedule_accepted' && !slotFree;
  const canPropose = ['pending', 'reschedule_declined'].includes(record.status) || recovery;
  const blocked =
    record.status === 'reschedule_accepted' ? record.proposal?.time : record.requestedTime;
  const checkin = entries.find((e) => e.kind === 'checkin' && val(e, 'requestId') === record.id);
  const hasRecord = entries.some((e) => e.kind === 'record' && val(e, 'requestId') === record.id);
  const cancelLock =
    record.status === 'cancelled'
      ? 'Yêu cầu đã hủy.'
      : record.date < today()
        ? 'Lịch đã qua ngày khám.'
        : checkin || hasRecord
          ? 'Người bệnh đã được tiếp đón hoặc đã có phiếu khám.'
          : '';
  async function act(command: Command, success = 'Đã lưu thay đổi.'): Promise<Request | undefined> {
    if (busy) return;
    setBusy(true);
    setError('');
    setNotice('');
    setUnclear(false);
    try {
      const saved = await run(command);
      // Chỉ báo thành công sau khi server/kho dữ liệu trả kết quả đã lưu.
      setSeen(saved.revision);
      setNotice(success);
      setShowProposal(false);
      setShowCancel(false);
      setTime('');
      setReason('');
      setCancelReason('');
      return saved;
    } catch (e) {
      const message = explainError(e);
      setError(message);
      if (/Mất kết nối/.test(message)) setUnclear(true);
      throw Error(message);
    } finally {
      setBusy(false);
    }
  }
  const quiet = (p: Promise<unknown>) => void p.catch(() => undefined);
  const backTo = staff ? backList : '/tra-cuu';
  return (
    <>
      <Link to={backTo} className="text-link back-link">
        <ArrowLeft size={16} />
        {staff ? 'Danh sách yêu cầu' : 'Tra cứu yêu cầu'}
      </Link>
      <div className="detail-title">
        <div>
          <p className="eyebrow">{staff ? 'BÀN TIẾP NHẬN' : 'THEO DÕI YÊU CẦU'}</p>
          <h1>
            {record.status === 'confirmed'
              ? 'Lịch khám đã được xác nhận'
              : staff
                ? 'Chi tiết yêu cầu đặt lịch'
                : 'Yêu cầu đã được ghi nhận'}
          </h1>
          <p className="muted">
            Mã yêu cầu <code>{record.id}</code> · Phiên bản {record.revision}
          </p>
        </div>
        <Badge status={record.status} />
      </div>
      {stale && (
        <div className="warning-note stale-banner" role="alert">
          <span>
            Yêu cầu vừa được cập nhật ở nơi khác (phiên bản {seen} → {record.revision}). Xem lại
            trạng thái và lịch sử bên dưới trước khi thao tác.
          </span>
          <button className="button secondary" onClick={() => setSeen(record.revision)}>
            Tôi đã xem bản mới
          </button>
        </div>
      )}
      {notice && (
        <p className="success-notice" role="status">
          <Check size={17} />
          {notice}
        </p>
      )}
      <div className="detail-layout">
        <div>
          <section
            className={
              'card status-card ' + (record.status === 'confirmed' ? 'confirmed-card' : '')
            }
          >
            <span className="status-symbol">
              {record.status === 'confirmed' ? <CircleCheck size={30} /> : <Clock3 size={30} />}
            </span>
            <div>
              <h2>
                {record.status === 'confirmed'
                  ? staff
                    ? 'Lịch đã chốt, chờ tiếp đón đúng ngày'
                    : 'Hẹn gặp bạn tại lịch khám đã chốt'
                  : record.status === 'reschedule'
                    ? 'Có đề nghị thời gian khám mới'
                    : record.status === 'reschedule_accepted'
                      ? 'Đã đồng ý giờ mới, đang chờ xác nhận'
                      : record.status === 'reschedule_declined'
                        ? 'Lễ tân sẽ tiếp tục xử lý yêu cầu'
                        : record.status === 'cancelled'
                          ? 'Yêu cầu đã hủy'
                          : 'Đang chờ lễ tân kiểm tra lịch'}
              </h2>
              <p className="muted">
                {record.status === 'confirmed'
                  ? staff
                    ? 'Người bệnh xuất trình phiếu hẹn/QR tại quầy tiếp đón trong ngày khám.'
                    : 'Giờ xác nhận được hiển thị bên dưới. Bạn có thể xem phiếu hẹn trong mục Lịch hẹn.'
                  : record.status === 'reschedule'
                    ? 'Hãy xem giờ được đề nghị và phản hồi. Đồng ý giờ mới vẫn cần lễ tân xác nhận.'
                    : 'Yêu cầu chưa giữ chỗ và chưa phải lịch khám đã xác nhận.'}
              </p>
            </div>
          </section>
          <section className="card appointment-card">
            <div className="card-title">
              <h2>
                <CalendarDays size={19} />
                Thông tin lịch khám
              </h2>
              <span className="small muted">Thông tin yêu cầu</span>
            </div>
            <div className="detail-doctor">
              <span className={'doctor-avatar ' + doctor.color}>{doctor.initials}</span>
              <div>
                <span className="specialty">{doctor.specialty}</span>
                <h3>{doctor.name}</h3>
                <p className="muted small">An Tâm Healthcare</p>
              </div>
            </div>
            <div className="time-panels">
              <div>
                <span>Ngày khám</span>
                <strong>{formatDate(record.date)}</strong>
              </div>
              <div>
                <span>Giờ mong muốn ban đầu</span>
                <strong>{record.requestedTime}</strong>
              </div>
              {staff && record.proposal && record.status !== 'confirmed' && (
                <div>
                  <span>Giờ đề nghị hiện hành</span>
                  <strong>{record.proposal.time}</strong>
                </div>
              )}
              {record.status === 'confirmed' && (
                <div className="confirmed-time">
                  <span>Giờ đã xác nhận</span>
                  <strong>
                    {record.confirmedTime}
                    <Check size={18} />
                  </strong>
                </div>
              )}
            </div>
            {staff && checkin && (
              <p className="muted small checkin-line">
                Tiếp đón: số <strong>{val(checkin, 'queueNumber')}</strong>{' '}
                <QueueBadge status={val(checkin, 'status')} />
              </p>
            )}
          </section>
          {record.proposal && (
            <section className="card proposal-card">
              <div className="card-title">
                <h2>
                  <RefreshCw size={19} />
                  Đề nghị giờ khám mới nhất
                </h2>
              </div>
              <div className="proposal-time">
                <span className="old-time">{record.requestedTime}</span>
                <span>→</span>
                <strong>{record.proposal.time}</strong>
                <span className="muted">{formatDate(record.date)}</span>
              </div>
              <p>
                <strong>Lý do:</strong> {record.proposal.reason}
              </p>
              {record.status === 'reschedule' && !staff ? (
                <>
                  <div className="subtle-note">
                    <Info size={15} />
                    Đồng ý chỉ ghi nhận phản hồi, chưa xác nhận lịch khám.
                  </div>
                  <div className="inline-actions">
                    <button
                      className="button"
                      disabled={busy}
                      onClick={() =>
                        quiet(
                          act({
                            type: 'respond',
                            id: record.id,
                            revision: record.revision,
                            proposalId: record.proposal!.id,
                            accept: true,
                            operationId: crypto.randomUUID(),
                          }),
                        )
                      }
                    >
                      <Check size={16} />
                      Đồng ý giờ mới
                    </button>
                    <button
                      className="button secondary"
                      disabled={busy}
                      onClick={() =>
                        quiet(
                          act({
                            type: 'respond',
                            id: record.id,
                            revision: record.revision,
                            proposalId: record.proposal!.id,
                            accept: false,
                            operationId: crypto.randomUUID(),
                          }),
                        )
                      }
                    >
                      Giữ yêu cầu giờ ban đầu
                    </button>
                  </div>
                </>
              ) : (
                <p className="muted small">
                  {record.status === 'reschedule'
                    ? 'Đang chờ người đặt phản hồi. Chưa thể ghi đè đề nghị.'
                    : record.status === 'reschedule_declined'
                      ? 'Người đặt đã từ chối. Giờ mong muốn ban đầu vẫn được giữ.'
                      : record.status === 'reschedule_accepted'
                        ? 'Người đặt đã đồng ý. Lễ tân cần kiểm tra lại chỗ trước khi xác nhận.'
                        : 'Lịch sử vòng đề nghị được giữ nguyên bên dưới.'}
                </p>
              )}
            </section>
          )}
          {staff && (
            <section className="card processing-card" aria-busy={busy}>
              <div className="card-title">
                <h2>
                  <Send size={19} />
                  Xử lý yêu cầu
                </h2>
              </div>
              {canConfirm ? (
                <>
                  <p className="muted">
                    Giờ cần xác nhận: <strong>{currentTime}</strong>
                    {record.status === 'reschedule_accepted' && ' (giờ người đặt đã đồng ý)'} ·{' '}
                    {slotFree
                      ? 'Hiện còn chỗ trong lịch.'
                      : 'Đã hết chỗ hoặc bác sĩ ngừng nhận; cần chọn giờ thay thế.'}
                  </p>
                  {recovery && (
                    <p className="warning-note">
                      Giờ đã đồng ý không còn trống. Cần gửi vòng đề nghị mới và xin lại phản hồi.
                    </p>
                  )}
                  <div className="inline-actions">
                    <button
                      className="button"
                      disabled={!slotFree || busy || stale}
                      onClick={() => setConfirming({ id: record.id, revision: record.revision })}
                    >
                      <Check size={16} />
                      Xác nhận lịch khám
                    </button>
                    {canPropose && (
                      <button
                        className="button secondary"
                        disabled={busy || stale}
                        aria-expanded={showProposal}
                        onClick={() => setShowProposal(!showProposal)}
                      >
                        <RefreshCw size={16} />
                        {recovery ? 'Đề nghị lại giờ khác' : 'Đề nghị giờ khác'}
                      </button>
                    )}
                  </div>
                </>
              ) : (
                <p className="muted">
                  {record.status === 'reschedule'
                    ? 'Chờ người đặt phản hồi trước khi xử lý tiếp. Không thể gửi đề nghị chồng lên vòng đang chờ.'
                    : record.status === 'confirmed'
                      ? 'Lịch đã chốt. Không đổi giờ đã chốt; nếu cần, hủy theo điều kiện và để người đặt gửi yêu cầu mới.'
                      : 'Yêu cầu đã kết thúc; các thao tác được khóa.'}
                </p>
              )}
              {showProposal && canPropose && (
                <form
                  className="proposal-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    quiet(
                      act(
                        {
                          type: 'propose',
                          id: record.id,
                          revision: record.revision,
                          time,
                          reason,
                          operationId: crypto.randomUUID(),
                        },
                        'Đã gửi đề nghị ' + time + '. Chờ người đặt phản hồi.',
                      ),
                    );
                  }}
                >
                  <label>
                    Giờ thay thế cùng ngày
                    <select value={time} onChange={(e) => setTime(e.target.value)} required>
                      <option value="">Chọn khung giờ</option>
                      {slots
                        .filter(
                          (t) =>
                            t !== blocked &&
                            clinicAvailable(db, catalog, record.doctorId, record.date, t),
                        )
                        .map((t) => (
                          <option key={t}>{t}</option>
                        ))}
                    </select>
                  </label>
                  <label>
                    Lý do đề nghị
                    <textarea
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      rows={2}
                      required
                      placeholder="Lý do đề nghị thời gian khác"
                    />
                  </label>
                  <button className="button" disabled={busy || stale || !time || !reason.trim()}>
                    <Send size={16} />
                    {busy ? 'Đang gửi…' : 'Gửi đề nghị mới'}
                  </button>
                </form>
              )}
              {record.status !== 'cancelled' && (
                <div className="cancel-zone">
                  {!showCancel ? (
                    <button
                      className="text-link danger-link"
                      disabled={!!cancelLock || busy || stale}
                      title={cancelLock || undefined}
                      onClick={() => setShowCancel(true)}
                    >
                      <Ban size={15} />
                      {staff ? 'Hủy yêu cầu thay người đặt' : 'Hủy yêu cầu'}
                    </button>
                  ) : (
                    <form
                      className="proposal-form"
                      onSubmit={(e) => {
                        e.preventDefault();
                        quiet(
                          act(
                            {
                              type: 'cancel',
                              id: record.id,
                              revision: record.revision,
                              reason: cancelReason,
                              operationId: crypto.randomUUID(),
                            },
                            'Đã hủy yêu cầu. Lịch sử được giữ nguyên.',
                          ),
                        );
                      }}
                    >
                      <label>
                        Lý do hủy (người đặt sẽ thấy)
                        <textarea
                          rows={2}
                          required
                          value={cancelReason}
                          onChange={(e) => setCancelReason(e.target.value)}
                          placeholder="Ví dụ: người đặt gọi điện xin hủy"
                        />
                      </label>
                      <div className="inline-actions">
                        <button
                          type="button"
                          className="button secondary"
                          disabled={busy}
                          onClick={() => setShowCancel(false)}
                        >
                          Không hủy
                        </button>
                        <button className="button danger" disabled={busy || !cancelReason.trim()}>
                          {busy ? 'Đang hủy…' : 'Xác nhận hủy'}
                        </button>
                      </div>
                    </form>
                  )}
                  {cancelLock && <p className="muted small">Không thể hủy: {cancelLock}</p>}
                </div>
              )}
            </section>
          )}
          <ErrorMessage>{error}</ErrorMessage>
          {unclear && (
            <button className="button secondary" onClick={() => void reload()}>
              <RefreshCw size={15} />
              Tải lại để kiểm tra kết quả
            </button>
          )}
          <section className="card">
            <div className="card-title">
              <h2>
                <Clock3 size={19} />
                Lịch sử xử lý
              </h2>
              <span className="small muted">{record.events.length} sự kiện</span>
            </div>
            <ol className="timeline">
              {[...record.events].reverse().map((e) => (
                <li key={e.eventId}>
                  <span className="timeline-dot" />
                  <div>
                    <strong>{e.detail}</strong>
                    <p className="small muted">
                      {e.role === 'staff' ? 'Nhân viên' : 'Người đặt'} ·{' '}
                      {new Intl.DateTimeFormat('vi-VN', {
                        dateStyle: 'short',
                        timeStyle: 'short',
                        timeZone: 'Asia/Ho_Chi_Minh',
                      }).format(new Date(e.at))}{' '}
                      · {e.source === 'fixture' ? 'Mẫu khởi tạo' : 'Cập nhật'}
                    </p>
                    {e.proposalId && (
                      <code className="event-code">Vòng {e.proposalId.slice(0, 8)}</code>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>
        <aside>
          <section className="card contact-card">
            <h2>
              <UserRound size={18} />
              Thông tin yêu cầu
            </h2>
            <dl>
              <div>
                <dt>Người được khám</dt>
                <dd>{record.patientName}</dd>
              </div>
              <div>
                <dt>Người liên hệ</dt>
                <dd>{record.contactName}</dd>
              </div>
              <div>
                <dt>Số liên hệ</dt>
                <dd>{record.phone}</dd>
              </div>
              <div>
                <dt>Ghi chú</dt>
                <dd>{record.note || 'Không có ghi chú'}</dd>
              </div>
            </dl>
            <div className="subtle-note">
              <Info size={15} />
              Thông tin được sử dụng để xử lý yêu cầu đặt lịch.
            </div>
          </section>
          <section className="next-card">
            <h3>{staff ? 'Bước tiếp theo' : 'Theo dõi lịch hẹn'}</h3>
            <p>
              {staff
                ? record.status === 'confirmed'
                  ? 'Đến ngày khám, tiếp đón bằng mã yêu cầu hoặc QR để cấp số thứ tự.'
                  : 'Người đặt nhận thay đổi trong mục Lịch hẹn của họ.'
                : 'Lưu mã yêu cầu và đăng nhập đúng tài khoản để theo dõi trạng thái trước khi đến khám.'}
            </p>
            {staff ? (
              <Link className="text-link" to="/quan-ly/tiep-don">
                Mở quầy tiếp đón →
              </Link>
            ) : (
              <Link className="text-link" to="/dat-lich">
                Tạo yêu cầu khác →
              </Link>
            )}
          </section>
        </aside>
      </div>
      {confirming &&
        confirming.id === record.id &&
        confirming.revision === record.revision &&
        !stale &&
        currentTime && (
          <ConfirmDialog
            title="Xác nhận lịch khám?"
            confirmLabel={'Chốt ' + currentTime}
            onCancel={() => setConfirming(null)}
            onConfirm={async () => {
              await act(
                {
                  type: 'confirm',
                  id: confirming.id,
                  revision: confirming.revision,
                  operationId: crypto.randomUUID(),
                },
                'Đã xác nhận lịch khám lúc ' + currentTime + '.',
              );
              setConfirming(null);
            }}
          >
            <p>
              <strong>{record.patientName}</strong> · {doctor.name}
            </p>
            <p>
              {formatDate(record.date)} lúc <strong>{currentTime}</strong>
              {record.status === 'reschedule_accepted'
                ? ` (giờ đề nghị đã được đồng ý; giờ gốc ${record.requestedTime})`
                : ' (giờ mong muốn ban đầu)'}
            </p>
            <p className="muted small">
              Hệ thống kiểm tra lại chỗ trống tại thời điểm lưu. Nếu đã có người chốt trước, thao
              tác bị từ chối và yêu cầu không thay đổi.
            </p>
          </ConfirmDialog>
        )}
    </>
  );
}
