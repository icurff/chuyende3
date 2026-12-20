import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Check,
  Database,
  FileHeart,
  KeyRound,
  LogOut,
  Save,
  Settings2,
  ShieldCheck,
  Users,
  Wifi,
} from 'lucide-react';
import { usePortal } from '../data/PortalProvider';
import { Heading, Notice } from './ui';
import { roleLabels, today, type Role } from './types';
export function Account() {
  const { profile, updateProfile, signOut, isCloud } = usePortal(),
    navigate = useNavigate(),
    [name, setName] = useState(profile?.displayName ?? ''),
    [phone, setPhone] = useState(profile?.phone ?? ''),
    [birth, setBirth] = useState(String(profile?.metadata.birthDate ?? '')),
    [gender, setGender] = useState(String(profile?.metadata.gender ?? '')),
    [address, setAddress] = useState(String(profile?.metadata.address ?? '')),
    [error, setError] = useState(''),
    [message, setMessage] = useState(''),
    [busy, setBusy] = useState(false);
  return (
    <>
      <Heading
        overline="KHÔNG GIAN CÁ NHÂN"
        title="Tài khoản của tôi"
        description="Cập nhật thông tin liên hệ và tùy chọn tài khoản."
      />
      <div className="account-layout">
        <aside className="card account-card">
          <span className="account-avatar">
            {profile?.displayName.split(' ').at(-1)?.slice(0, 2).toUpperCase() ?? 'AT'}
          </span>
          <h2>{profile?.displayName ?? 'Khách'}</h2>
          <p>{profile?.email || 'Tài khoản phát triển cục bộ'}</p>
          <span className="soft-tag">{roleLabels[profile?.role ?? 'patient']}</span>
          <hr />
          {profile?.role === 'patient' && (
            <>
              <Link to="/gia-dinh">
                <Users size={17} />
                Hồ sơ gia đình
              </Link>
              <Link to="/ho-so-y-te">
                <FileHeart size={17} />
                Hồ sơ sức khỏe
              </Link>
            </>
          )}
          <Link to="/quen-mat-khau">
            <KeyRound size={17} />
            Đổi/khôi phục mật khẩu
          </Link>
          <button
            className="text-button danger"
            onClick={() => {
              void signOut()
                .then(() => navigate('/dang-nhap'))
                .catch((err) => setError(String(err)));
            }}
          >
            <LogOut size={17} />
            {isCloud ? 'Đăng xuất' : 'Về màn đăng nhập'}
          </button>
        </aside>
        <form
          className="card account-form"
          onSubmit={async (e) => {
            e.preventDefault();
            setBusy(true);
            setError('');
            try {
              if (!name.trim()) throw Error('Vui lòng nhập họ và tên.');
              if (birth && birth > today()) throw Error('Ngày sinh không được ở tương lai.');
              await updateProfile({
                displayName: name.trim(),
                phone: phone.trim(),
                metadata: {
                  ...profile?.metadata,
                  birthDate: birth,
                  gender,
                  address: address.trim(),
                },
              });
              setMessage('Đã cập nhật thông tin tài khoản.');
            } catch (err) {
              setError(String(err));
            } finally {
              setBusy(false);
            }
          }}
        >
          <h2>Thông tin cá nhân</h2>
          <div className="form-grid">
            <label>
              Họ và tên
              <input required value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <label>
              Số liên hệ
              <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </label>
            <label>
              Email
              <input
                type="email"
                value={profile?.email ?? ''}
                disabled
                placeholder="Chưa có email trong chế độ cục bộ"
              />
            </label>
            <label>
              Ngày sinh
              <input
                type="date"
                max={today()}
                value={birth}
                onChange={(e) => setBirth(e.target.value)}
              />
            </label>
            <label>
              Giới tính
              <select value={gender} onChange={(e) => setGender(e.target.value)}>
                <option value="">Chưa cập nhật</option>
                <option>Nam</option>
                <option>Nữ</option>
                <option>Khác</option>
              </select>
            </label>
            <label>
              Địa chỉ
              <input value={address} onChange={(e) => setAddress(e.target.value)} />
            </label>
          </div>
          <Notice error>{error}</Notice>
          <Notice>{message}</Notice>
          <div className="inline-actions">
            <button className="button" disabled={busy}>
              <Save size={16} />
              {busy ? 'Đang lưu…' : 'Lưu thông tin'}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
export function Settings() {
  const { profile, isCloud, connection, switchRole, updateProfile } = usePortal(),
    navigate = useNavigate(),
    [message, setMessage] = useState(''),
    [error, setError] = useState('');
  const notify = profile?.metadata.notifications !== false;
  return (
    <>
      <Heading
        overline="THIẾT LẬP KHÔNG GIAN CỦA BẠN"
        title="Cài đặt"
        description="Quản lý tùy chọn hiển thị, tài khoản và kết nối dữ liệu."
      />
      <div className="settings-layout">
        <section className="card">
          <div className="section-title">
            <h2>
              <Settings2 size={19} />
              Tùy chọn tài khoản
            </h2>
          </div>
          <div className="settings-row">
            <div>
              <strong>Thông báo trong ứng dụng</strong>
              <p>Ghi nhớ tùy chọn nhận cập nhật giao diện; chưa gửi push/email ngoài ứng dụng.</p>
            </div>
            <button
              className={'toggle ' + (notify ? 'on' : '')}
              role="switch"
              aria-checked={notify}
              aria-label="Thông báo trong ứng dụng"
              onClick={() => {
                void updateProfile({ metadata: { ...profile?.metadata, notifications: !notify } })
                  .then(() => setMessage('Đã lưu tùy chọn.'))
                  .catch((err) => setError(String(err)));
              }}
            >
              <span />
            </button>
          </div>
          <div className="settings-row">
            <div>
              <strong>Ngôn ngữ</strong>
              <p>Tiếng Việt</p>
            </div>
            <span className="soft-tag">VI</span>
          </div>
          <div className="settings-row">
            <div>
              <strong>Bảo vệ tài khoản</strong>
              <p>Đổi mật khẩu qua Supabase Auth và email đã đăng ký.</p>
            </div>
            <Link className="text-link" to="/quen-mat-khau">
              Khôi phục mật khẩu →
            </Link>
          </div>
          <Notice error>{error}</Notice>
          <Notice>{message}</Notice>
        </section>
        <section className="card connection-card">
          <span className="quick-icon blue">
            <Database size={25} />
          </span>
          <h2>Kết nối Supabase</h2>
          <p className={'connection-status ' + connection}>
            <i />
            {isCloud
              ? connection === 'live'
                ? 'Đã kết nối realtime'
                : connection === 'connecting'
                  ? 'Đang kết nối'
                  : 'Kết nối cần kiểm tra'
              : 'Chưa cấu hình project'}
          </p>
          <p>
            {isCloud
              ? 'Dữ liệu được đọc và cập nhật theo quyền tài khoản. Khi mất kết nối, hãy tải lại trước khi tiếp tục thao tác.'
              : 'Tạo project Supabase của nhóm, áp dụng migration trong supabase/migrations rồi khai báo URL và publishable key trong apps/web/.env.local. Hiện thay đổi chỉ lưu cục bộ.'}
          </p>
          <ol>
            <li>Tạo project và cấu hình Supabase Auth.</li>
            <li>Chạy migration, seed danh mục và cấp vai trò cho thành viên.</li>
            <li>Bật Realtime theo hướng dẫn; cấu hình URL/key và khởi động lại Vite.</li>
            <li>Thử sửa trên hai tài khoản, hai trình duyệt để xác nhận quyền và đồng bộ.</li>
          </ol>
          <div className="info-panel">
            <ShieldCheck size={18} />
            Chỉ dùng publishable/anon key ở frontend. Không đưa service_role key hoặc mật khẩu
            database vào Vite.
          </div>
        </section>
        {!isCloud && (
          <section className="card development-tools">
            <h2>
              <Wifi size={19} />
              Xem giao diện theo vai trò
            </h2>
            <p>
              Công cụ phát triển khi chưa có Supabase. Đổi vai trò tại đây chỉ thay giao diện và dữ
              liệu cục bộ; không tạo quyền đăng nhập thật.
            </p>
            <label>
              Vai trò xem trước
              <select
                aria-label="Vai trò xem trước"
                value={profile?.role ?? 'patient'}
                onChange={(e) => {
                  const role = e.target.value as Role;
                  switchRole(role);
                  navigate(
                    role === 'patient'
                      ? '/tong-quan'
                      : role === 'doctor'
                        ? '/chuyen-mon'
                        : '/quan-ly',
                  );
                }}
              >
                {Object.entries(roleLabels).map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
          </section>
        )}
      </div>
      <div className="info-panel">
        <Check size={18} />
        Mỗi người đăng nhập bằng tài khoản riêng khi dùng chung. Realtime không thay thế kiểm tra
        quyền hoặc xử lý xung đột dữ liệu.
      </div>
    </>
  );
}
