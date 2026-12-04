import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  CalendarDays,
  ClipboardList,
  FileHeart,
  FlaskConical,
  Plus,
  QrCode,
  Save,
  ShieldCheck,
  Stethoscope,
  Users,
} from 'lucide-react';
import { usePortal } from '../data/PortalProvider';
import { Badge } from '../components/ui';
import { formatDate } from '../domain/model';
import {
  AddButton,
  EditModal,
  Heading,
  NoData,
  Notice,
  SearchInput,
  Section,
  type Field,
} from './ui';
import { nextDays, num, today, val, type CatalogItem } from './types';
import { supabase } from '../lib/supabase';
export function WorkOverview() {
  const { profile, db, entries, catalog } = usePortal();
  const doctor = profile?.role === 'doctor',
    mine = catalog
      .filter((c) => c.kind === 'doctor' && val(c, 'userId') === profile?.id)
      .map((c) => c.id);
  const records = (db?.requests ?? []).filter((r) => !doctor || mine.includes(r.doctorId)),
    waiting = records.filter((r) => !['confirmed', 'cancelled'].includes(r.status)),
    confirmed = records.filter((r) => r.status === 'confirmed');
  const stats = [
    ['Yêu cầu cần xử lý', waiting.length, ClipboardList, 'blue'],
    ['Lịch đã xác nhận', confirmed.length, CalendarDays, 'teal'],
    ['Phiếu khám đã lưu', entries.filter((e) => e.kind === 'record').length, FileHeart, 'purple'],
    [
      'Đang chờ tiếp đón',
      confirmed.filter(
        (r) =>
          r.date === today() &&
          !entries.some((e) => e.kind === 'checkin' && val(e, 'requestId') === r.id),
      ).length,
      Users,
      'orange',
    ],
  ] as const;
  return (
    <>
      <Heading
        overline={doctor ? 'KHÔNG GIAN BÁC SĨ' : 'ĐIỀU PHỐI CHĂM SÓC'}
        title={doctor ? 'Một ngày chăm sóc bắt đầu từ đây' : 'Tổng quan hoạt động phòng khám'}
        description="Dữ liệu được tổng hợp từ lịch hẹn, tiếp đón và hồ sơ hiện hành."
        action={
          <Link className="button" to={doctor ? '/chuyen-mon/lich-kham' : '/quan-ly/tiep-don'}>
            {doctor ? <CalendarDays size={17} /> : <QrCode size={17} />}{' '}
            {doctor ? 'Xem lịch khám' : 'Mở quầy tiếp đón'}
          </Link>
        }
      />
      <div className="operational-stats">
        {stats.map(([label, count, Icon, color]) => (
          <section key={label} className="card">
            <div>
              <span>{label}</span>
              <strong>{count.toString().padStart(2, '0')}</strong>
            </div>
            <span className={'quick-icon ' + color}>
              <Icon size={24} />
            </span>
          </section>
        ))}
      </div>
      <div className="portal-two-column">
        <Section
          title={doctor ? 'Danh sách lịch khám' : 'Yêu cầu mới nhất'}
          to={doctor ? '/chuyen-mon/lich-kham' : '/quan-ly/lich-hen'}
        >
          <div className="card work-request-list">
            {records.slice(0, 5).map((r) => (
              <Link
                key={r.id}
                to={doctor ? '/chuyen-mon/ho-so?request=' + r.id : '/quan-ly/lich-hen/' + r.id}
              >
                <span className="user-avatar">{r.patientName.slice(0, 2).toUpperCase()}</span>
                <div>
                  <strong>{r.patientName}</strong>
                  <small>
                    {formatDate(r.date)} · {r.confirmedTime ?? r.requestedTime}
                  </small>
                </div>
                <Badge status={r.status} />
                <ArrowRight size={16} />
              </Link>
            ))}
            {!records.length && <NoData title="Chưa có lịch khám" />}
          </div>
        </Section>
        <Section title="Truy cập nhanh">
          <div className="card action-list">
            {(doctor
              ? [
                  ['/chuyen-mon/ho-so', 'Lưu phiếu khám & đơn thuốc', FileHeart],
                  ['/chuyen-mon/benh-nhan', 'Xem người bệnh được phân công', Users],
                  ['/tin-nhan', 'Trao đổi với người bệnh', ClipboardList],
                ]
              : [
                  ['/quan-ly/lich-hen', 'Xử lý yêu cầu đặt lịch', ClipboardList],
                  ['/quan-ly/lich-kham', 'Kiểm tra lịch bác sĩ', CalendarDays],
                  ['/quan-ly/tiep-don', 'Tiếp đón bằng mã QR', QrCode],
                ]
            ).map(([to, label, Icon]) => {
              const I = Icon as typeof FileHeart;
              return (
                <Link to={String(to)} key={String(to)}>
                  <I size={19} />
                  {String(label)}
                  <ArrowRight size={15} />
                </Link>
              );
            })}
          </div>
        </Section>
      </div>
      <Section title="Phân bố trạng thái">
        <div className="card distribution-chart">
          {[
            ['Chờ xử lý', waiting.length, '#006194'],
            ['Đã xác nhận', confirmed.length, '#008579'],
            ['Đã hủy', records.filter((r) => r.status === 'cancelled').length, '#94a3b8'],
          ].map(([label, count, color]) => (
            <div className="bar-row" key={String(label)}>
              <span>{label}</span>
              <div>
                <i
                  style={{
                    width: (records.length ? (Number(count) / records.length) * 100 : 0) + '%',
                    background: String(color),
                  }}
                />
              </div>
              <strong>{count}</strong>
            </div>
          ))}
          <p className="muted small">
            Số đếm từ dữ liệu hệ thống; không phải số liệu khảo sát hay đánh giá hiệu quả y tế.
          </p>
        </div>
      </Section>
    </>
  );
}
export function WorkCalendar() {
  const { db, catalog, profile } = usePortal(),
    [date, setDate] = useState(today()),
    [doctorId, setDoctor] = useState('all');
  const doctors = catalog.filter(
    (c) => c.kind === 'doctor' && (profile?.role !== 'doctor' || val(c, 'userId') === profile.id),
  );
  const list = (db?.requests ?? [])
    .filter(
      (r) =>
        r.date === date &&
        r.status !== 'cancelled' &&
        doctors.some((d) => d.id === r.doctorId) &&
        (doctorId === 'all' || r.doctorId === doctorId),
    )
    .sort((a, b) =>
      (a.confirmedTime ?? a.requestedTime).localeCompare(b.confirmedTime ?? b.requestedTime),
    );
  return (
    <>
      <Heading
        overline="ĐIỀU PHỐI THỜI GIAN"
        title="Lịch khám & lịch làm việc"
        description="Theo dõi lịch theo ngày và bác sĩ; yêu cầu chờ chưa chiếm chỗ."
      />
      <div className="card calendar-toolbar">
        <label>
          Ngày khám
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
        <label>
          Bác sĩ
          <select value={doctorId} onChange={(e) => setDoctor(e.target.value)}>
            <option value="all">Tất cả bác sĩ được phép xem</option>
            {doctors.map((d) => (
              <option key={d.id} value={d.id}>
                {val(d, 'name')}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="calendar-day-pills">
        {[today(), ...nextDays(6)].map((d) => (
          <button className={date === d ? 'active' : ''} key={d} onClick={() => setDate(d)}>
            <span>
              {new Intl.DateTimeFormat('vi-VN', { weekday: 'short' }).format(
                new Date(d + 'T12:00:00'),
              )}
            </span>
            <strong>{d.slice(-2)}</strong>
          </button>
        ))}
      </div>
      <div className="calendar-events">
        {list.map((r) => (
          <Link
            className="card calendar-event"
            key={r.id}
            to={
              profile?.role === 'doctor'
                ? '/chuyen-mon/ho-so?request=' + r.id
                : '/quan-ly/lich-hen/' + r.id
            }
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
              </p>
            </div>
            <Badge status={r.status} />
            <ArrowRight size={18} />
          </Link>
        ))}
      </div>
      {!list.length && (
        <NoData title="Không có lịch khám trong ngày">
          Chọn ngày hoặc bác sĩ khác để xem lịch.
        </NoData>
      )}
    </>
  );
}
export function ReceptionQueue() {
  const { db, entries, saveEntry } = usePortal(),
    [code, setCode] = useState(''),
    [error, setError] = useState(''),
    [notice, setNotice] = useState(''),
    [busy, setBusy] = useState(false);
  const queue = entries
    .filter((e) => e.kind === 'checkin' && val(e, 'date') === today())
    .sort((a, b) => num(a, 'queueNumber') - num(b, 'queueNumber'));
  async function checkin() {
    setError('');
    setNotice('');
    const id = code
        .trim()
        .replace(/^ANTAM:/i, '')
        .toUpperCase(),
      r = db?.requests.find((r) => r.id === id);
    if (!r) {
      setError('Không tìm thấy mã yêu cầu.');
      return;
    }
    if (r.status !== 'confirmed') {
      setError('Chỉ tiếp đón lịch đã được xác nhận.');
      return;
    }
    if (r.date !== today()) {
      setError('Chỉ tiếp đón đúng ngày khám: ' + formatDate(r.date));
      return;
    }
    const old = entries.find((e) => e.kind === 'checkin' && val(e, 'requestId') === r.id);
    if (old) {
      setNotice('Yêu cầu đã tiếp đón, số ' + val(old, 'queueNumber'));
      return;
    }
    setBusy(true);
    try {
      const saved = await saveEntry('checkin', {
        requestId: r.id,
        patientName: r.patientName,
        patientProfileId: r.patientProfileId,
        doctorId: r.doctorId,
        date: r.date,
        queueNumber: Math.max(0, ...queue.map((e) => num(e, 'queueNumber'))) + 1,
        status: 'waiting',
      });
      setNotice('Đã tiếp đón. Số thứ tự: ' + val(saved, 'queueNumber'));
      setCode('');
    } catch (err) {
      setError(String(err));
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <Heading
        overline="QUẦY TIẾP ĐÓN"
        title="Tiếp đón & hàng chờ"
        description="Nhập mã từ phiếu hẹn hoặc máy quét QR; kiểm tra đúng ngày và trạng thái lịch khám."
      />
      <div className="queue-layout">
        <section className="card queue-scanner">
          <span className="scanner-symbol">
            <QrCode size={63} />
          </span>
          <h2>Tiếp đón bằng phiếu hẹn</h2>
          <p>
            Máy quét QR dạng bàn phím có thể điền vào ô mã. Chưa tích hợp camera quét trên trình
            duyệt.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void checkin();
            }}
          >
            <label>
              Mã yêu cầu / nội dung QR
              <input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="YC-XXXXXXXX hoặc ANTAM:YC-…"
                required
              />
            </label>
            <Notice error>{error}</Notice>
            <Notice>{notice}</Notice>
            <button className="button full" disabled={busy}>
              {busy ? 'Đang tiếp đón…' : 'Kiểm tra và tiếp đón'}
            </button>
          </form>
        </section>
        <section>
          <div className="section-title">
            <h2>Hàng chờ hôm nay</h2>
            <span className="soft-tag">{queue.length} lượt tiếp đón</span>
          </div>
          {queue.map((e) => (
            <article className="card queue-row" key={e.id}>
              <span className="queue-number">{val(e, 'queueNumber').padStart(2, '0')}</span>
              <div>
                <h3>{val(e, 'patientName')}</h3>
                <p>{val(e, 'requestId')}</p>
              </div>
              <span className="soft-tag">
                {val(e, 'status') === 'completed'
                  ? 'Đã khám'
                  : val(e, 'status') === 'examining'
                    ? 'Đang khám'
                    : 'Đang chờ'}
              </span>
              {val(e, 'status') === 'waiting' && (
                <button
                  className="button secondary"
                  onClick={() => {
                    void saveEntry('checkin', { ...e.data, status: 'examining' }, e).catch((err) =>
                      setError(String(err)),
                    );
                  }}
                >
                  Gọi vào khám
                </button>
              )}
            </article>
          ))}
          {!queue.length && (
            <div className="card">
              <NoData title="Hàng chờ đang trống">Tiếp đón lịch đã xác nhận để cấp số.</NoData>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
export function Patients() {
  const { db, catalog, profile } = usePortal(),
    [query, setQuery] = useState('');
  const mine = catalog
    .filter((c) => c.kind === 'doctor' && val(c, 'userId') === profile?.id)
    .map((c) => c.id);
  const list = (db?.requests ?? []).filter(
    (r) =>
      (profile?.role !== 'doctor' || mine.includes(r.doctorId)) &&
      [r.patientName, r.contactName, r.id]
        .join(' ')
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <Heading
        overline="THÔNG TIN THEO LỊCH KHÁM"
        title="Danh sách người bệnh"
        description="Mỗi dòng gắn với một yêu cầu cụ thể, tránh gộp nhầm những người trùng tên."
      />
      <SearchInput value={query} onChange={setQuery} placeholder="Tìm tên hoặc mã yêu cầu" />
      <div className="patient-list">
        {list.map((r) => (
          <Link
            className="card patient-row"
            key={r.id}
            to={
              (profile?.role === 'doctor' ? '/chuyen-mon/benh-nhan/' : '/quan-ly/benh-nhan/') + r.id
            }
          >
            <span className="user-avatar">{r.patientName.slice(0, 2)}</span>
            <div>
              <h3>{r.patientName}</h3>
              <p>
                {r.id} · {formatDate(r.date)}
              </p>
              <small>Người liên hệ: {r.contactName}</small>
            </div>
            <Badge status={r.status} />
            <ArrowRight size={18} />
          </Link>
        ))}
      </div>
      {!list.length && <NoData title="Chưa có người bệnh phù hợp" />}
    </>
  );
}
export function PatientDetail() {
  const { id } = useParams(),
    { db, entries, profile } = usePortal();
  const r = db?.requests.find((item) => item.id === id);
  if (!r) return <NoData title="Không tìm thấy yêu cầu người bệnh" />;
  const records = entries.filter(
    (e) => ['record', 'lab'].includes(e.kind) && val(e, 'requestId') === id,
  );
  return (
    <>
      <Heading
        overline="THÔNG TIN THEO YÊU CẦU"
        title={r.patientName}
        description={r.id}
        action={
          profile?.role === 'doctor' ? (
            <Link className="button" to={'/chuyen-mon/ho-so?request=' + r.id}>
              <Plus size={16} />
              Lưu phiếu khám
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
            <dt>Ngày / giờ</dt>
            <dd>
              {formatDate(r.date)} · {r.confirmedTime ?? r.requestedTime}
            </dd>
          </div>
          <div>
            <dt>Ghi chú</dt>
            <dd>{r.note || 'Không có'}</dd>
          </div>
        </dl>
      </div>
      <Section title="Tài liệu gắn với yêu cầu này">
        {records.length ? (
          records.map((e) => (
            <article className="card prose" key={e.id}>
              <h3>{val(e, 'title')}</h3>
              <p>{val(e, 'assessment', val(e, 'description'))}</p>
            </article>
          ))
        ) : (
          <NoData title="Chưa có phiếu khám được lưu" />
        )}
      </Section>
    </>
  );
}
const catalogFields: Record<CatalogItem['kind'], Field[]> = {
  doctor: [
    { name: 'name', label: 'Tên bác sĩ', required: true },
    { name: 'initials', label: 'Chữ viết tắt', required: true },
    { name: 'specialty', label: 'Chuyên khoa', required: true },
    { name: 'description', label: 'Mô tả ngắn' },
    { name: 'fee', label: 'Phí khám tham khảo', type: 'number', min: '0', required: true },
    { name: 'experience', label: 'Số năm kinh nghiệm', type: 'number', min: '0' },
    { name: 'education', label: 'Học vấn' },
    { name: 'facilityId', label: 'Mã cơ sở', required: true },
    { name: 'userId', label: 'ID tài khoản bác sĩ Supabase (nếu đã cấp)' },
    { name: 'schedule', label: 'Giờ làm việc hiển thị' },
    { name: 'workingDays', label: 'Ngày làm việc (1=T2 … 6=T7, 0=CN)', placeholder: '1,2,3,4,5,6' },
    {
      name: 'blockedTimes',
      label: 'Giờ ngừng nhận (phân cách dấu phẩy)',
      placeholder: '08:00,08:30',
    },
    { name: 'about', label: 'Giới thiệu', type: 'textarea' },
    { name: 'state', label: 'Trạng thái', options: ['Đang hoạt động', 'Tạm dừng'], required: true },
  ],
  facility: [
    { name: 'name', label: 'Tên cơ sở', required: true },
    { name: 'address', label: 'Địa chỉ', required: true },
    { name: 'phone', label: 'Số liên hệ' },
    { name: 'hours', label: 'Giờ mở cửa' },
    { name: 'tag', label: 'Loại cơ sở' },
    { name: 'description', label: 'Mô tả', type: 'textarea' },
    { name: 'state', label: 'Trạng thái', options: ['Đang hoạt động', 'Tạm dừng'], required: true },
  ],
  service: [
    { name: 'name', label: 'Tên dịch vụ', required: true },
    { name: 'specialty', label: 'Chuyên khoa', required: true },
    { name: 'price', label: 'Phí tham khảo', type: 'number', min: '0', required: true },
    {
      name: 'duration',
      label: 'Thời gian dự kiến (phút)',
      type: 'number',
      min: '1',
      required: true,
    },
    { name: 'description', label: 'Mô tả', type: 'textarea' },
    { name: 'state', label: 'Trạng thái', options: ['Đang hoạt động', 'Tạm dừng'], required: true },
  ],
};
export function ManageCatalog({ kind }: { kind: CatalogItem['kind'] }) {
  const { catalog, saveCatalog } = usePortal(),
    [editing, setEditing] = useState<CatalogItem | null | undefined>(),
    [query, setQuery] = useState('');
  const title =
    kind === 'doctor'
      ? 'Quản lý bác sĩ'
      : kind === 'facility'
        ? 'Quản lý cơ sở y tế'
        : 'Quản lý dịch vụ khám';
  const list = catalog.filter(
    (c) => c.kind === kind && val(c, 'name').toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <Heading
        overline="DANH MỤC HỆ THỐNG"
        title={title}
        description="Thêm, chỉnh sửa hoặc tạm dừng; giữ thông tin lịch sử của lịch khám đã phát sinh."
        action={<AddButton onClick={() => setEditing(null)}>Thêm mới</AddButton>}
      />
      <SearchInput value={query} onChange={setQuery} placeholder="Tìm trong danh mục" />
      <div className="management-list">
        {list.map((c) => (
          <article className="card management-row" key={c.id}>
            <span className="quick-icon blue">
              {kind === 'doctor' ? (
                <Stethoscope size={23} />
              ) : kind === 'service' ? (
                <FlaskConical size={23} />
              ) : (
                <ShieldCheck size={23} />
              )}
            </span>
            <div>
              <h3>{val(c, 'name')}</h3>
              <p>{val(c, 'specialty', val(c, 'address', val(c, 'description')))}</p>
              <code>{c.id}</code>
            </div>
            <span className={'soft-tag ' + (c.data.active === false ? 'inactive' : '')}>
              {c.data.active === false ? 'Tạm dừng' : 'Đang hoạt động'}
            </span>
            <button className="button secondary" onClick={() => setEditing(c)}>
              Chỉnh sửa
            </button>
          </article>
        ))}
      </div>
      {!list.length && <NoData title="Chưa có danh mục phù hợp" />}
      {editing !== undefined && (
        <EditModal
          title={editing ? 'Chỉnh sửa danh mục' : 'Thêm danh mục'}
          fields={catalogFields[kind]}
          initial={{
            workingDays: '1,2,3,4,5,6',
            ...editing?.data,
            state: editing?.data.active === false ? 'Tạm dừng' : 'Đang hoạt động',
          }}
          onClose={() => setEditing(undefined)}
          onSave={async (data) => {
            if (
              kind === 'doctor' &&
              !catalog.some((c) => c.kind === 'facility' && c.id === data.facilityId)
            )
              throw Error('Mã cơ sở chưa tồn tại.');
            await saveCatalog({
              id: editing?.id ?? kind + '-' + crypto.randomUUID().slice(0, 8),
              kind,
              revision: editing?.revision ?? 0,
              data: {
                ...editing?.data,
                ...data,
                active: data.state === 'Đang hoạt động',
                color: editing?.data.color ?? 'sage',
              },
            });
          }}
        />
      )}
    </>
  );
}
export function ReviewModeration() {
  const { entries, saveEntry } = usePortal(),
    [error, setError] = useState('');
  const list = entries.filter((e) => e.kind === 'review');
  return (
    <>
      <Heading
        overline="CHẤT LƯỢNG TRẢI NGHIỆM"
        title="Duyệt đánh giá bác sĩ"
        description="Chỉ công bố đánh giá đã duyệt; trạng thái được lưu và đồng bộ với trang bác sĩ."
      />
      <Notice error>{error}</Notice>
      {list.map((e) => (
        <article className="card review-moderation" key={e.id}>
          <div className="section-title">
            <strong>{val(e, 'authorName', 'Người bệnh')}</strong>
            <span>{num(e, 'rating')}/5</span>
          </div>
          <p>{val(e, 'body')}</p>
          <p className="muted small">Bác sĩ: {val(e, 'doctorId')}</p>
          <button
            className="button secondary"
            onClick={() => {
              void saveEntry('review', { ...e.data, approved: e.data.approved !== true }, e).catch(
                (err) => setError(String(err)),
              );
            }}
          >
            {e.data.approved ? 'Ẩn đánh giá' : 'Duyệt công bố'}
          </button>
        </article>
      ))}
      {!list.length && <NoData title="Chưa có đánh giá cần duyệt" />}
    </>
  );
}
export function Analytics() {
  const { db, catalog, entries } = usePortal();
  const requests = db?.requests ?? [],
    byDoctor = catalog
      .filter((c) => c.kind === 'doctor')
      .map((d) => ({
        name: val(d, 'name'),
        count: requests.filter((r) => r.doctorId === d.id).length,
      }));
  return (
    <>
      <Heading
        overline="THEO DÕI HOẠT ĐỘNG"
        title="Báo cáo & thống kê"
        description="Tổng hợp từ dữ liệu đang có. Không suy ra hiệu quả điều trị hoặc doanh thu từ phí tham khảo."
      />
      <div className="operational-stats">
        {[
          ['Tổng yêu cầu', requests.length],
          ['Lịch xác nhận', requests.filter((r) => r.status === 'confirmed').length],
          ['Đã hủy', requests.filter((r) => r.status === 'cancelled').length],
          ['Phiếu khám', entries.filter((e) => e.kind === 'record').length],
        ].map(([t, n]) => (
          <div className="card" key={t}>
            <div>
              <span>{t}</span>
              <strong>{n}</strong>
            </div>
            <BarChart3 size={23} />
          </div>
        ))}
      </div>
      <Section title="Yêu cầu theo bác sĩ">
        <div className="card distribution-chart">
          {byDoctor.map((d) => (
            <div className="bar-row" key={d.name}>
              <span>{d.name}</span>
              <div>
                <i
                  style={{ width: (requests.length ? (d.count / requests.length) * 100 : 0) + '%' }}
                />
              </div>
              <strong>{d.count}</strong>
            </div>
          ))}
        </div>
      </Section>
      <div className="info-panel">
        Chưa có cổng thanh toán và giao dịch thu tiền được xác thực; chưa hiển thị doanh thu. Dữ
        liệu cục bộ là dữ liệu phát triển, không phải hoạt động phòng khám thực tế.
      </div>
    </>
  );
}
export function ClinicalRecords() {
  const { db, catalog, entries, profile, saveEntry } = usePortal(),
    [params] = useState(() => new URLSearchParams(window.location.search)),
    [requestId, setRequestId] = useState(params.get('request') ?? ''),
    [error] = useState(''),
    [message, setMessage] = useState(''),
    [busy, setBusy] = useState(false),
    [labForm, setLabForm] = useState(false),
    [file, setFile] = useState<File | null>(null);
  const mine = catalog
    .filter((c) => c.kind === 'doctor' && val(c, 'userId') === profile?.id)
    .map((c) => c.id);
  const requests = (db?.requests ?? []).filter(
    (r) => r.status === 'confirmed' && (profile?.role === 'admin' || mine.includes(r.doctorId)),
  );
  const r = requests.find((r) => r.id === requestId),
    old = entries.find((e) => e.kind === 'record' && val(e, 'requestId') === requestId),
    [editing, setEditing] = useState(false);
  const canWrite =
    !!r &&
    entries.some(
      (e) =>
        e.kind === 'checkin' &&
        val(e, 'requestId') === r.id &&
        ['examining', 'completed'].includes(val(e, 'status')),
    );
  const fields: Field[] = [
    { name: 'title', label: 'Tên phiếu khám', required: true },
    { name: 'complaint', label: 'Lý do khám', type: 'textarea', required: true },
    {
      name: 'assessment',
      label: 'Nhận định / kết luận của bác sĩ',
      type: 'textarea',
      required: true,
    },
    { name: 'plan', label: 'Hướng dẫn theo dõi', type: 'textarea', required: true },
    { name: 'prescription', label: 'Đơn thuốc và hướng dẫn đã kê', type: 'textarea' },
  ];
  async function upload(data: Record<string, unknown>) {
    if (!r) return;
    let filePath = '';
    let fileData = '';
    try {
      if (file) {
        if (
          !['application/pdf', 'image/png', 'image/jpeg'].includes(file.type) ||
          file.size > 2 * 1024 * 1024
        )
          throw Error('Chỉ nhận PDF, PNG, JPG tối đa 2MB.');
        if (supabase) {
          filePath = profile!.id + '/' + crypto.randomUUID() + '.' + file.name.split('.').at(-1);
          const result = await supabase.storage
            .from('medical-documents')
            .upload(filePath, file, { contentType: file.type, upsert: false });
          if (result.error) throw result.error;
        } else
          fileData = await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(String(reader.result));
            reader.onerror = reject;
            reader.readAsDataURL(file);
          });
      }
      await saveEntry('lab', {
        ...data,
        requestId: r.id,
        patientName: r.patientName,
        patientProfileId: r.patientProfileId,
        date: r.date,
        filePath,
        fileData,
        status: 'available',
      });
    } catch (err) {
      if (filePath && supabase) await supabase.storage.from('medical-documents').remove([filePath]);
      throw err;
    }
  }
  return (
    <>
      <Heading
        overline="HỒ SƠ CHUYÊN MÔN"
        title="Phiếu khám & đơn thuốc"
        description="Lưu kết quả cho đúng lịch khám được phân công. Nội dung chuyên môn do bác sĩ nhập."
      />
      <section className="card">
        <label>
          Chọn lịch khám đã xác nhận
          <select
            value={requestId}
            onChange={(e) => {
              setRequestId(e.target.value);
              setMessage('');
            }}
          >
            <option value="">Chọn người bệnh / mã yêu cầu</option>
            {requests.map((r) => (
              <option value={r.id} key={r.id}>
                {r.patientName} · {formatDate(r.date)} · {r.id}
              </option>
            ))}
          </select>
        </label>
      </section>
      {r ? (
        <>
          <section className="card prose">
            <div className="section-title">
              <h2>{r.patientName}</h2>
              <Badge status={r.status} />
            </div>
            <p>
              {r.id} · {formatDate(r.date)} · {r.confirmedTime}
            </p>
            <p>Ghi chú từ người đặt: {r.note || 'Không có'}</p>
            {!canWrite && (
              <p className="warning-note">
                Cần được tiếp đón và gọi vào khám trước khi lưu phiếu khám.
              </p>
            )}
            <div className="inline-actions">
              <button className="button" disabled={!canWrite} onClick={() => setEditing(true)}>
                <Save size={16} />
                {old ? 'Chỉnh sửa phiếu khám' : 'Tạo phiếu khám'}
              </button>
              <button
                className="button secondary"
                onClick={() => {
                  setLabForm(true);
                  setFile(null);
                }}
              >
                <Plus size={16} />
                Thêm kết quả xét nghiệm
              </button>
            </div>
          </section>
          {old && (
            <section className="card prose">
              <h2>{val(old, 'title')}</h2>
              {[
                ['complaint', 'Lý do khám'],
                ['assessment', 'Nhận định'],
                ['plan', 'Hướng dẫn'],
                ['prescription', 'Đơn thuốc'],
              ].map(([k, t]) => (
                <div key={k}>
                  <h3>{t}</h3>
                  <p className="pre-wrap">{val(old, k, 'Chưa cập nhật')}</p>
                </div>
              ))}
            </section>
          )}
        </>
      ) : (
        <NoData title="Chọn một lịch khám để bắt đầu">
          Chỉ các lịch đã xác nhận và được phân công cho tài khoản mới hiển thị.
        </NoData>
      )}
      <Notice error>{error}</Notice>
      <Notice>{message}</Notice>
      {editing && r && (
        <EditModal
          title={old ? 'Cập nhật phiếu khám' : 'Lưu kết quả thăm khám'}
          fields={fields}
          initial={{ title: 'Phiếu khám ' + r.patientName, ...old?.data }}
          onClose={() => setEditing(false)}
          onSave={async (data) => {
            setBusy(true);
            try {
              await saveEntry(
                'record',
                {
                  ...data,
                  requestId: r.id,
                  patientName: r.patientName,
                  patientProfileId: r.patientProfileId,
                  doctorId: r.doctorId,
                  doctorName: val(
                    catalog.find((c) => c.id === r.doctorId),
                    'name',
                  ),
                  date: r.date,
                  status: 'completed',
                },
                old,
              );
              setMessage('Đã lưu phiếu khám. Người bệnh có thể xem theo quyền tài khoản.');
            } finally {
              setBusy(false);
            }
          }}
        />
      )}
      {labForm && r && (
        <EditModal
          title="Thêm kết quả xét nghiệm"
          fields={[
            { name: 'title', label: 'Tên kết quả', required: true },
            {
              name: 'type',
              label: 'Loại tài liệu',
              options: ['Xét nghiệm', 'Chẩn đoán hình ảnh', 'Tài liệu khác'],
              required: true,
            },
            { name: 'description', label: 'Ghi chú kết quả', type: 'textarea' },
          ]}
          onClose={() => setLabForm(false)}
          onSave={upload}
        >
          <label className="field-space">
            Tệp kết quả (PDF/PNG/JPG, tối đa 2MB)
            <input
              type="file"
              accept=".pdf,.png,.jpg,.jpeg"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            />
          </label>
        </EditModal>
      )}
      <span className="sr-only">{busy ? 'Đang lưu' : ''}</span>
    </>
  );
}
