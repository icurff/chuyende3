import { useEffect, useRef } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Activity,
  ArrowUpRight,
  CalendarDays,
  ChevronRight,
  ClipboardList,
  FlaskConical,
  Heart,
  LayoutDashboard,
  RotateCcw,
  Search,
  ShieldCheck,
  Stethoscope,
  X,
} from 'lucide-react';
import { useDemo } from '../data/DemoProvider';
export function Shell() {
  const location = useLocation(),
    navigate = useNavigate();
  const staff = location.pathname.startsWith('/tiep-nhan');
  const { db, error, reset, reload } = useDemo();
  const dialog = useRef<HTMLDialogElement>(null);
  const previousSession = useRef(db?.sessionId);
  useEffect(() => {
    if (previousSession.current && db && previousSession.current !== db.sessionId) {
      navigate('/dat-lich');
    }
    previousSession.current = db?.sessionId;
  }, [db?.sessionId, db, navigate]);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  return (
    <div className="app">
      <aside className="sidebar">
        <Link className="brand" to="/dat-lich">
          <span className="brand-mark">
            <Activity size={25} />
          </span>
          <span>
            An Tâm<small>HEALTHCARE PORTAL</small>
          </span>
        </Link>
        <div className="workspace-label">KHÔNG GIAN LÀM VIỆC</div>
        <nav aria-label="Điều hướng chính">
          <NavLink
            to="/dat-lich"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            <CalendarDays size={19} />
            Đặt lịch khám
            <ChevronRight size={15} />
          </NavLink>
          <NavLink
            to="/tra-cuu"
            className={({ isActive }) =>
              isActive || location.pathname.startsWith('/yeu-cau/') ? 'nav-link active' : 'nav-link'
            }
          >
            <Search size={19} />
            Tra cứu yêu cầu
          </NavLink>
          <div className="nav-divider" />
          <NavLink
            to="/tiep-nhan"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            <ClipboardList size={19} />
            Bàn tiếp nhận
          </NavLink>
        </nav>
        <div className="sidebar-note">
          <span className="icon-tile">
            <Heart size={20} />
          </span>
          <h3>
            Một lịch hẹn rõ ràng.
            <br />
            Một trải nghiệm an tâm.
          </h3>
          <p>Gửi yêu cầu, theo dõi phản hồi và xác nhận thời gian khám.</p>
          <Link to="/tra-cuu">
            Theo dõi yêu cầu <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="sidebar-footer">
          <FlaskConical size={16} />
          <span>
            Concept học phần<small>Chỉ dùng dữ liệu giả</small>
          </span>
        </div>
      </aside>
      <div className="workspace">
        <header className="topbar">
          <div className="breadcrumb">
            <LayoutDashboard size={16} />
            <span>Healthcare Portal</span>
            <ChevronRight size={14} />
            <strong>{staff ? 'Tiếp nhận' : 'Người đặt lịch'}</strong>
          </div>
          <div className="top-actions">
            <span className="demo-pill">
              <i />
              DEMO
            </span>
            <div className="role-switch" aria-label="Chuyển vai trò trình diễn">
              <Link className={!staff ? 'selected' : ''} to="/dat-lich">
                Người đặt
              </Link>
              <Link className={staff ? 'selected' : ''} to="/tiep-nhan">
                Lễ tân
              </Link>
            </div>
            <span className="user-avatar">{staff ? 'LT' : 'ND'}</span>
          </div>
        </header>
        <div className="demo-banner">
          <FlaskConical size={15} />
          <span>
            Bản concept tương tác · dữ liệu mô phỏng trên trình duyệt · chưa kết nối phòng khám
          </span>
          <button onClick={() => dialog.current?.showModal()}>
            <RotateCcw size={13} />
            Đặt lại demo
          </button>
        </div>
        <main id="main-content" key={db?.sessionId ?? 'error'}>
          {error ? (
            <section className="card empty">
              <h1>Không thể mở dữ liệu demo</h1>
              <p className="error" role="alert">
                {error}
              </p>
              <div className="inline-actions">
                <button className="button secondary" onClick={reload}>
                  Đọc lại dữ liệu
                </button>
                <button className="button" onClick={() => dialog.current?.showModal()}>
                  Khôi phục mẫu
                </button>
              </div>
            </section>
          ) : (
            <Outlet />
          )}
        </main>
        <footer className="page-footer">
          <span>
            <Stethoscope size={14} />
            An Tâm · Demo Quản lý dự án Agile/Scrum
          </span>
          <span>
            <ShieldCheck size={14} />
            Không nhập thông tin sức khỏe thật
          </span>
        </footer>
      </div>
      <dialog ref={dialog} className="reset-dialog">
        <div className="dialog-heading">
          <h2>Đặt lại dữ liệu demo?</h2>
          <button className="icon-button" aria-label="Đóng" onClick={() => dialog.current?.close()}>
            <X size={20} />
          </button>
        </div>
        <p>
          Các yêu cầu và thay đổi trên trình duyệt này sẽ được thay bằng dữ liệu mẫu. Thao tác này
          chỉ dành cho bản demo.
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
              navigate('/dat-lich');
            }}
          >
            Đặt lại dữ liệu mẫu
          </button>
        </div>
      </dialog>
    </div>
  );
}
