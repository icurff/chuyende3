import { ArrowLeft, ArrowRight, Ban, Check, Clock3, Stethoscope } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { labels, type Status } from '../domain/model';
/** Badge trạng thái yêu cầu — bộ nhãn duy nhất, lấy từ domain `labels`. */
export function Badge({ status }: { status: Status }) {
  const Icon = status === 'confirmed' ? Check : status === 'cancelled' ? Ban : Clock3;
  return (
    <span className={'badge status-' + status}>
      <Icon size={13} aria-hidden="true" />
      {labels[status]}
    </span>
  );
}
const queueText: Record<string, string> = {
  waiting: 'Đang chờ',
  examining: 'Đang khám',
  completed: 'Đã khám',
};
/** Badge trạng thái hàng chờ (checkin) — dùng chung cho quầy, lịch và phiếu khám. */
export function QueueBadge({ status }: { status: string }) {
  const Icon = status === 'completed' ? Check : status === 'examining' ? Stethoscope : Clock3;
  return (
    <span className={'badge queue-' + (queueText[status] ? status : 'waiting')}>
      <Icon size={13} aria-hidden="true" />
      {queueText[status] ?? 'Đang chờ'}
    </span>
  );
}
/** Hộp xác nhận trước thao tác quan trọng; khoá nút trong lúc lưu và không đóng khi lỗi. */
export function ConfirmDialog({
  title,
  children,
  confirmLabel = 'Xác nhận',
  danger = false,
  onCancel,
  onConfirm,
}: {
  title: string;
  children: ReactNode;
  confirmLabel?: string;
  danger?: boolean;
  onCancel: () => void;
  onConfirm: () => Promise<void>;
}) {
  const ref = useRef<HTMLDialogElement>(null),
    [busy, setBusy] = useState(false),
    [error, setError] = useState('');
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  return (
    <dialog
      ref={ref}
      className="edit-modal confirm-dialog"
      aria-labelledby="confirm-dialog-title"
      onCancel={(e) => {
        e.preventDefault();
        if (!busy) onCancel();
      }}
    >
      <h2 id="confirm-dialog-title">{title}</h2>
      <div className="confirm-body">{children}</div>
      <ErrorMessage>{error}</ErrorMessage>
      <div className="inline-actions">
        <button type="button" className="button secondary" disabled={busy} onClick={onCancel}>
          Quay lại
        </button>
        <button
          type="button"
          className={'button ' + (danger ? 'danger' : '')}
          disabled={busy}
          autoFocus
          onClick={async () => {
            setBusy(true);
            setError('');
            try {
              await onConfirm();
            } catch (err) {
              setError(err instanceof Error ? err.message : String(err));
              setBusy(false);
            }
          }}
        >
          {busy ? 'Đang lưu…' : confirmLabel}
        </button>
      </div>
    </dialog>
  );
}
export function PageTitle({
  eyebrow,
  title,
  children,
  action,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="page-title">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="muted">{children}</p>
      </div>
      {action}
    </div>
  );
}
export function Empty({
  title,
  children,
  back = '/dat-lich',
}: {
  title: string;
  children: ReactNode;
  back?: string;
}) {
  return (
    <section className="card empty">
      <div className="empty-icon">
        <Clock3 />
      </div>
      <h2>{title}</h2>
      <p className="muted">{children}</p>
      <Link className="button secondary" to={back}>
        <ArrowLeft size={16} />
        Quay lại
      </Link>
    </section>
  );
}
export function ErrorMessage({ children }: { children: ReactNode }) {
  return children ? (
    <p className="error" role="alert">
      {children}
    </p>
  ) : null;
}
export function StepTitle({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="section-heading">
      <span className="step-number">{number}</span>
      <div>
        <h2>{title}</h2>
        <p className="muted small">{description}</p>
      </div>
    </div>
  );
}
export function Forward() {
  return <ArrowRight size={17} />;
}
