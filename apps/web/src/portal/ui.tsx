import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { ArrowRight, Plus, Search, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { val, type Entry, type CatalogItem } from './types';
export function Heading({
  overline,
  title,
  description,
  action,
}: {
  overline?: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="portal-heading">
      <div>
        <p className="eyebrow">{overline ?? 'AN TÂM HEALTHCARE'}</p>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {action}
    </div>
  );
}
export function Section({
  title,
  to,
  children,
}: {
  title: string;
  to?: string;
  children: ReactNode;
}) {
  return (
    <section className="portal-section">
      <div className="section-title">
        <h2>{title}</h2>
        {to && (
          <Link to={to}>
            Xem tất cả <ArrowRight size={15} />
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}
export function NoData({
  title = 'Chưa có dữ liệu',
  children,
  action,
}: {
  title?: string;
  children?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="no-data">
      <span className="no-data-icon">
        <Search size={25} />
      </span>
      <h3>{title}</h3>
      <p>{children ?? 'Dữ liệu sẽ hiển thị tại đây khi có cập nhật.'}</p>
      {action}
    </div>
  );
}
export function SearchInput({
  value,
  onChange,
  placeholder = 'Tìm kiếm…',
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="portal-search">
      <Search size={18} />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
      />
    </label>
  );
}
export function Notice({ children, error = false }: { children?: ReactNode; error?: boolean }) {
  return children ? (
    <p className={error ? 'error' : 'success-notice'} role={error ? 'alert' : 'status'}>
      {children}
    </p>
  ) : null;
}
export function DoctorAvatar({ doctor, large = false }: { doctor?: CatalogItem; large?: boolean }) {
  return (
    <div className={'portrait ' + (large ? 'portrait-large ' : '') + val(doctor, 'color', 'sage')}>
      <svg viewBox="0 0 120 125" aria-hidden="true">
        <circle cx="60" cy="42" r="23" fill="currentColor" opacity=".28" />
        <path d="M18 125v-23c0-30 18-42 42-42s42 12 42 42v23" fill="white" opacity=".9" />
        <path d="M46 63l14 17 14-17-5 62H51z" fill="currentColor" opacity=".18" />
        <path
          d="M40 78c-9 29 2 35 10 33m30-33c9 29-2 35-10 33"
          stroke="currentColor"
          fill="none"
          strokeWidth="3"
          opacity=".5"
        />
        <circle cx="70" cy="111" r="5" fill="currentColor" opacity=".6" />
      </svg>
      <span>{val(doctor, 'initials', 'BS')}</span>
    </div>
  );
}
export type Field = {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  options?: string[];
  placeholder?: string;
  min?: string;
  max?: string;
  step?: string;
};
export function EditModal({
  title,
  fields,
  initial = {},
  onClose,
  onSave,
  children,
  canClose = true,
  saveDisabled = false,
  cancelLabel = 'Hủy',
}: {
  title: string;
  fields: Field[];
  canClose?: boolean;
  saveDisabled?: boolean;
  cancelLabel?: string;
  initial?: Record<string, unknown>;
  onClose: () => void;
  onSave: (data: Record<string, unknown>) => Promise<unknown>;
  children?: ReactNode;
}) {
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null),
    [data, setData] = useState(initial),
    [busy, setBusy] = useState(false),
    [error, setError] = useState('');
  useEffect(() => {
    const element = dialog.current;
    const trigger = document.activeElement;
    element?.showModal();
    return () => {
      element?.close();
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus();
    };
  }, []);
  useEffect(() => {
    if (!saveDisabled) setError('');
  }, [saveDisabled]);
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (busy || saveDisabled) return;
    setBusy(true);
    setError('');
    try {
      for (const f of fields) {
        if (f.required && !String(data[f.name] ?? '').trim())
          throw Error('Vui lòng nhập ' + f.label.toLowerCase() + '.');
      }
      await onSave(data);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể lưu.');
    } finally {
      setBusy(false);
    }
  }
  return (
    <dialog
      ref={dialog}
      className="edit-modal"
      aria-labelledby={titleId}
      onKeyDown={(e) => {
        if (e.key !== 'Tab') return;
        const controls = Array.from(
          e.currentTarget.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        ).filter((el) => el.tabIndex >= 0 && el.getClientRects().length > 0);
        const first = controls[0],
          last = controls.at(-1);
        if (!first || !last) {
          e.preventDefault();
          e.currentTarget.focus();
        } else if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }}
      onCancel={(e) => {
        if (busy || !canClose) e.preventDefault();
        else onClose();
      }}
    >
      <div className="dialog-heading">
        <h2 id={titleId}>{title}</h2>
        <button
          type="button"
          disabled={busy || !canClose}
          className="icon-button"
          aria-label="Đóng"
          onClick={onClose}
        >
          <X size={21} />
        </button>
      </div>
      <form onSubmit={submit}>
        <div className="edit-fields">
          {fields.map((f) => (
            <label key={f.name}>
              {f.label}
              {f.required && <span className="required"> *</span>}
              {f.options ? (
                <select
                  value={String(data[f.name] ?? '')}
                  required={f.required}
                  onChange={(e) => setData({ ...data, [f.name]: e.target.value })}
                >
                  <option value="">Chọn</option>
                  {f.options.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              ) : f.type === 'textarea' ? (
                <textarea
                  rows={3}
                  value={String(data[f.name] ?? '')}
                  onChange={(e) => setData({ ...data, [f.name]: e.target.value })}
                  required={f.required}
                  placeholder={f.placeholder}
                />
              ) : (
                <input
                  type={f.type ?? 'text'}
                  value={String(data[f.name] ?? '')}
                  onChange={(e) =>
                    setData({
                      ...data,
                      [f.name]:
                        f.type === 'number'
                          ? e.target.value === ''
                            ? ''
                            : Number(e.target.value)
                          : e.target.value,
                    })
                  }
                  required={f.required}
                  min={f.min}
                  max={f.max}
                  step={f.step}
                  placeholder={f.placeholder}
                />
              )}
            </label>
          ))}
        </div>
        {children}
        <Notice error>{error}</Notice>
        <div className="inline-actions">
          <button
            type="button"
            className="button secondary"
            disabled={busy || !canClose}
            onClick={onClose}
          >
            {cancelLabel}
          </button>
          <button className="button" disabled={busy || saveDisabled}>
            {busy ? 'Đang lưu…' : 'Lưu thay đổi'}
          </button>
        </div>
      </form>
    </dialog>
  );
}
export function AddButton({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return (
    <button className="button" onClick={onClick}>
      <Plus size={17} />
      {children}
    </button>
  );
}
export function EntryFacts({ entry, fields }: { entry: Entry; fields: [string, string][] }) {
  return (
    <dl className="entry-facts">
      {fields.map(([key, label]) => (
        <div key={key}>
          <dt>{label}</dt>
          <dd>{val(entry, key, 'Chưa cập nhật')}</dd>
        </div>
      ))}
    </dl>
  );
}
