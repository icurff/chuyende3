import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  CalendarDays,
  ClipboardList,
  FileHeart,
  MessageCircle,
  QrCode,
  Stethoscope,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { usePortal } from '../../data/PortalProvider';
import { Badge, QueueBadge } from '../../components/ui';
import { formatDate, groupOf } from '../../domain/model';
import { Heading, NoData, Section } from '../ui';
import { today, val } from '../types';
import { assignedDoctorIds, isMockBackend } from '../staffApi';
import { isFixture, reportSummary } from '../staffFilters';
import { UnlinkedDoctorNotice } from './Schedule';

type Stat = { label: string; value: number; hint: string; icon: LucideIcon; tone: string };
function StatGrid({ stats }: { stats: Stat[] }) {
  return (
    <div className="operational-stats">
      {stats.map((s) => (
        <section key={s.label} className="card" aria-label={s.label + ': ' + s.value}>
          <div>
            <span>{s.label}</span>
            <strong>{s.value.toString().padStart(2, '0')}</strong>
            <small className="muted stat-hint">{s.hint}</small>
          </div>
          <span className={'quick-icon ' + s.tone} aria-hidden="true">
            <s.icon size={24} />
          </span>
        </section>
      ))}
    </div>
  );
}

/** FE2-11 — Tổng quan theo vai trò, tính từ dữ liệu hiện hành (tự cập nhật khi realtime đổi). */
export function WorkOverview() {
  const { profile, db, entries, catalog } = usePortal();
  const doctor = profile?.role === 'doctor';
  const day = today();
  const mine = assignedDoctorIds(catalog, profile?.id);
  const records = (db?.requests ?? []).filter((r) => !doctor || mine.includes(r.doctorId));
  const ids = new Set(records.map((r) => r.id));
  const checkins = entries.filter((e) => e.kind === 'checkin' && ids.has(val(e, 'requestId')));
  const todayConfirmed = records.filter((r) => r.status === 'confirmed' && r.date === day);
  const todayCheckins = checkins.filter((e) => val(e, 'date') === day);
  const stats: Stat[] = doctor
    ? [
        {
          label: 'Lịch hôm nay',
          value: todayConfirmed.length,
          hint: 'Lịch đã chốt của bạn hôm nay',
          icon: CalendarDays,
          tone: 'blue',
        },
        {
          label: 'Đang chờ khám',
          value: todayCheckins.filter((e) => val(e, 'status') === 'waiting').length,
          hint: 'Đã tiếp đón, chưa gọi vào',
          icon: Users,
          tone: 'orange',
        },
        {
          label: 'Đang khám',
          value: todayCheckins.filter((e) => val(e, 'status') === 'examining').length,
          hint: 'Đã gọi vào, chưa lưu phiếu',
          icon: Stethoscope,
          tone: 'teal',
        },
        {
          label: 'Đã khám hôm nay',
          value: todayCheckins.filter((e) => val(e, 'status') === 'completed').length,
          hint: 'Đã lưu phiếu khám',
          icon: FileHeart,
          tone: 'purple',
        },
      ]
    : [
        {
          label: 'Yêu cầu cần xử lý',
          value: records.filter((r) => groupOf(r) === 'waiting').length,
          hint: 'Mới, đã đồng ý hoặc từ chối giờ mới',
          icon: ClipboardList,
          tone: 'blue',
        },
        {
          label: 'Chờ người đặt',
          value: records.filter((r) => groupOf(r) === 'reply').length,
          hint: 'Đã gửi đề nghị giờ khác',
          icon: MessageCircle,
          tone: 'purple',
        },
        {
          label: 'Lịch hôm nay',
          value: todayConfirmed.length,
          hint: 'Lịch đã chốt cho ngày ' + formatDate(day),
          icon: CalendarDays,
          tone: 'teal',
        },
        {
          label: 'Chưa tiếp đón',
          value: todayConfirmed.filter((r) => !checkins.some((e) => val(e, 'requestId') === r.id))
            .length,
          hint: 'Lịch hôm nay chưa đến quầy',
          icon: Users,
          tone: 'orange',
        },
      ];
  const list = doctor
    ? todayConfirmed.sort((a, b) => (a.confirmedTime ?? '').localeCompare(b.confirmedTime ?? ''))
    : records
        .filter((r) => groupOf(r) === 'waiting')
        .sort((a, b) => a.date.localeCompare(b.date))
        .slice(0, 6);
  const fixtures = records.filter(isFixture).length;
  return (
    <>
      <Heading
        overline={doctor ? 'KHÔNG GIAN BÁC SĨ' : 'ĐIỀU PHỐI CHĂM SÓC'}
        title={doctor ? 'Một ngày chăm sóc bắt đầu từ đây' : 'Tổng quan hoạt động phòng khám'}
        description={
          'Số liệu tính trực tiếp từ lịch hẹn và tiếp đón hiện hành · ' + formatDate(day)
        }
        action={
          <Link className="button" to={doctor ? '/chuyen-mon/lich-kham' : '/quan-ly/tiep-don'}>
            {doctor ? <CalendarDays size={17} /> : <QrCode size={17} />}{' '}
            {doctor ? 'Xem lịch khám' : 'Mở quầy tiếp đón'}
          </Link>
        }
      />
      {doctor && !mine.length && <UnlinkedDoctorNotice />}
      <StatGrid stats={stats} />
      <div className="portal-two-column">
        <Section
          title={doctor ? 'Lịch khám hôm nay' : 'Yêu cầu cần xử lý'}
          to={doctor ? '/chuyen-mon/lich-kham' : '/quan-ly/lich-hen?trang-thai=waiting'}
        >
          <div className="card work-request-list">
            {list.map((r) => {
              const q = checkins.find((e) => val(e, 'requestId') === r.id);
              return (
                <Link
                  key={r.id}
                  to={doctor ? '/chuyen-mon/ho-so?request=' + r.id : '/quan-ly/lich-hen/' + r.id}
                >
                  <span className="user-avatar" aria-hidden="true">
                    {r.patientName.slice(0, 2).toUpperCase()}
                  </span>
                  <div>
                    <strong>{r.patientName}</strong>
                    <small>
                      {formatDate(r.date)} · {r.confirmedTime ?? r.requestedTime} · {r.id}
                    </small>
                  </div>
                  {q ? <QueueBadge status={val(q, 'status')} /> : <Badge status={r.status} />}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              );
            })}
            {!list.length && (
              <NoData
                title={doctor ? 'Không có lịch khám hôm nay' : 'Không có yêu cầu cần xử lý'}
              />
            )}
          </div>
        </Section>
        <Section title="Truy cập nhanh">
          <div className="card action-list">
            {(doctor
              ? ([
                  ['/chuyen-mon/ho-so', 'Lưu phiếu khám & đơn thuốc', FileHeart],
                  ['/chuyen-mon/benh-nhan', 'Xem người bệnh được phân công', Users],
                  ['/tin-nhan', 'Trao đổi với người bệnh', MessageCircle],
                ] as const)
              : ([
                  ['/quan-ly/lich-hen', 'Xử lý yêu cầu đặt lịch', ClipboardList],
                  ['/quan-ly/lich-kham', 'Kiểm tra lịch bác sĩ', CalendarDays],
                  ['/quan-ly/tiep-don', 'Tiếp đón bằng mã QR', QrCode],
                  ...(profile?.role === 'admin'
                    ? ([['/quan-ly/thong-ke', 'Báo cáo & thống kê', BarChart3]] as const)
                    : []),
                ] as const)
            ).map(([to, label, Icon]) => (
              <Link to={to} key={to}>
                <Icon size={19} aria-hidden="true" />
                {label}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </Section>
      </div>
      <p className="muted small">
        Số đếm từ dữ liệu hệ thống trong phạm vi vai trò; không phải số liệu khảo sát hay đánh giá
        hiệu quả y tế.
        {fixtures > 0 &&
          ` Bao gồm ${fixtures} yêu cầu mẫu khởi tạo (dữ liệu phát triển, không phải người dùng thật).`}
      </p>
    </>
  );
}

/** FE2-11 — Báo cáo có định nghĩa rõ, khoảng ngày và loại dữ liệu mẫu. */
export function Analytics() {
  const { db, catalog, entries, isCloud } = usePortal(),
    [from, setFrom] = useState(''),
    [to, setTo] = useState(''),
    [excludeFixtures, setExclude] = useState(true);
  const s = reportSummary(
    db?.requests ?? [],
    entries
      .filter((e) => e.kind === 'checkin' || e.kind === 'record')
      .map((e) => ({ kind: e.kind, requestId: val(e, 'requestId') })),
    { from, to, excludeFixtures },
  );
  const doctorRows = [...s.byDoctor.entries()]
    .map(([id, row]) => ({
      id,
      name: val(
        catalog.find((c) => c.id === id),
        'name',
        id,
      ),
      ...row,
    }))
    .sort((a, b) => b.total - a.total);
  const stats: Stat[] = [
    {
      label: 'Tổng yêu cầu',
      value: s.total,
      hint: 'Mọi trạng thái, kể cả đã hủy',
      icon: ClipboardList,
      tone: 'blue',
    },
    {
      label: 'Đã xác nhận',
      value: s.byStatus.confirmed,
      hint: 'Trạng thái hiện tại là đã chốt',
      icon: CalendarDays,
      tone: 'teal',
    },
    {
      label: 'Đã tiếp đón',
      value: s.checkedIn,
      hint: 'Yêu cầu có lượt check-in',
      icon: Users,
      tone: 'orange',
    },
    {
      label: 'Có phiếu khám',
      value: s.records,
      hint: 'Yêu cầu đã lưu phiếu khám',
      icon: FileHeart,
      tone: 'purple',
    },
  ];
  const statusRows = [
    ['Chờ xử lý', s.byStatus.waiting, '#8b642a'],
    ['Chờ người đặt', s.byStatus.reply, '#7160a2'],
    ['Đã xác nhận', s.byStatus.confirmed, '#008579'],
    ['Đã hủy', s.byStatus.cancelled, '#94a3b8'],
  ] as const;
  return (
    <>
      <Heading
        overline="THEO DÕI HOẠT ĐỘNG"
        title="Báo cáo & thống kê"
        description="Tổng hợp từ dữ liệu đang có. Không suy ra hiệu quả điều trị hoặc doanh thu từ phí tham khảo."
      />
      <div className="card calendar-toolbar">
        <label>
          Ngày khám từ
          <input
            type="date"
            value={from}
            max={to || undefined}
            onChange={(e) => setFrom(e.target.value)}
          />
        </label>
        <label>
          đến
          <input
            type="date"
            value={to}
            min={from || undefined}
            onChange={(e) => setTo(e.target.value)}
          />
        </label>
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={excludeFixtures}
            onChange={(e) => setExclude(e.target.checked)}
          />
          Loại {s.fixtures} yêu cầu mẫu khởi tạo
        </label>
      </div>
      <StatGrid stats={stats} />
      {s.total ? (
        <>
          <Section title="Phân bố trạng thái hiện tại">
            <div className="card distribution-chart">
              {statusRows.map(([label, count, color]) => (
                <div className="bar-row" key={label}>
                  <span>{label}</span>
                  <div aria-hidden="true">
                    <i style={{ width: (count / s.total) * 100 + '%', background: color }} />
                  </div>
                  <strong>{count}</strong>
                </div>
              ))}
            </div>
          </Section>
          <Section title="Yêu cầu theo bác sĩ">
            <div className="card table-scroll">
              <table className="report-table">
                <thead>
                  <tr>
                    <th>Bác sĩ</th>
                    <th>Tổng</th>
                    <th>Đã xác nhận</th>
                    <th>Đã hủy</th>
                  </tr>
                </thead>
                <tbody>
                  {doctorRows.map((d) => (
                    <tr key={d.id}>
                      <td>{d.name}</td>
                      <td>{d.total}</td>
                      <td>{d.confirmed}</td>
                      <td>{d.cancelled}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>
        </>
      ) : (
        <NoData title="Không có yêu cầu trong khoảng đã chọn">
          Đổi khoảng ngày hoặc bỏ lọc dữ liệu mẫu để xem số liệu.
        </NoData>
      )}
      <div className="info-panel">
        <p>
          <strong>Định nghĩa:</strong> lọc theo ngày khám của yêu cầu; trạng thái là trạng thái hiện
          tại; tiếp đón/phiếu khám đếm số yêu cầu có bản ghi tương ứng (không đếm trùng).
        </p>
        <p>
          Chưa có cổng thanh toán và giao dịch thu tiền được xác thực nên không hiển thị doanh thu;
          phí tham khảo trong danh mục không phải doanh thu.
          {!isCloud || isMockBackend
            ? ' Đang dùng dữ liệu phát triển cục bộ — không phải hoạt động phòng khám thực tế.'
            : ''}
        </p>
      </div>
    </>
  );
}
