import { useState } from 'react';
import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, FileText, Plus, ShieldAlert } from 'lucide-react';
import { usePortal } from '../../data/PortalProvider';
import { Badge, QueueBadge } from '../../components/ui';
import { formatDate } from '../../domain/model';
import { Heading, NoData, Notice, SearchInput, Section } from '../ui';
import { nextDays, today, val, type Entry } from '../types';
import { assignedDoctorIds, canSeeRequest, explainError, openLabFile } from '../staffApi';

const weekday = (d: string) =>
  new Intl.DateTimeFormat('vi-VN', { weekday: 'short' }).format(new Date(d + 'T12:00:00'));

/** Cảnh báo khi tài khoản bác sĩ chưa được liên kết vào hồ sơ bác sĩ nào. */
export function UnlinkedDoctorNotice() {
  return (
    <div className="warning-note" role="status">
      <ShieldAlert size={15} aria-hidden="true" /> Tài khoản bác sĩ này chưa được liên kết với hồ sơ
      bác sĩ nào trong danh mục, nên chưa có lịch được phân công. Liên hệ quản trị viên để gắn UID
      tài khoản vào hồ sơ bác sĩ.
    </div>
  );
}

/** FE2-05 — Lịch khám theo ngày/bác sĩ, trong phạm vi vai trò. */
export function WorkCalendar() {
  const { db, catalog, profile, entries } = usePortal(),
    [date, setDate] = useState(today()),
    [doctorId, setDoctor] = useState('all'),
    [includePending, setIncludePending] = useState(true);
  const isDoctor = profile?.role === 'doctor';
  const doctors = catalog.filter(
    (c) => c.kind === 'doctor' && (!isDoctor || val(c, 'userId') === profile?.id),
  );
  const unlinked = !isDoctor ? doctors.filter((d) => !val(d, 'userId')) : [];
  const list = (db?.requests ?? [])
    .filter(
      (r) =>
        r.date === date &&
        r.status !== 'cancelled' &&
        (includePending || r.status === 'confirmed') &&
        doctors.some((d) => d.id === r.doctorId) &&
        (doctorId === 'all' || r.doctorId === doctorId),
    )
    .sort((a, b) =>
      (a.confirmedTime ?? a.requestedTime).localeCompare(b.confirmedTime ?? b.requestedTime),
    );
  const day = new Date(date + 'T12:00:00Z').getUTCDay().toString();
  const offDoctors = doctors.filter(
    (d) =>
      (doctorId === 'all' || d.id === doctorId) &&
      !(val(d, 'workingDays', '1,2,3,4,5,6') || '1,2,3,4,5,6').split(',').includes(day),
  );
  const checkinOf = (id: string) =>
    entries.find((e) => e.kind === 'checkin' && val(e, 'requestId') === id);
  return (
    <>
      <Heading
        overline="ĐIỀU PHỐI THỜI GIAN"
        title="Lịch khám & lịch làm việc"
        description="Theo dõi lịch theo ngày và bác sĩ. Yêu cầu đang chờ chưa chiếm chỗ cho tới khi lễ tân xác nhận."
      />
      {isDoctor && !doctors.length && <UnlinkedDoctorNotice />}
      {unlinked.length > 0 && (
        <p className="warning-note">
          {unlinked.length} hồ sơ bác sĩ chưa liên kết tài khoản (
          {unlinked.map((d) => val(d, 'name')).join(', ')}
          ). Bác sĩ đó chưa xem được lịch của mình.
        </p>
      )}
      <div className="card calendar-toolbar">
        <label>
          Ngày khám
          <input
            type="date"
            value={date}
            onChange={(e) => e.target.value && setDate(e.target.value)}
          />
        </label>
        <label>
          Bác sĩ
          <select value={doctorId} onChange={(e) => setDoctor(e.target.value)}>
            <option value="all">Tất cả bác sĩ được phép xem</option>
            {doctors.map((d) => (
              <option key={d.id} value={d.id}>
                {val(d, 'name')}
                {d.data.active === false ? ' (tạm dừng)' : ''}
              </option>
            ))}
          </select>
        </label>
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={includePending}
            onChange={(e) => setIncludePending(e.target.checked)}
          />
          Gồm yêu cầu chưa chốt
        </label>
      </div>
      <div className="calendar-day-pills" role="group" aria-label="Chọn nhanh ngày">
        {[today(), ...nextDays(6)].map((d) => (
          <button
            className={date === d ? 'active' : ''}
            aria-pressed={date === d}
            aria-label={formatDate(d)}
            key={d}
            onClick={() => setDate(d)}
          >
            <span>{weekday(d)}</span>
            <strong>{d.slice(-2)}</strong>
          </button>
        ))}
      </div>
      {offDoctors.length > 0 && doctorId !== 'all' && (
        <p className="muted small">Bác sĩ không làm việc vào ngày này theo cấu hình lịch.</p>
      )}
      <div className="calendar-events">
        {list.map((r) => {
          const checkin = checkinOf(r.id);
          return (
            <Link
              className={'card calendar-event ' + (r.status !== 'confirmed' ? 'tentative' : '')}
              key={r.id}
              to={(isDoctor ? '/chuyen-mon/benh-nhan/' : '/quan-ly/lich-hen/') + r.id}
            >
              <strong className="event-time">{r.confirmedTime ?? r.requestedTime}</strong>
              <div>
                <h3>{r.patientName}</h3>
                <p>
                  {val(
                    catalog.find((c) => c.id === r.doctorId),
                    'name',
                  )}{' '}
                  · {r.id}
                  {r.status !== 'confirmed' && ' · chưa giữ chỗ'}
                </p>
              </div>
              {checkin ? (
                <QueueBadge status={val(checkin, 'status')} />
              ) : (
                <Badge status={r.status} />
              )}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          );
        })}
      </div>
      {!list.length && (
        <NoData title="Không có lịch khám trong ngày">
          {doctors.length
            ? 'Chọn ngày hoặc bác sĩ khác để xem lịch.'
            : 'Chưa có bác sĩ nào trong phạm vi xem của tài khoản.'}
        </NoData>
      )}
    </>
  );
}

/** FE2-05 — Danh sách người bệnh: mỗi dòng là một yêu cầu, không gộp theo tên. */
export function Patients() {
  const { db, catalog, profile } = usePortal(),
    location = useLocation(),
    [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const isDoctor = profile?.role === 'doctor';
  const base = location.pathname.startsWith('/chuyen-mon')
    ? '/chuyen-mon/benh-nhan/'
    : '/quan-ly/benh-nhan/';
  const mine = assignedDoctorIds(catalog, profile?.id);
  const scoped = (db?.requests ?? []).filter((r) => !isDoctor || mine.includes(r.doctorId));
  const q = query.trim().toLocaleLowerCase('vi');
  const list = scoped
    .filter((r) =>
      [r.patientName, r.contactName, r.id].some((v) => v.toLocaleLowerCase('vi').includes(q)),
    )
    .sort((a, b) => b.date.localeCompare(a.date));
  const nameCount = new Map<string, number>();
  scoped.forEach((r) => {
    const key = r.patientName.toLocaleLowerCase('vi');
    nameCount.set(key, (nameCount.get(key) ?? 0) + 1);
  });
  return (
    <>
      <Heading
        overline="THÔNG TIN THEO LỊCH KHÁM"
        title="Danh sách người bệnh"
        description={
          isDoctor
            ? 'Chỉ hiển thị người bệnh thuộc lịch được phân công cho bạn.'
            : 'Mỗi dòng gắn với một yêu cầu cụ thể, tránh gộp nhầm những người trùng tên.'
        }
      />
      {isDoctor && !mine.length && <UnlinkedDoctorNotice />}
      <SearchInput
        value={query}
        onChange={(v) => setParams(v ? { q: v } : {}, { replace: true })}
        placeholder="Tìm tên hoặc mã yêu cầu"
      />
      <div className="patient-list">
        {list.map((r) => (
          <Link className="card patient-row" key={r.id} to={base + encodeURIComponent(r.id)}>
            <span className="user-avatar" aria-hidden="true">
              {r.patientName.slice(0, 2)}
            </span>
            <div>
              <h3>{r.patientName}</h3>
              <p>
                {r.id} · {formatDate(r.date)} · {r.confirmedTime ?? r.requestedTime}
              </p>
              <small>
                Người liên hệ: {r.contactName}
                {(nameCount.get(r.patientName.toLocaleLowerCase('vi')) ?? 0) > 1 &&
                  ' · Trùng tên với yêu cầu khác — phân biệt bằng mã'}
              </small>
            </div>
            <Badge status={r.status} />
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        ))}
      </div>
      {!list.length && (
        <NoData title={scoped.length ? 'Không có người bệnh khớp từ khoá' : 'Chưa có người bệnh'}>
          {scoped.length
            ? 'Thử tên khác hoặc nhập đúng mã yêu cầu.'
            : 'Người bệnh xuất hiện khi có yêu cầu đặt lịch trong phạm vi của bạn.'}
        </NoData>
      )}
    </>
  );
}

/** FE2-05 — Chi tiết theo requestId; bác sĩ không phân công không đọc được qua URL. */
export function PatientDetail() {
  const { id } = useParams(),
    location = useLocation(),
    { db, entries, profile, catalog } = usePortal(),
    [fileError, setFileError] = useState('');
  const isDoctorArea = location.pathname.startsWith('/chuyen-mon');
  const back = isDoctorArea ? '/chuyen-mon/benh-nhan' : '/quan-ly/benh-nhan';
  const r = db?.requests.find((item) => item.id === id);
  if (!r || !canSeeRequest(profile?.role, r, catalog, profile?.id))
    return (
      <NoData
        title="Không tìm thấy yêu cầu người bệnh"
        action={
          <Link className="button secondary" to={back}>
            <ArrowLeft size={16} /> Về danh sách
          </Link>
        }
      >
        Mã <code>{id}</code> không tồn tại hoặc không thuộc phạm vi được phân công cho tài khoản
        này.
      </NoData>
    );
  // Lễ tân chỉ thấy dữ liệu cần cho lịch/tiếp đón — không thấy ghi chú lâm sàng hay tệp.
  const clinicalAllowed = profile?.role === 'doctor' || profile?.role === 'admin';
  const records = clinicalAllowed
    ? entries.filter((e) => ['record', 'lab'].includes(e.kind) && val(e, 'requestId') === id)
    : [];
  const checkin = entries.find((e) => e.kind === 'checkin' && val(e, 'requestId') === r.id);
  async function open(e: Entry) {
    setFileError('');
    try {
      const url = await openLabFile(e);
      window.open(url, '_blank', 'noopener');
    } catch (err) {
      setFileError(explainError(err));
    }
  }
  return (
    <>
      <Link to={back} className="text-link back-link">
        <ArrowLeft size={16} /> Danh sách người bệnh
      </Link>
      <Heading
        overline="THÔNG TIN THEO YÊU CẦU"
        title={r.patientName}
        description={'Mã yêu cầu ' + r.id}
        action={
          clinicalAllowed && r.status === 'confirmed' ? (
            <Link className="button" to={'/chuyen-mon/ho-so?request=' + encodeURIComponent(r.id)}>
              <Plus size={16} />
              Phiếu khám & kết quả
            </Link>
          ) : !isDoctorArea ? (
            <Link className="button secondary" to={'/quan-ly/lich-hen/' + r.id}>
              Xem yêu cầu đặt lịch
            </Link>
          ) : undefined
        }
      />
      <div className="card">
        <dl className="entry-facts">
          <div>
            <dt>Người khám</dt>
            <dd>{r.patientName}</dd>
          </div>
          <div>
            <dt>Người liên hệ</dt>
            <dd>{r.contactName}</dd>
          </div>
          <div>
            <dt>Số liên hệ</dt>
            <dd>{r.phone}</dd>
          </div>
          <div>
            <dt>Bác sĩ</dt>
            <dd>
              {val(
                catalog.find((c) => c.id === r.doctorId),
                'name',
                r.doctorId,
              )}
            </dd>
          </div>
          <div>
            <dt>Ngày / giờ</dt>
            <dd>
              {formatDate(r.date)} · {r.confirmedTime ?? r.requestedTime}{' '}
              <Badge status={r.status} />
            </dd>
          </div>
          <div>
            <dt>Tiếp đón</dt>
            <dd>
              {checkin ? (
                <>
                  Số {val(checkin, 'queueNumber')} <QueueBadge status={val(checkin, 'status')} />
                </>
              ) : (
                'Chưa tiếp đón'
              )}
            </dd>
          </div>
          <div>
            <dt>Ghi chú khi đặt lịch</dt>
            <dd>{r.note || 'Không có'}</dd>
          </div>
        </dl>
      </div>
      {clinicalAllowed ? (
        <Section title="Phiếu khám & kết quả của yêu cầu này">
          <Notice error>{fileError}</Notice>
          {records.length ? (
            records.map((e) => (
              <article className="card prose" key={e.id}>
                <div className="section-title">
                  <h3>{val(e, 'title')}</h3>
                  <span className="soft-tag">{e.kind === 'record' ? 'Phiếu khám' : 'Kết quả'}</span>
                </div>
                <p className="pre-wrap">{val(e, 'assessment', val(e, 'description'))}</p>
                {e.kind === 'lab' && (val(e, 'filePath') || val(e, 'fileData')) && (
                  <button className="button secondary" onClick={() => void open(e)}>
                    <FileText size={15} /> Mở tệp (liên kết tạm)
                  </button>
                )}
              </article>
            ))
          ) : (
            <NoData title="Chưa có phiếu khám được lưu" />
          )}
        </Section>
      ) : (
        <p className="info-panel">
          Nội dung lâm sàng (phiếu khám, đơn thuốc, tệp kết quả) chỉ hiển thị cho bác sĩ được phân
          công và quản trị viên.
        </p>
      )}
    </>
  );
}
