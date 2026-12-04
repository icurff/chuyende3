import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDownLeft,
  ArrowRight,
  CalendarCheck2,
  ClipboardList,
  Clock3,
  Search,
} from 'lucide-react';
import { usePortal } from '../data/PortalProvider';
import { formatDate, groupOf } from '../domain/model';
import { Badge, PageTitle } from '../components/ui';
const filters = [
  { id: 'all', label: 'Tất cả' },
  { id: 'waiting', label: 'Chờ xử lý' },
  { id: 'reply', label: 'Chờ phản hồi giờ mới' },
  { id: 'confirmed', label: 'Đã xác nhận' },
];
export function Reception() {
  const { db, catalog } = usePortal(),
    [query, setQuery] = useState(''),
    [filter, setFilter] = useState('all');
  if (!db) return null;
  const doctors = catalog
    .filter((c) => c.kind === 'doctor')
    .map((c) => ({
      id: c.id,
      name: String(c.data.name),
      specialty: String(c.data.specialty ?? ''),
    }));
  const found = db.requests.filter((r) =>
    [r.id, r.contactName, r.patientName].some((v) =>
      v.toLocaleLowerCase('vi').includes(query.trim().toLocaleLowerCase('vi')),
    ),
  );
  const count = (id: string) =>
    id === 'all' ? found.length : found.filter((r) => groupOf(r) === id).length;
  const visible = found.filter((r) => filter === 'all' || groupOf(r) === filter);
  return (
    <>
      <PageTitle eyebrow="KHÔNG GIAN LỄ TÂN" title="Mỗi yêu cầu, một bước chăm sóc.">
        Kiểm tra lịch, phản hồi người đặt và xác nhận giờ khám trong cùng một nơi.
      </PageTitle>
      <div className="stats-grid">
        {[
          {
            id: 'waiting',
            label: 'Cần xử lý',
            icon: ClipboardList,
            caption: 'Yêu cầu mới hoặc đã phản hồi',
            tone: 'sage',
          },
          {
            id: 'reply',
            label: 'Chờ người đặt',
            icon: ArrowDownLeft,
            caption: 'Đã gửi đề nghị thời gian khác',
            tone: 'lilac',
          },
          {
            id: 'confirmed',
            label: 'Đã xác nhận',
            icon: CalendarCheck2,
            caption: 'Đã chốt khung giờ khám',
            tone: 'sand',
          },
        ].map((s) => (
          <button
            className={'stat-card ' + (filter === s.id ? 'stat-selected' : '')}
            key={s.id}
            onClick={() => setFilter(s.id)}
          >
            <div>
              <span>{s.label}</span>
              <strong>{count(s.id).toString().padStart(2, '0')}</strong>
              <small>{s.caption}</small>
            </div>
            <span className={'stat-icon ' + s.tone}>
              <s.icon size={23} />
            </span>
          </button>
        ))}
      </div>
      <section className="card reception-card">
        <div className="list-heading">
          <div>
            <h2>Danh sách yêu cầu</h2>
            <p className="muted small">Kiểm tra và xử lý yêu cầu đặt lịch</p>
          </div>
          <span className="small muted">
            <Clock3 size={14} />
            Dữ liệu hiện hành
          </span>
        </div>
        <div className="list-toolbar">
          <div className="filter-tabs" aria-label="Lọc trạng thái">
            {filters.map((f) => (
              <button
                key={f.id}
                className={filter === f.id ? 'active' : ''}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
                <span>{count(f.id)}</span>
              </button>
            ))}
          </div>
          <label className="search-box">
            <Search size={17} />
            <input
              aria-label="Tìm yêu cầu"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm mã hoặc tên…"
            />
          </label>
        </div>
        {visible.length ? (
          <div className="request-results">
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>NGƯỜI KHÁM / MÃ YÊU CẦU</th>
                    <th>BÁC SĨ</th>
                    <th>NGÀY / GIỜ MONG MUỐN</th>
                    <th>TRẠNG THÁI</th>
                    <th>
                      <span className="sr-only">Thao tác</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((r) => (
                    <tr key={r.id}>
                      <td>
                        <strong>{r.patientName}</strong>
                        <code>{r.id}</code>
                        <small className="muted">Liên hệ: {r.contactName}</small>
                      </td>
                      <td>
                        <span className="table-doctor">
                          {doctors.find((d) => d.id === r.doctorId)?.name}
                        </span>
                        <small className="muted">
                          {doctors.find((d) => d.id === r.doctorId)?.specialty}
                        </small>
                      </td>
                      <td>
                        <strong className="table-date">{formatDate(r.date)}</strong>
                        <small>
                          {r.requestedTime}
                          {r.confirmedTime && r.confirmedTime !== r.requestedTime
                            ? ' → Chốt ' + r.confirmedTime
                            : ''}
                        </small>
                      </td>
                      <td>
                        <Badge status={r.status} />
                      </td>
                      <td>
                        <Link
                          className="table-action"
                          aria-label={'Xem ' + r.id}
                          to={'/tiep-nhan/' + r.id}
                        >
                          <ArrowRight size={19} />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mobile-request-list">
              {visible.map((r) => (
                <Link className="mobile-request" key={r.id} to={'/tiep-nhan/' + r.id}>
                  <div className="mobile-request-heading">
                    <strong>{r.patientName}</strong>
                    <ArrowRight size={17} />
                  </div>
                  <code>{r.id}</code>
                  <Badge status={r.status} />
                  <div className="mobile-request-footer">
                    <span>{doctors.find((d) => d.id === r.doctorId)?.name}</span>
                    <span>
                      {formatDate(r.date)} ? {r.requestedTime}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ) : (
          <div className="list-empty">
            <Search size={27} />
            <h3>
              {db.requests.length ? 'Không có yêu cầu khớp bộ lọc' : 'Chưa có yêu cầu đặt lịch'}
            </h3>
            <p className="muted">
              {db.requests.length
                ? 'Thử từ khóa hoặc trạng thái khác.'
                : 'Gửi một yêu cầu từ màn đặt lịch để bắt đầu.'}
            </p>
          </div>
        )}
        <div className="table-footer">
          <span>
            Hiển thị {visible.length} / {found.length} yêu cầu khớp từ khóa
          </span>
          <span>Số đếm được tính trước bộ lọc trạng thái</span>
        </div>
      </section>
      <div className="staff-footnote">
        <span className="icon-tile">
          <ClipboardList size={20} />
        </span>
        <div>
          <strong>Đồng ý đổi giờ vẫn cần lễ tân xác nhận.</strong>
          <p>Yêu cầu và đề nghị chưa giữ chỗ. Hệ thống kiểm tra lại lịch ngay trước khi chốt.</p>
        </div>
      </div>
    </>
  );
}
