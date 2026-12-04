import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, FileSearch, Search } from 'lucide-react';
import { useDemo } from '../data/DemoProvider';
import { Badge, PageTitle } from '../components/ui';
export function Lookup() {
  const [id, setId] = useState(''),
    navigate = useNavigate(),
    { db } = useDemo();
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
          <p className="muted">Chỉ tra cứu dữ liệu của phiên demo trên trình duyệt này.</p>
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
            Chưa có đăng nhập hoặc bảo vệ dữ liệu người dùng thật. Chỉ sử dụng dữ liệu giả.
          </p>
        </section>
        <section className="sample-records">
          <span className="eyebrow">THỬ CONCEPT</span>
          <h2>Mở một yêu cầu trong demo</h2>
          <p className="muted">
            Các yêu cầu dưới đây là dữ liệu mô phỏng, không phải lịch khám thật.
          </p>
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
          {db?.requests.length === 0 && <p>Phiên demo đang trống. Hãy gửi một yêu cầu mới.</p>}
        </section>
      </div>
    </>
  );
}
