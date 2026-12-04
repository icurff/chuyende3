import { useEffect, useState } from 'react';
import { Users } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Heading, NoData, Notice } from './ui';
import { roleLabels, type Role } from './types';
type Member = { id: string; display_name: string; role: Role; phone: string };
export function AdminUsers() {
  const [members, setMembers] = useState<Member[]>([]),
    [error, setError] = useState(''),
    [notice, setNotice] = useState(''),
    [busy, setBusy] = useState(''),
    [selection, setSelection] = useState<Record<string, Role>>({});
  async function load() {
    if (!supabase) return;
    const result = await supabase.rpc('portal_admin_users');
    if (result.error) {
      setError(result.error.message);
      return;
    }
    setMembers(result.data ?? []);
  }
  useEffect(() => {
    void load();
  }, []);
  async function update(member: Member) {
    if (!supabase) return;
    setBusy(member.id);
    setError('');
    try {
      const result = await supabase.rpc('portal_set_role', {
        target_id: member.id,
        new_role: selection[member.id] ?? member.role,
        expected_role: member.role,
      });
      if (result.error) throw result.error;
      setNotice('Đã cập nhật quyền cho ' + member.display_name + '.');
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể cập nhật quyền.');
    } finally {
      setBusy('');
    }
  }
  return (
    <>
      <Heading
        overline="QUẢN TRỊ TRUY CẬP"
        title="Tài khoản & phân quyền"
        description="Cấp quyền người bệnh, lễ tân, bác sĩ hoặc quản trị cho tài khoản đã đăng ký."
      />
      <Notice error>{error}</Notice>
      <Notice>{notice}</Notice>
      {!supabase ? (
        <section className="card">
          <NoData title="Cần kết nối Supabase để quản lý tài khoản">
            Tài khoản thật được tạo qua Supabase Auth. Công cụ xem vai trò cục bộ không tạo hoặc cấp
            quyền cho người dùng thật.
          </NoData>
        </section>
      ) : members.length ? (
        <div className="management-list">
          {members.map((m) => (
            <article className="card management-row" key={m.id}>
              <span className="quick-icon blue">
                <Users size={23} />
              </span>
              <div>
                <h3>{m.display_name}</h3>
                <code>{m.id}</code>
                <p>{m.phone || 'Chưa có số liên hệ'}</p>
              </div>
              <label>
                Vai trò
                <select
                  aria-label={'Vai trò của ' + m.display_name}
                  value={selection[m.id] ?? m.role}
                  onChange={(e) => setSelection({ ...selection, [m.id]: e.target.value as Role })}
                >
                  {Object.entries(roleLabels).map(([value, label]) => (
                    <option value={value} key={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
              <button
                className="button secondary"
                disabled={!!busy || (selection[m.id] ?? m.role) === m.role}
                onClick={() => void update(m)}
              >
                {busy === m.id ? 'Đang lưu…' : 'Lưu quyền'}
              </button>
            </article>
          ))}
        </div>
      ) : (
        <NoData title="Chưa tải được danh sách tài khoản" />
      )}
      <div className="info-panel">
        Không thể hạ quyền quản trị viên cuối cùng. Quyền được kiểm tra tại database; thay đổi giao
        diện hoặc metadata tài khoản không cấp thêm quyền.
      </div>
    </>
  );
}
