import { ArrowLeft, ArrowRight, Check, Clock3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { labels, type Status } from '../domain/model';
export function Badge({ status }: { status: Status }) {
  const Icon = status === 'confirmed' ? Check : Clock3;
  return (
    <span className={'badge status-' + status}>
      <Icon size={13} />
      {labels[status]}
    </span>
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
