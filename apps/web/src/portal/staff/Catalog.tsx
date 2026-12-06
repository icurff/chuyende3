import { useEffect, useState } from 'react';
import { FlaskConical, ShieldCheck, Star, Stethoscope } from 'lucide-react';
import { usePortal } from '../../data/PortalProvider';
import { slots } from '../../domain/model';
import { AddButton, EditModal, Heading, NoData, Notice, SearchInput, type Field } from '../ui';
import { num, today, val, type CatalogItem, type Entry } from '../types';
import { explainError, isMockBackend, listDoctorAccounts, type Account } from '../staffApi';

const stateField: Field = {
  name: 'state',
  label: 'Trạng thái',
  options: ['Đang hoạt động', 'Tạm dừng'],
  required: true,
};
function fieldsFor(kind: CatalogItem['kind'], isNew: boolean, facilities: string[]): Field[] {
  if (kind === 'doctor')
    return [
      { name: 'name', label: 'Tên bác sĩ', required: true },
      { name: 'initials', label: 'Chữ viết tắt (2–3 ký tự)', required: true },
      { name: 'specialty', label: 'Chuyên khoa', required: true },
      { name: 'description', label: 'Mô tả ngắn' },
      { name: 'fee', label: 'Phí khám tham khảo (VND)', type: 'number', min: '0', required: true },
      { name: 'experience', label: 'Số năm kinh nghiệm', type: 'number', min: '0', max: '70' },
      { name: 'education', label: 'Học vấn' },
      { name: 'facilityId', label: 'Mã cơ sở', options: facilities, required: true },
      {
        name: 'userId',
        label: 'UID tài khoản bác sĩ (để trống nếu chưa cấp)',
        placeholder: 'UUID tài khoản có vai trò Bác sĩ',
      },
      { name: 'schedule', label: 'Giờ làm việc hiển thị' },
      {
        name: 'workingDays',
        label: 'Ngày làm việc (1=T2 … 6=T7, 0=CN)',
        placeholder: '1,2,3,4,5,6',
      },
      {
        name: 'blockedTimes',
        label: 'Giờ ngừng nhận (phân cách dấu phẩy)',
        placeholder: '08:00,08:30',
      },
      { name: 'about', label: 'Giới thiệu', type: 'textarea' },
      stateField,
    ];
  if (kind === 'facility')
    return [
      ...(isNew
        ? [
            {
              name: 'code',
              label: 'Mã cơ sở (chữ thường, số, gạch nối; không đổi sau khi tạo)',
              required: true,
              placeholder: 'an-tam-north',
            },
          ]
        : []),
      { name: 'name', label: 'Tên cơ sở', required: true },
      { name: 'address', label: 'Địa chỉ', required: true },
      { name: 'phone', label: 'Số liên hệ' },
      { name: 'hours', label: 'Giờ mở cửa' },
      { name: 'tag', label: 'Loại cơ sở' },
      { name: 'description', label: 'Mô tả', type: 'textarea' },
      stateField,
    ];
  return [
    { name: 'name', label: 'Tên dịch vụ', required: true },
    { name: 'specialty', label: 'Chuyên khoa', required: true },
    { name: 'price', label: 'Phí tham khảo (VND)', type: 'number', min: '0', required: true },
    {
      name: 'duration',
      label: 'Thời gian dự kiến (phút)',
      type: 'number',
      min: '5',
      max: '480',
      required: true,
    },
    { name: 'description', label: 'Mô tả', type: 'textarea' },
    stateField,
  ];
}
/** Kiểm tra phía giao diện (server vẫn kiểm tra lại trong portal_save_catalog). */
export function validateCatalog(
  kind: CatalogItem['kind'],
  data: Record<string, unknown>,
  ctx: {
    catalog: CatalogItem[];
    editingId?: string;
    doctorAccounts: Account[] | null;
  },
): string {
  const text = (k: string) => String(data[k] ?? '').trim();
  const number = (k: string) => (data[k] === '' || data[k] == null ? NaN : Number(data[k]));
  if (text('name').length > 120) return 'Tên tối đa 120 ký tự.';
  if (kind === 'doctor') {
    if (!ctx.catalog.some((c) => c.kind === 'facility' && c.id === text('facilityId')))
      return 'Mã cơ sở chưa tồn tại.';
    if (!(number('fee') >= 0) || !Number.isInteger(number('fee')))
      return 'Phí khám phải là số nguyên không âm.';
    if (data.experience !== '' && data.experience != null && !(number('experience') >= 0))
      return 'Số năm kinh nghiệm không hợp lệ.';
    if (!/^[0-6](,[0-6])*$/.test(text('workingDays') || '1,2,3,4,5,6'))
      return 'Ngày làm việc phải là các số 0–6, cách nhau bởi dấu phẩy.';
    const blocked = text('blockedTimes')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const wrong = blocked.find((t) => !slots.includes(t));
    if (wrong) return `Giờ ngừng nhận ${wrong} không có trong khung giờ (${slots.join(', ')}).`;
    const uid = text('userId');
    if (uid) {
      if (ctx.doctorAccounts && !ctx.doctorAccounts.some((a) => a.id === uid))
        return 'UID chưa phải tài khoản có vai trò Bác sĩ. Cấp vai trò ở "Tài khoản & quyền" trước.';
      const other = ctx.catalog.find(
        (c) => c.kind === 'doctor' && c.id !== ctx.editingId && val(c, 'userId') === uid,
      );
      if (other) return `UID này đã liên kết với hồ sơ ${val(other, 'name')}.`;
    }
  }
  if (kind === 'service') {
    if (!(number('price') >= 0) || !Number.isInteger(number('price')))
      return 'Phí tham khảo phải là số nguyên không âm.';
    if (!(number('duration') >= 5 && number('duration') <= 480))
      return 'Thời gian dự kiến từ 5 đến 480 phút.';
  }
  if (kind === 'facility' && !ctx.editingId) {
    const code = text('code');
    if (!/^[a-z0-9][a-z0-9-]{2,39}$/.test(code))
      return 'Mã cơ sở gồm 3–40 ký tự chữ thường, số hoặc gạch nối.';
    if (ctx.catalog.some((c) => c.id === code)) return 'Mã cơ sở đã tồn tại.';
  }
  return '';
}

/** FE2-09 — Quản lý bác sĩ, cơ sở và dịch vụ. */
export function ManageCatalog({ kind }: { kind: CatalogItem['kind'] }) {
  const { catalog, db, profile, saveCatalog } = usePortal(),
    [editing, setEditing] = useState<CatalogItem | null | undefined>(),
    [query, setQuery] = useState(''),
    [stateFilter, setStateFilter] = useState<'all' | 'active' | 'paused'>('all'),
    [notice, setNotice] = useState(''),
    [doctorAccounts, setDoctorAccounts] = useState<Account[] | null>(null),
    [accountsError, setAccountsError] = useState('');
  useEffect(() => {
    if (kind !== 'doctor' || !profile) return;
    let alive = true;
    setAccountsError('');
    listDoctorAccounts(profile.role)
      .then((list) => alive && setDoctorAccounts(list))
      .catch((err) => alive && setAccountsError(explainError(err)));
    return () => {
      alive = false;
    };
  }, [kind, profile]);
  /** Luôn có danh sách khi cần kiểm tra UID — không bỏ qua kiểm tra nếu bấm lưu trước khi tải xong. */
  async function doctorAccountsForCheck(uid: string) {
    if (kind !== 'doctor' || !uid.trim()) return doctorAccounts;
    if (doctorAccounts) return doctorAccounts;
    try {
      const list = await listDoctorAccounts(profile?.role);
      setDoctorAccounts(list);
      return list;
    } catch {
      return null; // server vẫn kiểm tra UID khi lưu
    }
  }
  const title =
    kind === 'doctor'
      ? 'Quản lý bác sĩ'
      : kind === 'facility'
        ? 'Quản lý cơ sở y tế'
        : 'Quản lý dịch vụ khám';
  const q = query.trim().toLocaleLowerCase('vi');
  const list = catalog
    .filter(
      (c) =>
        c.kind === kind &&
        [val(c, 'name'), c.id, val(c, 'specialty')].some((v) =>
          v.toLocaleLowerCase('vi').includes(q),
        ) &&
        (stateFilter === 'all' || (stateFilter === 'active') === (c.data.active !== false)),
    )
    .sort((a, b) => val(a, 'name').localeCompare(val(b, 'name'), 'vi'));
  const upcoming = (c: CatalogItem) =>
    (db?.requests ?? []).filter(
      (r) =>
        r.status !== 'cancelled' &&
        r.date >= today() &&
        (kind === 'doctor'
          ? r.doctorId === c.id
          : kind === 'facility'
            ? val(
                catalog.find((d) => d.id === r.doctorId),
                'facilityId',
              ) === c.id
            : false),
    );
  const doctorsAt = (facilityId: string) =>
    catalog.filter((d) => d.kind === 'doctor' && val(d, 'facilityId') === facilityId).length;
  const facilities = catalog.filter((c) => c.kind === 'facility').map((c) => c.id);
  const isNew = editing === null;
  return (
    <>
      <Heading
        overline="DANH MỤC HỆ THỐNG"
        title={title}
        description="Thêm, chỉnh sửa hoặc tạm dừng. Tạm dừng không xoá dữ liệu và giữ nguyên lịch khám đã phát sinh."
        action={<AddButton onClick={() => setEditing(null)}>Thêm mới</AddButton>}
      />
      <Notice>{notice}</Notice>
      {kind === 'doctor' && accountsError && (
        <p className="warning-note">
          Không tải được danh sách tài khoản bác sĩ ({accountsError}). Server vẫn kiểm tra UID khi
          lưu.
        </p>
      )}
      <div className="list-toolbar catalog-toolbar">
        <SearchInput value={query} onChange={setQuery} placeholder="Tìm tên, mã hoặc chuyên khoa" />
        <div className="filter-tabs" role="group" aria-label="Lọc trạng thái">
          {(
            [
              ['all', 'Tất cả'],
              ['active', 'Đang hoạt động'],
              ['paused', 'Tạm dừng'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              className={stateFilter === id ? 'active' : ''}
              aria-pressed={stateFilter === id}
              onClick={() => setStateFilter(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="management-list">
        {list.map((c) => {
          const soon = upcoming(c).length;
          return (
            <article className="card management-row" key={c.id}>
              <span className="quick-icon blue" aria-hidden="true">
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
                <p>
                  {kind === 'doctor'
                    ? `${val(c, 'specialty')} · ${val(
                        catalog.find((f) => f.id === val(c, 'facilityId')),
                        'name',
                        val(c, 'facilityId'),
                      )}`
                    : kind === 'facility'
                      ? `${val(c, 'address')} · ${doctorsAt(c.id)} bác sĩ`
                      : `${val(c, 'specialty')} · ${num(c, 'duration')} phút`}
                </p>
                <code>{c.id}</code>
                <small className="muted">
                  {' '}
                  · phiên bản {c.revision}
                  {soon ? ` · ${soon} lịch sắp tới` : ''}
                </small>
                {kind === 'doctor' && !val(c, 'userId') && (
                  <span className="soft-tag tag-warning">Chưa liên kết tài khoản</span>
                )}
              </div>
              <span className={'soft-tag ' + (c.data.active === false ? 'inactive' : '')}>
                {c.data.active === false ? 'Tạm dừng' : 'Đang hoạt động'}
              </span>
              <button className="button secondary" onClick={() => setEditing(c)}>
                Chỉnh sửa
              </button>
            </article>
          );
        })}
      </div>
      {!list.length && <NoData title="Chưa có danh mục phù hợp" />}
      {editing !== undefined && (
        <EditModal
          title={editing ? 'Chỉnh sửa: ' + val(editing, 'name') : 'Thêm danh mục'}
          fields={fieldsFor(kind, isNew, facilities)}
          initial={{
            workingDays: '1,2,3,4,5,6',
            ...editing?.data,
            state: editing?.data.active === false ? 'Tạm dừng' : 'Đang hoạt động',
          }}
          onClose={() => setEditing(undefined)}
          onSave={async (data) => {
            const error = validateCatalog(kind, data, {
              catalog,
              editingId: editing?.id,
              doctorAccounts: await doctorAccountsForCheck(String(data.userId ?? '')),
            });
            if (error) throw Error(error);
            const { code, state, ...rest } = data;
            const active = state === 'Đang hoạt động';
            const id =
              editing?.id ??
              (kind === 'facility' ? String(code) : kind + '-' + crypto.randomUUID().slice(0, 8));
            try {
              await saveCatalog({
                id,
                kind,
                // Gửi đúng revision đang xem: nếu người khác vừa lưu, server/kho cục bộ trả conflict.
                revision: editing?.revision ?? 0,
                data: {
                  ...editing?.data,
                  ...rest,
                  ...(kind === 'doctor'
                    ? {
                        blockedTimes: String(rest.blockedTimes ?? '')
                          .split(',')
                          .map((s) => s.trim())
                          .filter(Boolean)
                          .join(','),
                        userId: String(rest.userId ?? '').trim(),
                      }
                    : {}),
                  active,
                  color: editing?.data.color ?? 'sage',
                },
              });
            } catch (err) {
              throw Error(explainError(err));
            }
            const soon = editing ? upcoming(editing).length : 0;
            setNotice(
              !active && soon
                ? `Đã tạm dừng "${String(rest.name)}". ${soon} lịch sắp tới vẫn giữ nguyên; người bệnh không gửi yêu cầu mới được.`
                : `Đã lưu "${String(rest.name)}". Trang người bệnh cập nhật theo dữ liệu mới.`,
            );
          }}
        >
          {kind === 'doctor' && (
            <p className="muted small">
              Giờ ngừng nhận và ngày làm việc được áp dụng khi người bệnh gửi yêu cầu và khi lễ tân
              chốt lịch. Khung giờ hợp lệ: {slots.join(', ')}.
              {isMockBackend && ' Chế độ cục bộ: danh sách tài khoản bác sĩ là dữ liệu mẫu.'}
            </p>
          )}
        </EditModal>
      )}
    </>
  );
}

/** FE2-10 — Duyệt / ẩn đánh giá bác sĩ. */
export function ReviewModeration() {
  const { entries, catalog, saveEntry } = usePortal(),
    [error, setError] = useState(''),
    [notice, setNotice] = useState(''),
    [busy, setBusy] = useState(''),
    [filter, setFilter] = useState<'pending' | 'approved' | 'all'>('pending');
  const all = entries
    .filter((e) => e.kind === 'review')
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const list = all.filter(
    (e) => filter === 'all' || (filter === 'approved') === (e.data.approved === true),
  );
  async function toggle(e: Entry) {
    setBusy(e.id);
    setError('');
    setNotice('');
    try {
      const next = e.data.approved !== true;
      await saveEntry('review', { ...e.data, approved: next }, e);
      setNotice(next ? 'Đã công bố đánh giá.' : 'Đã ẩn đánh giá khỏi trang bác sĩ.');
    } catch (err) {
      setError(explainError(err));
    } finally {
      setBusy('');
    }
  }
  const counts = {
    pending: all.filter((e) => e.data.approved !== true).length,
    approved: all.filter((e) => e.data.approved === true).length,
    all: all.length,
  };
  return (
    <>
      <Heading
        overline="CHẤT LƯỢNG TRẢI NGHIỆM"
        title="Duyệt đánh giá bác sĩ"
        description="Chỉ công bố đánh giá đã duyệt. Quyền duyệt do server kiểm tra; người bệnh không tự duyệt được."
      />
      <div className="filter-tabs" role="group" aria-label="Lọc đánh giá">
        {(
          [
            ['pending', 'Chờ duyệt'],
            ['approved', 'Đã công bố'],
            ['all', 'Tất cả'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            className={filter === id ? 'active' : ''}
            aria-pressed={filter === id}
            onClick={() => setFilter(id)}
          >
            {label}
            <span>{counts[id]}</span>
          </button>
        ))}
      </div>
      <Notice error>{error}</Notice>
      <Notice>{notice}</Notice>
      {list.map((e) => (
        <article className="card review-moderation" key={e.id}>
          <div className="section-title">
            <strong>{val(e, 'authorName', 'Người bệnh')}</strong>
            <span aria-label={num(e, 'rating') + ' trên 5 sao'}>
              <Star size={14} aria-hidden="true" /> {num(e, 'rating')}/5
            </span>
          </div>
          <p>{val(e, 'body')}</p>
          <p className="muted small">
            Bác sĩ:{' '}
            {val(
              catalog.find((c) => c.id === val(e, 'doctorId')),
              'name',
              val(e, 'doctorId'),
            )}{' '}
            · {new Date(e.createdAt).toLocaleDateString('vi-VN')} ·{' '}
            {e.data.approved === true ? 'Đang công bố' : 'Chưa công bố'}
          </p>
          <button className="button secondary" disabled={!!busy} onClick={() => void toggle(e)}>
            {busy === e.id ? 'Đang lưu…' : e.data.approved ? 'Ẩn đánh giá' : 'Duyệt công bố'}
          </button>
        </article>
      ))}
      {!list.length && (
        <NoData title={all.length ? 'Không có đánh giá ở mục này' : 'Chưa có đánh giá nào'}>
          Đánh giá chỉ được gửi bởi người bệnh đã có lượt khám hoàn tất với bác sĩ.
        </NoData>
      )}
    </>
  );
}
