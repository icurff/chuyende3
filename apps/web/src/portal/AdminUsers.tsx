import { useCallback, useEffect, useState } from 'react';
import { RefreshCw, Users } from 'lucide-react';
import { usePortal } from '../data/PortalProvider';
import { ConfirmDialog } from '../components/ui';
import { Heading, NoData, Notice, SearchInput } from './ui';
import { roleLabels, type Role } from './types';
import {
  explainError,
  isMockBackend,
  listAccounts,
  setAccountRole,
  type Account,
} from './staffApi';

/** FE2-10 — Danh sách tài khoản và cấp vai trò. Quyền thật do server quyết định. */
export function AdminUsers() {
  const { profile } = usePortal();
  const [members, setMembers] = useState<Account[] | null>(null),
    [error, setError] = useState(''),
    [notice, setNotice] = useState(''),
    [loading, setLoading] = useState(true),
    [query, setQuery] = useState(''),
    [roleFilter, setRoleFilter] = useState<Role | 'all'>('all'),
    [selection, setSelection] = useState<Record<string, Role>>({}),
    [pending, setPending] = useState<{ member: Account; next: Role } | null>(null);
  const load = useCallback(async () => {
    setLoading(true);
    try {
      setMembers(await listAccounts(profile?.role));
      setSelection({});
    } catch (err) {
      setError(explainError(err));
      setMembers(null);
    } finally {
      setLoading(false);
    }
  }, [profile?.role]);
  useEffect(() => {
    void load();
  }, [load]);
  const adminCount = members?.filter((m) => m.role === 'admin').length ?? 0;
  const q = query.trim().toLocaleLowerCase('vi');
  const list = (members ?? []).filter(
    (m) =>
      (roleFilter === 'all' || m.role === roleFilter) &&
      [m.display_name, m.id, m.phone].some((v) => (v ?? '').toLocaleLowerCase('vi').includes(q)),
  );
  async function apply(member: Account, next: Role) {
    setError('');
    setNotice('');
    try {
      // expected_role = vai trò đang hiển thị → server từ chối nếu người khác vừa đổi (stale).
      await setAccountRole(profile?.role, member.id, next, member.role);
      setNotice(
        `Đã đổi vai trò của ${member.display_name}: ${roleLabels[member.role]} → ${roleLabels[next]}.`,
      );
      setPending(null);
      await load();
    } catch (err) {
      const message = explainError(err);
      if (/người khác cập nhật/.test(message)) await load();
      throw Error(message);
    }
  }
  return (
    <>
      <Heading
        overline="QUẢN TRỊ TRUY CẬP"
        title="Tài khoản & phân quyền"
        description="Cấp quyền người bệnh, lễ tân, bác sĩ hoặc quản trị cho tài khoản đã đăng ký."
        action={
          <button className="button secondary" onClick={() => void load()} disabled={loading}>
            <RefreshCw size={16} />
            Tải lại
          </button>
        }
      />
      {isMockBackend && (
        <p className="warning-note" role="status">
          Chưa kết nối Supabase — đang dùng danh sách tài khoản <strong>mẫu</strong> để thử giao
          diện. Thay đổi ở đây không tạo hay cấp quyền cho người dùng thật, và không đổi vai trò của
          phiên xem thử hiện tại.
        </p>
      )}
      <Notice error>{error}</Notice>
      <Notice>{notice}</Notice>
      <div className="list-toolbar catalog-toolbar">
        <SearchInput value={query} onChange={setQuery} placeholder="Tìm tên, UID hoặc số liên hệ" />
        <label className="inline-filter">
          Vai trò
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value as Role | 'all')}
          >
            <option value="all">Tất cả</option>
            {Object.entries(roleLabels).map(([value, label]) => (
              <option value={value} key={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>
      {loading && !members ? (
        <section className="card loading-state">
          <span className="loading-spinner" />
        </section>
      ) : members === null ? (
        <section className="card">
          <NoData title="Chưa tải được danh sách tài khoản">
            Chỉ quản trị viên mới xem được danh sách. Kiểm tra kết nối rồi bấm “Tải lại”.
          </NoData>
        </section>
      ) : list.length ? (
        <div className="management-list">
          {list.map((m) => {
            const chosen = selection[m.id] ?? m.role;
            const lastAdmin = m.role === 'admin' && adminCount <= 1;
            return (
              <article className="card management-row" key={m.id}>
                <span className="quick-icon blue" aria-hidden="true">
                  <Users size={23} />
                </span>
                <div>
                  <h3>
                    {m.display_name}
                    {m.id === profile?.id && <span className="soft-tag">Bạn</span>}
                  </h3>
                  <code>{m.id}</code>
                  <p>
                    {roleLabels[m.role]} · {m.phone || 'Chưa có số liên hệ'}
                  </p>
                  {lastAdmin && (
                    <small className="muted">Quản trị viên cuối cùng — không thể hạ quyền.</small>
                  )}
                </div>
                <label>
                  Vai trò mới
                  <select
                    aria-label={'Vai trò của ' + m.display_name}
                    value={chosen}
                    onChange={(e) => setSelection({ ...selection, [m.id]: e.target.value as Role })}
                  >
                    {Object.entries(roleLabels).map(([value, label]) => (
                      <option value={value} key={value} disabled={lastAdmin && value !== 'admin'}>
                        {label}
                      </option>
                    ))}
                  </select>
                </label>
                <button
                  className="button secondary"
                  disabled={!!pending || chosen === m.role}
                  onClick={() => setPending({ member: m, next: chosen })}
                >
                  Lưu quyền
                </button>
              </article>
            );
          })}
        </div>
      ) : (
        <NoData title="Không có tài khoản khớp bộ lọc" />
      )}
      <div className="info-panel">
        Không thể hạ quyền quản trị viên cuối cùng. Quyền được kiểm tra tại database; thay đổi giao
        diện hoặc metadata tài khoản không cấp thêm quyền. Tài khoản mới đăng ký luôn là Người bệnh.
      </div>
      {pending && (
        <ConfirmDialog
          title="Đổi vai trò tài khoản?"
          confirmLabel="Đổi vai trò"
          danger={pending.member.role === 'admin' || pending.next === 'admin'}
          onCancel={() => setPending(null)}
          onConfirm={() => apply(pending.member, pending.next)}
        >
          <p>
            <strong>{pending.member.display_name}</strong>: {roleLabels[pending.member.role]} →{' '}
            <strong>{roleLabels[pending.next]}</strong>
          </p>
          {pending.next === 'admin' && (
            <p className="warning-note">
              Quản trị viên có toàn quyền danh mục, tài khoản và dữ liệu chuyên môn.
            </p>
          )}
          {pending.member.id === profile?.id && (
            <p className="warning-note">
              Bạn đang đổi vai trò của chính mình; có thể mất quyền vào trang này.
            </p>
          )}
          {pending.next === 'doctor' && (
            <p className="muted small">
              Sau khi cấp, gắn UID này vào hồ sơ bác sĩ ở “Quản lý bác sĩ” để bác sĩ thấy lịch.
            </p>
          )}
        </ConfirmDialog>
      )}
    </>
  );
}
