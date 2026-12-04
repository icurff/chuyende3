import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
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
import { formatDate, slots, type Command } from '../domain/model';
import { Badge, Empty, ErrorMessage } from './ui';

export function RequestDetail({ staff = false }: { staff?: boolean }) {
  const { id } = useParams(),
    { db, run, catalog } = usePortal();
  const record = db?.requests.find((r) => r.id === id);
  const [error, setError] = useState(''),
    [time, setTime] = useState(''),
    [reason, setReason] = useState(''),
    [showProposal, setShowProposal] = useState(false);
  const [notice, setNotice] = useState('');
  if (!db) return null;
  if (!record)
    return (
      <Empty title="Không tìm thấy yêu cầu" back={staff ? '/tiep-nhan' : '/tra-cuu'}>
        Mã yêu cầu không tồn tại trong hệ thống. Kiểm tra lại mã; dữ liệu có thể đã được đặt lại.
      </Empty>
    );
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
  async function act(command: Command) {
    setError('');
    setNotice('');
    try {
      await run(command);
      setNotice('Đã lưu thay đổi.');
      setShowProposal(false);
      setTime('');
      setReason('');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Chưa lưu được thay đổi.');
    }
  }
  return (
    <>
      <Link to={staff ? '/tiep-nhan' : '/tra-cuu'} className="text-link back-link">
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
                  ? 'Hẹn gặp bạn tại lịch khám đã chốt'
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
                  ? 'Giờ xác nhận được hiển thị bên dưới. Bạn có thể xem phiếu hẹn trong mục Lịch hẹn.'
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
                      onClick={() =>
                        act({
                          type: 'respond',
                          id: record.id,
                          revision: record.revision,
                          proposalId: record.proposal!.id,
                          accept: true,
                          operationId: crypto.randomUUID(),
                        })
                      }
                    >
                      <Check size={16} />
                      Đồng ý giờ mới
                    </button>
                    <button
                      className="button secondary"
                      onClick={() =>
                        act({
                          type: 'respond',
                          id: record.id,
                          revision: record.revision,
                          proposalId: record.proposal!.id,
                          accept: false,
                          operationId: crypto.randomUUID(),
                        })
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
            <section className="card processing-card">
              <div className="card-title">
                <h2>
                  <Send size={19} />
                  Xử lý yêu cầu
                </h2>
              </div>
              {canConfirm ? (
                <>
                  <p className="muted">
                    Giờ cần xác nhận: <strong>{currentTime}</strong> ·{' '}
                    {slotFree
                      ? 'Hiện còn chỗ trong lịch mẫu.'
                      : 'Đã hết chỗ; cần chọn giờ thay thế.'}
                  </p>
                  {recovery && (
                    <p className="warning-note">
                      Giờ đã đồng ý không còn trống. Cần gửi vòng đề nghị mới và xin lại phản hồi.
                    </p>
                  )}
                  <div className="inline-actions">
                    <button
                      className="button"
                      disabled={!slotFree}
                      onClick={() =>
                        act({
                          type: 'confirm',
                          id: record.id,
                          revision: record.revision,
                          operationId: crypto.randomUUID(),
                        })
                      }
                    >
                      <Check size={16} />
                      Xác nhận lịch khám
                    </button>
                    {canPropose && (
                      <button
                        className="button secondary"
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
                    ? 'Chờ người đặt phản hồi trước khi xử lý tiếp.'
                    : 'Yêu cầu đã kết thúc; các thao tác được khóa.'}
                </p>
              )}
              {showProposal && canPropose && (
                <form
                  className="proposal-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    act({
                      type: 'propose',
                      id: record.id,
                      revision: record.revision,
                      time,
                      reason,
                      operationId: crypto.randomUUID(),
                    });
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
                  <button className="button">
                    <Send size={16} />
                    Gửi đề nghị mới
                  </button>
                </form>
              )}
            </section>
          )}
          <ErrorMessage>{error}</ErrorMessage>
          <section className="card">
            <div className="card-title">
              <h2>
                <Clock3 size={19} />
                Lịch sử xử lý
              </h2>
              <span className="small muted">Lịch sử cập nhật</span>
            </div>
            <ol className="timeline">
              {[...record.events].reverse().map((e) => (
                <li key={e.eventId}>
                  <span className="timeline-dot" />
                  <div>
                    <strong>{e.detail}</strong>
                    <p className="small muted">
                      {e.role === 'staff' ? 'Lễ tân' : 'Người đặt'} ·{' '}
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
            <h3>{staff ? 'Thử luồng với người đặt' : 'Theo dõi lịch hẹn'}</h3>
            <p>
              {staff
                ? 'Mở yêu cầu ở vai trò người đặt để thử phản hồi đề nghị đổi giờ.'
                : 'Lưu mã yêu cầu để tìm lại trên cùng trình duyệt. Kiểm tra trạng thái trước khi đến khám.'}
            </p>
            {staff ? (
              <Link className="text-link" to={'/yeu-cau/' + record.id}>
                Xem phía người đặt →
              </Link>
            ) : (
              <Link className="text-link" to="/dat-lich">
                Tạo yêu cầu khác →
              </Link>
            )}
          </section>
        </aside>
      </div>
    </>
  );
}
