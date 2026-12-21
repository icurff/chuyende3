import { Suspense, useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, NavLink, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Activity,
  Bell,
  Building2,
  CalendarDays,
  CalendarRange,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  FileHeart,
  FlaskConical,
  HeartHandshake,
  Home,
  LayoutDashboard,
  LifeBuoy,
  LogOut,
  Menu,
  MessageCircle,
  Pill,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
  Wifi,
  X,
  BarChart3,
  Star,
  Layers,
} from 'lucide-react';
import { usePortal } from '../data/PortalProvider';
import { roleLabels, val, type Role } from '../portal/types';
import { Notice } from '../portal/ui';
export function Shell() {
  const { profile, isCloud, connection, error, loading, reload, signOut, reset, db, entries } =
      usePortal(),
    location = useLocation(),
    navigate = useNavigate();
  const [menu, setMenu] = useState(false),
    [query, setQuery] = useState(''),
    [actionError, setActionError] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);
  const role = profile?.role ?? 'patient',
    staff = role !== 'patient';
  const patientLinks = [
    ['/tong-quan', 'Tổng quan', Home],
    ['/bac-si', 'Đội ngũ bác sĩ', Stethoscope],
    ['/co-so-y-te', 'Cơ sở y tế', Building2],
    ['/dich-vu', 'Dịch vụ khám', Layers],
    ['/dat-lich', 'Đặt lịch khám', CalendarDays],
    ['/lich-hen', 'Lịch hẹn của tôi', CalendarRange],
    ['/ho-so-y-te', 'Hồ sơ sức khỏe', FileHeart],
    ['/ket-qua', 'Kết quả xét nghiệm', FlaskConical],
    ['/gia-dinh', 'Hồ sơ gia đình', Users],
    ['/tu-thuoc', 'Tủ thuốc', Pill],
    ['/tin-nhan', 'Tin nhắn', MessageCircle],
  ] as const;
  const staffLinks =
    role === 'doctor'
      ? ([
          ['/chuyen-mon', 'Tổng quan', LayoutDashboard],
          ['/chuyen-mon/lich-kham', 'Lịch khám', CalendarRange],
          ['/chuyen-mon/benh-nhan', 'Người bệnh', Users],
          ['/chuyen-mon/ho-so', 'Hồ sơ & đơn thuốc', FileHeart],
          ['/tin-nhan', 'Tin nhắn', MessageCircle],
        ] as const)
      : ([
          ['/quan-ly', 'Tổng quan', LayoutDashboard],
          ['/quan-ly/lich-hen', 'Yêu cầu đặt lịch', ClipboardList],
          ['/quan-ly/lich-kham', 'Lịch làm việc', CalendarRange],
          ['/quan-ly/tiep-don', 'Tiếp đón & hàng chờ', Users],
          ['/quan-ly/benh-nhan', 'Người bệnh', FileHeart],
          ...(role === 'admin'
            ? ([
                ['/quan-ly/bac-si', 'Quản lý bác sĩ', Stethoscope],
                ['/quan-ly/dich-vu', 'Dịch vụ khám', Layers],
                ['/quan-ly/co-so', 'Cơ sở y tế', Building2],
                ['/quan-ly/danh-gia', 'Duyệt đánh giá', Star],
                ['/quan-ly/thong-ke', 'Báo cáo', BarChart3],
                ['/quan-ly/tai-khoan', 'Tài khoản & quyền', ShieldCheck],
              ] as const)
            : []),
        ] as const);
  const links = staff ? staffLinks : patientLinks;
  const readAt = val(
    entries.find((e) => e.kind === 'preference' && val(e, 'key') === 'notificationsReadAt'),
    'at',
  );
  const unread =
    profile && profile.metadata.notifications !== false
      ? (db?.requests ?? []).reduce(
          (count, r) => count + r.events.filter((e) => e.at > readAt).length,
          0,
        )
      : 0;
  useEffect(() => {
    setMenu(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);
  useEffect(() => {
    if (!menu) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenu(false);
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [menu]);
  const searchTarget =
    role === 'doctor'
      ? '/chuyen-mon/benh-nhan?q='
      : role === 'reception' || role === 'admin'
        ? '/quan-ly/lich-hen?q='
        : '/bac-si?q=';
  const searchLabel = staff ? 'Tìm mã yêu cầu, tên người khám…' : 'Tìm bác sĩ, chuyên khoa…';
  const search = (e: FormEvent) => {
    e.preventDefault();
    navigate(searchTarget + encodeURIComponent(query.trim()));
    setQuery('');
  };
  return (
    <div
      className={'app portal-app ' + (!staff ? 'patient-view ' : '') + (menu ? 'menu-open' : '')}
    >
      <button className="menu-backdrop" aria-label="Đóng menu" onClick={() => setMenu(false)} />
      <aside className="sidebar">
        <Link className="brand" to={homeFor(role)}>
          <span className="brand-mark">
            <Activity size={27} />
          </span>
          <span>
            An Tâm<span className="brand-plus">+</span>
            <small>HEALTHCARE PORTAL</small>
          </span>
        </Link>
        <div className="workspace-label">
          {staff ? 'KHÔNG GIAN CHUYÊN MÔN' : 'CHĂM SÓC SỨC KHỎE'}
        </div>
        <nav aria-label="Điều hướng chính">
          {links.map(([to, label, Icon]) => (
            <NavLink
              end={['/tong-quan', '/quan-ly', '/chuyen-mon'].includes(to)}
              key={to}
              to={to}
              className={({ isActive }) => 'nav-link ' + (isActive ? 'active' : '')}
            >
              <Icon size={19} />
              <span>{label}</span>
              {to === '/lich-hen' && db && (
                <small>{db.requests.filter((r) => r.status !== 'cancelled').length}</small>
              )}
            </NavLink>
          ))}
        </nav>
        {!staff && (
          <Link to="/tro-ly" className="assistant-promo">
            <span>
              <Sparkles size={19} />
              Góc hỗ trợ sức khỏe
            </span>
            <p>Tìm đúng dịch vụ và chuẩn bị cho lịch khám.</p>
            <strong>
              Khám phá <ChevronRight size={14} />
            </strong>
          </Link>
        )}
        <div className="sidebar-bottom">
          <NavLink to="/cai-dat" className="nav-link">
            <Settings size={18} />
            <span>Cài đặt</span>
          </NavLink>
          <NavLink to="/ho-tro" className="nav-link">
            <LifeBuoy size={18} />
            <span>Trung tâm trợ giúp</span>
          </NavLink>
          <span className="sidebar-copyright">An Tâm Healthcare · 2026</span>
        </div>
      </aside>
      <div className="workspace">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="mobile-menu icon-button"
              onClick={() => setMenu(!menu)}
              aria-label={menu ? 'Đóng menu' : 'Mở menu'}
              aria-expanded={menu}
            >
              {menu ? <X /> : <Menu />}
            </button>
            <div className="breadcrumb">
              <HeartHandshake size={17} />
              <span>Chăm sóc trọn vẹn</span>
              <ChevronRight size={13} />
              <strong>{roleLabels[role]}</strong>
            </div>
          </div>
          <form className="global-search" onSubmit={search}>
            <Search size={17} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchLabel}
              aria-label={searchLabel}
            />
          </form>
          <div className="top-actions">
            <Link
              className="notification-bell"
              to="/thong-bao"
              aria-label={unread > 0 ? 'Thông báo, ' + unread + ' chưa đọc' : 'Thông báo'}
            >
              <Bell size={20} />
              {unread > 0 && <i aria-hidden="true" />}
            </Link>
            <span className="top-separator" />
            {profile ? (
              <Link className="profile-link" to="/tai-khoan">
                <span className="user-avatar">
                  {profile.displayName.split(' ').at(-1)?.slice(0, 2).toUpperCase()}
                </span>
                <span>
                  <strong>{profile.displayName}</strong>
                  <small>{roleLabels[role]}</small>
                </span>
                <ChevronDown size={14} />
              </Link>
            ) : (
              <Link className="button" to="/dang-nhap">
                Đăng nhập
              </Link>
            )}
          </div>
        </header>
        {!isCloud && (
          <div className="development-notice">
            <span>
              <Wifi size={14} />
              Chưa kết nối Supabase · dữ liệu phát triển cục bộ
            </span>
            <Link to="/cai-dat">
              Thiết lập kết nối <ChevronRight size={13} />
            </Link>
          </div>
        )}
        <main id="main-content">
          {loading ? (
            <section className="card loading-state">
              <span className="loading-spinner" />
              <h1>Đang tải không gian chăm sóc…</h1>
            </section>
          ) : error ? (
            <section className="card empty">
              <h1>Không thể tải dữ liệu</h1>
              <Notice error>{error}</Notice>
              <div className="inline-actions">
                <button className="button" onClick={() => void reload()}>
                  Thử tải lại
                </button>
                {!isCloud && (
                  <button className="button secondary" onClick={() => dialog.current?.showModal()}>
                    Khôi phục dữ liệu phát triển
                  </button>
                )}
              </div>
            </section>
          ) : (
            <Suspense
              fallback={
                <section className="loading-state">
                  <span className="loading-spinner" />
                </section>
              }
            >
              <Outlet />
            </Suspense>
          )}
          <Notice error>{actionError}</Notice>
        </main>
        <footer className="page-footer">
          <span>
            <ShieldCheck size={14} />
            An Tâm · Kết nối hành trình chăm sóc sức khỏe
          </span>
          <span className={'connection-status ' + connection}>
            <i />
            {isCloud
              ? connection === 'live'
                ? 'Đã kết nối realtime'
                : connection === 'connecting'
                  ? 'Đang kết nối'
                  : connection === 'error'
                    ? 'Kết nối cần kiểm tra'
                    : 'Mất kết nối'
              : 'Dữ liệu cục bộ'}
          </span>
        </footer>
      </div>
      <dialog ref={dialog} className="reset-dialog">
        <h2>Khôi phục dữ liệu phát triển?</h2>
        <p>
          Chỉ dữ liệu cục bộ của ứng dụng sẽ được thay bằng mẫu. Thao tác không áp dụng cho
          Supabase.
        </p>
        <div className="inline-actions">
          <button className="button secondary" onClick={() => dialog.current?.close()}>
            Giữ dữ liệu
          </button>
          <button
            className="button"
            onClick={() => {
              reset();
              dialog.current?.close();
              navigate('/tong-quan');
            }}
          >
            Khôi phục
          </button>
        </div>
      </dialog>
      <span className="sr-only" aria-live="polite">
        {connection}
      </span>
      {profile && (
        <button
          className="logout-access"
          onClick={() => {
            void signOut()
              .then(() => navigate('/dang-nhap'))
              .catch((err) => setActionError(String(err)));
          }}
          aria-label="Đăng xuất"
        >
          <LogOut size={14} />
        </button>
      )}
    </div>
  );
}
/** Trang chủ theo vai trò — dùng cho logo, 404 và trang không có quyền. */
export function homeFor(role?: Role) {
  return role === 'doctor'
    ? '/chuyen-mon'
    : role === 'admin' || role === 'reception'
      ? '/quan-ly'
      : '/tong-quan';
}
/**
 * Guard giao diện: chỉ ẩn/chặn điều hướng cho đúng vai trò.
 * KHÔNG thay thế kiểm tra quyền ở server (RLS/RPC) — dữ liệu vẫn phải bị từ chối tại database.
 */
export function Access({ roles }: { roles?: Role[] }) {
  const { profile, isCloud, loading } = usePortal();
  const location = useLocation();
  if (loading) return null;
  if (!profile && isCloud)
    return (
      <Navigate
        to={
          '/dang-nhap?next=' +
          encodeURIComponent(location.pathname + location.search + location.hash)
        }
        replace
      />
    );
  if (roles && profile && !roles.includes(profile.role))
    return (
      <section className="card empty" role="alert">
        <ShieldCheck size={32} aria-hidden="true" />
        <h1>Không có quyền truy cập</h1>
        <p>
          Trang này dành cho {roles.map((r) => roleLabels[r]).join(', ')}. Tài khoản hiện tại có vai
          trò {roleLabels[profile.role]}.
        </p>
        <Link className="button" to={homeFor(profile.role)}>
          Về trang làm việc của tôi
        </Link>
      </section>
    );
  return <Outlet />;
}
export function NotFound() {
  const { profile } = usePortal();
  const location = useLocation();
  return (
    <section className="card empty">
      <Search size={32} aria-hidden="true" />
      <h1>Không tìm thấy trang</h1>
      <p>
        Đường dẫn <code>{location.pathname}</code> không tồn tại hoặc đã được đổi.
      </p>
      <Link className="button" to={homeFor(profile?.role)}>
        Về trang làm việc của tôi
      </Link>
    </section>
  );
}
