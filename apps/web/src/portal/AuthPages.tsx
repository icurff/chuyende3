import { useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Activity, ArrowRight, CheckCircle2, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Notice } from './ui';
export function AuthPage({ mode = 'login' }: { mode?: 'login' | 'register' | 'forgot' | 'reset' }) {
  const [params] = useSearchParams(),
    navigate = useNavigate(),
    [email, setEmail] = useState(''),
    [password, setPassword] = useState(''),
    [name, setName] = useState(''),
    [phone, setPhone] = useState(''),
    [visible, setVisible] = useState(false),
    [error, setError] = useState(''),
    [message, setMessage] = useState(''),
    [busy, setBusy] = useState(false),
    [agreed, setAgreed] = useState(false);
  const titles = {
    login: 'Chào mừng bạn trở lại',
    register: 'Bắt đầu hành trình chăm sóc',
    forgot: 'Bạn quên mật khẩu?',
    reset: 'Tạo mật khẩu mới',
  };
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    setError('');
    setMessage('');
    if (mode === 'register' && !name.trim()) {
      setError('Vui lòng nhập họ và tên.');
      return;
    }
    if (mode === 'register' && !phone.trim()) {
      setError('Vui lòng nhập số điện thoại.');
      return;
    }
    if (!supabase) {
      setError(
        'Nhóm chưa kết nối Supabase. Đăng nhập và gửi email sẽ hoạt động sau khi cấu hình project. Bạn vẫn có thể xem giao diện cục bộ.',
      );
      return;
    }
    setBusy(true);
    try {
      if (mode === 'login') {
        const r = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (r.error) throw r.error;
        const next = params.get('next');
        navigate(next?.startsWith('/') && !next.startsWith('//') ? next : '/');
      }
      if (mode === 'register') {
        if (!name.trim()) throw Error('Vui lòng nhập họ và tên.');
        if (!phone.trim()) throw Error('Vui lòng nhập số điện thoại.');
        if (!agreed) throw Error('Vui lòng xác nhận điều khoản sử dụng.');
        const r = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: { display_name: name.trim(), phone: phone.trim() },
            emailRedirectTo: window.location.origin + '/tong-quan',
          },
        });
        if (r.error) throw r.error;
        if (r.data.session) navigate('/');
        else
          setMessage(
            'Yêu cầu đăng ký đã được gửi. Kiểm tra email xác nhận theo cấu hình Auth của cơ sở.',
          );
      }
      if (mode === 'forgot') {
        const r = await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: window.location.origin + '/dat-lai-mat-khau',
        });
        if (r.error) throw r.error;
        setMessage(
          'Nếu địa chỉ email có tài khoản hợp lệ, hướng dẫn khôi phục sẽ được gửi theo cấu hình Auth.',
        );
      }
      if (mode === 'reset') {
        const r = await supabase.auth.updateUser({ password });
        if (r.error) throw r.error;
        await supabase.auth.signOut();
        setMessage('Đã cập nhật mật khẩu. Hãy đăng nhập lại.');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể hoàn tất yêu cầu.');
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="auth-layout">
      <aside className="auth-story">
        <Link className="brand" to="/tong-quan">
          <span className="brand-mark">
            <Activity size={28} />
          </span>
          <span>
            An Tâm<small>HEALTHCARE PORTAL</small>
          </span>
        </Link>
        <div>
          <span className="hero-kicker">
            <ShieldCheck size={16} />
            KẾT NỐI ĐỂ CHĂM SÓC TỐT HƠN
          </span>
          <h1>
            Sức khỏe của bạn.
            <br />
            Sự an tâm của
            <br />
            cả gia đình.
          </h1>
          <p>
            Đặt lịch dễ dàng. Hồ sơ liền mạch.
            <br />
            Đồng hành trong mỗi bước chăm sóc.
          </p>
          <div className="auth-benefits">
            {[
              'Đặt lịch và theo dõi phản hồi',
              'Quản lý hồ sơ cho người thân',
              'Kết nối với đội ngũ chăm sóc',
            ].map((t) => (
              <span key={t}>
                <CheckCircle2 size={18} />
                {t}
              </span>
            ))}
          </div>
        </div>
        <span>An Tâm Healthcare · 2026</span>
      </aside>
      <main className="auth-main">
        <Link className="text-link" to="/tong-quan">
          ← Về trang tổng quan
        </Link>
        <form onSubmit={submit} className="auth-form">
          <span className="eyebrow">
            {mode === 'register' ? 'ĐĂNG KÝ TÀI KHOẢN' : 'AN TÂM LUÔN ĐỒNG HÀNH'}
          </span>
          <h1>{titles[mode]}</h1>
          <p>
            {mode === 'login'
              ? 'Đăng nhập để tiếp tục chăm sóc sức khỏe của bạn.'
              : mode === 'register'
                ? 'Tạo tài khoản người bệnh để đặt lịch và theo dõi hồ sơ.'
                : 'Thực hiện các bước để bảo vệ tài khoản của bạn.'}
          </p>
          {mode === 'register' && (
            <>
              <label>
                Họ và tên
                <input
                  autoComplete="name"
                  maxLength={120}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </label>
              <label>
                Số điện thoại
                <input
                  type="tel"
                  maxLength={40}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  autoComplete="tel"
                />
              </label>
            </>
          )}
          {mode !== 'reset' && (
            <label>
              Địa chỉ email
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                placeholder="ban@example.com"
              />
            </label>
          )}
          {mode !== 'forgot' && (
            <label>
              Mật khẩu
              <div className="password-input">
                <input
                  type={visible ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={mode === 'login' ? 1 : 8}
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  placeholder={mode === 'login' ? 'Nhập mật khẩu' : 'Ít nhất 8 ký tự'}
                />
                <button
                  type="button"
                  className="icon-button"
                  onClick={() => setVisible(!visible)}
                  aria-label={visible ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                >
                  {visible ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </label>
          )}
          {mode === 'login' && (
            <Link className="forgot-link text-link" to="/quen-mat-khau">
              Quên mật khẩu?
            </Link>
          )}
          {mode === 'register' && (
            <label className="checkbox-label">
              <input
                type="checkbox"
                required
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
              />
              Tôi đồng ý sử dụng thông tin để quản lý lịch khám và hồ sơ theo điều khoản của ứng
              dụng.
            </label>
          )}
          <Notice error>{error}</Notice>
          <Notice>{message}</Notice>
          <button disabled={busy} className="button full">
            {busy
              ? 'Đang xử lý…'
              : mode === 'login'
                ? 'Đăng nhập'
                : mode === 'register'
                  ? 'Tạo tài khoản'
                  : mode === 'forgot'
                    ? 'Gửi hướng dẫn khôi phục'
                    : 'Cập nhật mật khẩu'}
            <ArrowRight size={17} />
          </button>
          <p className="auth-link">
            {mode === 'login' ? (
              <>
                Chưa có tài khoản? <Link to="/dang-ky">Đăng ký ngay</Link>
              </>
            ) : (
              <Link to="/dang-nhap">Quay lại đăng nhập</Link>
            )}
          </p>
          {!supabase && (
            <Link className="button secondary full" to="/tong-quan">
              Xem giao diện khi chưa kết nối
            </Link>
          )}
          <p className="auth-security">
            <ShieldCheck size={14} />
            Quyền lễ tân, bác sĩ và quản trị được cấp riêng bởi cơ sở.
          </p>
        </form>
      </main>
    </div>
  );
}
