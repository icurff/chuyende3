import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, FileSearch, Search } from 'lucide-react';
import { usePortal } from '../data/PortalProvider';
import { Badge, PageTitle } from '../components/ui';
export function Lookup() {
  const [id, setId] = useState(''),
    navigate = useNavigate(),
    { db } = usePortal();
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (id.trim()) navigate('/yeu-cau/' + encodeURIComponent(id.trim().toUpperCase()));
  };
  return (
    <>
      <PageTitle eyebrow="THEO DÕI TỪNG BƯỚC" title="Yêu cầu của bạn đang ở đâu?">
        Nhập mã đã lưu sau khi gửi để xem trạng thái và phản hồi giờ khám.
      </PageTitle>
      <div className="lookup-layout">
        <section className="card lookup-card">
          <span className="empty-icon">
            <FileSearch size={30} />
          </span>
          <h2>Tra cứu yêu cầu đặt lịch</h2>
          <p className="muted">Tra cứu các yêu cầu mà tài khoản của bạn có quyền truy cập.</p>
          <form onSubmit={submit}>
            <label>
              Mã yêu cầu
              <input
                name="requestId"
                value={id}
                onChange={(e) => setId(e.target.value)}
                placeholder="YC-XXXXXXXX"
                required
                autoComplete="off"
              />
            </label>
            <button className="button full">
              <Search size={17} />
              Tra cứu yêu cầu
            </button>
          </form>
          <p className="small muted">
            Mã yêu cầu đi kèm quyền tài khoản; bạn không thể xem yêu cầu của người khác.
          </p>
        </section>
        <section className="sample-records">
          <span className="eyebrow">YÊU CẦU GẦN ĐÂY</span>
          <h2>Các yêu cầu của bạn</h2>
          <p className="muted">Theo dõi phản hồi và giờ khám đã được xác nhận.</p>
          {db?.requests.slice(0, 4).map((r) => (
            <button key={r.id} onClick={() => navigate('/yeu-cau/' + r.id)} className="sample-row">
              <div>
                <strong>{r.patientName}</strong>
                <code>{r.id}</code>
                <Badge status={r.status} />
              </div>
              <ArrowRight size={18} />
            </button>
          ))}
          {db?.requests.length === 0 && <p>Chưa có yêu cầu. Hãy gửi một yêu cầu mới.</p>}
        </section>
      </div>
    </>
  );
}
