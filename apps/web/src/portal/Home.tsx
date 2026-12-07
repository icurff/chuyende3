import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  CalendarDays,
  ChevronRight,
  FileHeart,
  FlaskConical,
  Heart,
  Pill,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
} from 'lucide-react';
import { usePortal } from '../data/PortalProvider';
import { formatDate } from '../domain/model';
import { Heading, NoData, Section } from './ui';
import { DoctorCard } from './CatalogPages';
import { Badge } from '../components/ui';
import { today, val } from './types';
export function Home() {
  const { profile, db, entries, catalog } = usePortal();
  const activeDoctors = catalog.filter((c) => c.kind === 'doctor' && c.data.active !== false);
  const specialties = [...new Set(activeDoctors.map((c) => val(c, 'specialty')))];
  const upcoming = db?.requests.filter((r) => r.status !== 'cancelled' && r.date >= today()) ?? [];
  const next = [...upcoming].sort((a, b) =>
    (a.date + a.requestedTime).localeCompare(b.date + b.requestedTime),
  )[0];
  const quick = [
    ['Đặt lịch khám', 'Chọn bác sĩ phù hợp', CalendarDays, '/dat-lich', 'blue'],
    ['Hồ sơ sức khỏe', 'Theo dõi lần thăm khám', FileHeart, '/ho-so-y-te', 'teal'],
    ['Kết quả xét nghiệm', 'Xem tài liệu của bạn', FlaskConical, '/ket-qua', 'purple'],
    ['Hồ sơ gia đình', 'Chăm sóc người thân', Users, '/gia-dinh', 'orange'],
  ] as const;
  const first = profile?.displayName.split(' ').at(-1) ?? 'bạn';
  return (
    <>
      <Heading
        overline={new Intl.DateTimeFormat('vi-VN', { dateStyle: 'full' }).format(new Date())}
        title={'Chào ' + first + ', chúc bạn một ngày khỏe mạnh!'}
        description="Mọi bước chăm sóc, được kết nối trong một không gian."
      />
      <div className="home-top-grid">
        <section className="health-hero">
          <div>
            <span className="hero-kicker">
              <ShieldCheck size={14} />
              ĐỒNG HÀNH CÙNG SỨC KHỎE CỦA BẠN
            </span>
            <h2>
              Chủ động hôm nay.
              <br />
              An tâm mỗi ngày.
            </h2>
            <p>Chọn bác sĩ, theo dõi lịch hẹn và chăm sóc cả gia đình theo cách thuận tiện hơn.</p>
            <Link className="button hero-button" to="/dat-lich">
              Đặt lịch khám ngay <ArrowRight size={17} />
            </Link>
            <span className="hero-small">
              <Heart size={13} />
              Một nơi kết nối hành trình chăm sóc
            </span>
          </div>
          <div className="hero-illustration" aria-hidden="true">
            <div className="hero-orbit" />
            <svg viewBox="0 0 300 300">
              <rect x="60" y="68" width="174" height="214" rx="25" fill="white" opacity=".15" />
              <circle cx="146" cy="92" r="39" fill="#f2d5bf" />
              <path d="M106 87c-7-53 81-67 82 1l-18-16-39-5-21 28" fill="#194762" />
              <path d="M78 287v-86c0-46 28-65 67-65s68 19 68 65v86" fill="#edf7ff" />
              <path d="M122 138l24 33 23-33 12 149h-72z" fill="#3ca9be" />
              <path
                d="M118 141l-22 24 18 18-14 35 46-45m24-32l24 24-18 18 14 35-44-45"
                fill="white"
              />
              <path
                d="M110 162c-12 48 0 65 18 59m53-59c12 48 0 65-18 59"
                fill="none"
                stroke="#27758c"
                strokeWidth="5"
              />
              <circle cx="164" cy="221" r="8" fill="#26738b" />
              <rect
                x="65"
                y="212"
                width="63"
                height="72"
                rx="7"
                fill="#c8dce9"
                transform="rotate(-12 65 212)"
              />
              <path d="M80 232h28m-26 10h25m-23 10h16" stroke="white" strokeWidth="4" />
            </svg>
            <span className="hero-float hero-float-heart">
              <Activity size={24} />
            </span>
            <span className="hero-float hero-float-calendar">
              <CalendarDays size={22} />
            </span>
            <span className="hero-dot" />
          </div>
        </section>
        <section className="card next-appointment">
          <div className="section-title">
            <h2>Lịch hẹn sắp tới</h2>
            <CalendarDays size={18} />
          </div>
          {next ? (
            <>
              <Badge status={next.status} />
              <h3>
                {catalog.find((c) => c.id === next.doctorId)
                  ? val(
                      catalog.find((c) => c.id === next.doctorId),
                      'name',
                    )
                  : next.doctorId}
              </h3>
              <p className="muted">{next.patientName}</p>
              <div className="next-date">
                <span>
                  <strong>{next.date.slice(-2)}</strong>THÁNG {next.date.slice(5, 7)}
                </span>
                <div>
                  <strong>{next.confirmedTime ?? next.requestedTime}</strong>
                  <small>{formatDate(next.date)}</small>
                </div>
              </div>
              <Link className="button secondary full" to={'/lich-hen/' + next.id}>
                Xem chi tiết <ChevronRight size={15} />
              </Link>
            </>
          ) : (
            <NoData
              title="Bạn chưa có lịch hẹn"
              action={
                <Link className="button secondary" to="/dat-lich">
                  Đặt lịch mới
                </Link>
              }
            />
          )}
        </section>
      </div>
      <div className="quick-actions">
        {quick.map(([title, description, Icon, to, color]) => (
          <Link className="quick-action" key={to} to={to}>
            <span className={'quick-icon ' + color}>
              <Icon size={24} />
            </span>
            <div>
              <strong>{title}</strong>
              <small>{description}</small>
            </div>
            <ChevronRight size={16} />
          </Link>
        ))}
      </div>
      <Section title="Tìm khám theo chuyên khoa" to="/bac-si">
        {specialties.length ? (
          <div className="specialty-grid">
            {specialties.map((s, i) => (
              <Link to={'/bac-si?specialty=' + encodeURIComponent(s)} key={s}>
                <span className={['blue', 'teal', 'orange', 'purple'][i % 4]}>
                  {i % 3 === 0 ? (
                    <Heart size={23} />
                  ) : i % 3 === 1 ? (
                    <Activity size={23} />
                  ) : (
                    <Stethoscope size={23} />
                  )}
                </span>
                <strong>{s}</strong>
              </Link>
            ))}
          </div>
        ) : (
          <NoData title="Chưa có chuyên khoa đang nhận lịch" />
        )}
      </Section>
      <Section title="Bác sĩ đồng hành" to="/bac-si">
        {activeDoctors.length ? (
          <div className="physician-grid">
            {activeDoctors.slice(0, 3).map((d) => (
              <DoctorCard doctor={d} key={d.id} />
            ))}
          </div>
        ) : (
          <NoData title="Chưa có bác sĩ đang nhận lịch" />
        )}
      </Section>
      <div className="home-bottom-grid">
        <section className="family-highlight">
          <Users size={30} />
          <div>
            <span className="eyebrow">CHĂM SÓC CẢ GIA ĐÌNH</span>
            <h2>
              Người thân của bạn,
              <br />
              cũng được quan tâm.
            </h2>
            <p>
              Quản lý {entries.filter((e) => e.kind === 'family').length} hồ sơ gia đình trong cùng
              tài khoản.
            </p>
            <Link className="text-link" to="/gia-dinh">
              Xem hồ sơ gia đình <ArrowRight size={16} />
            </Link>
          </div>
        </section>
        <section className="medicine-highlight">
          <Pill size={29} />
          <div>
            <span className="eyebrow">THEO DÕI MỖI NGÀY</span>
            <h2>
              Một thói quen nhỏ.
              <br />
              Chăm sóc đều đặn hơn.
            </h2>
            <p>Xem tủ thuốc và ghi nhận lịch sử sử dụng theo đơn.</p>
            <Link className="text-link" to="/nhat-ky-thuoc">
              Mở nhật ký dùng thuốc <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </div>
      <Link className="assistant-wide" to="/tro-ly">
        <span className="quick-icon purple">
          <Sparkles size={27} />
        </span>
        <div>
          <h3>Cần một chút hướng dẫn?</h3>
          <p>Tìm hiểu quy trình đặt lịch, hồ sơ và cách chuẩn bị trước khi đến khám.</p>
        </div>
        <ArrowRight size={20} />
      </Link>
    </>
  );
}
