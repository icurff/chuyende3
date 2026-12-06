import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowDownLeft,
  ArrowRight,
  CalendarCheck2,
  ClipboardList,
  Clock3,
  Search,
  X,
} from 'lucide-react';
import { usePortal } from '../data/PortalProvider';
import { formatDate } from '../domain/model';
import { Badge, PageTitle } from '../components/ui';
import {
  applyFilter,
  countByFilter,
  isReceptionFilter,
  receptionFilters,
  searchRequests,
  sortForDesk,
  timeSummary,
  type ReceptionFilter,
} from '../portal/staffFilters';
const detailPath = (id: string) => '/quan-ly/lich-hen/' + encodeURIComponent(id);
export function Reception() {
  const { db, catalog } = usePortal(),
    [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '',
    rawFilter = params.get('trang-thai'),
    filter: ReceptionFilter = isReceptionFilter(rawFilter) ? rawFilter : 'all';
  // Giữ từ khoá/bộ lọc trên URL để quay lại từ chi tiết vẫn đúng danh sách.
  const update = (next: { q?: string; filter?: ReceptionFilter }) => {
    const p = new URLSearchParams(params);
    const q = next.q ?? query,
      f = next.filter ?? filter;
    if (q) p.set('q', q);
    else p.delete('q');
    if (f !== 'all') p.set('trang-thai', f);
    else p.delete('trang-thai');
    setParams(p, { replace: true });
  };
  if (!db) return null;
  const doctorOf = (id: string) => catalog.find((c) => c.kind === 'doctor' && c.id === id);
  const found = searchRequests(db.requests, query);
  const counts = countByFilter(found);
  const visible = sortForDesk(applyFilter(found, filter));
  const back = '?' + params.toString();
  return (
    <>
      <PageTitle eyebrow="KHÔNG GIAN LỄ TÂN" title="Mỗi yêu cầu, một bước chăm sóc.">
        Kiểm tra lịch, phản hồi người đặt và xác nhận giờ khám trong cùng một nơi.
      </PageTitle>
      <div className="stats-grid">
        {[
          {
            id: 'waiting' as const,
            label: 'Cần xử lý',
            icon: ClipboardList,
            caption: 'Mới, đã đồng ý hoặc đã từ chối giờ mới',
            tone: 'sage',
          },
          {
            id: 'reply' as const,
            label: 'Chờ người đặt',
            icon: ArrowDownLeft,
            caption: 'Đã gửi đề nghị thời gian khác',
            tone: 'lilac',
          },
          {
            id: 'confirmed' as const,
            label: 'Đã xác nhận',
            icon: CalendarCheck2,
            caption: 'Đã chốt khung giờ khám',
            tone: 'sand',
          },
        ].map((s) => (
          <button
            className={'stat-card ' + (filter === s.id ? 'stat-selected' : '')}
            key={s.id}
            aria-pressed={filter === s.id}
            onClick={() => update({ filter: filter === s.id ? 'all' : s.id })}
          >
            <div>
              <span>{s.label}</span>
              <strong>{counts[s.id].toString().padStart(2, '0')}</strong>
              <small>{s.caption}</small>
            </div>
            <span className={'stat-icon ' + s.tone}>
              <s.icon size={23} aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>
      <section className="card reception-card">
        <div className="list-heading">
          <div>
            <h2>Danh sách yêu cầu</h2>
            <p className="muted small">Ưu tiên yêu cầu cần xử lý, sau đó theo ngày khám</p>
          </div>
          <span className="small muted">
            <Clock3 size={14} aria-hidden="true" />
            Dữ liệu hiện hành
          </span>
        </div>
        <div className="list-toolbar">
          <div className="filter-tabs" role="group" aria-label="Lọc trạng thái">
            {receptionFilters.map((f) => (
              <button
                key={f.id}
                className={filter === f.id ? 'active' : ''}
                aria-pressed={filter === f.id}
                onClick={() => update({ filter: f.id })}
              >
                {f.label}
                <span>{counts[f.id]}</span>
              </button>
            ))}
          </div>
          <label className="search-box">
            <Search size={17} aria-hidden="true" />
            <input
              aria-label="Tìm theo mã, tên người khám hoặc người liên hệ"
              value={query}
              onChange={(e) => update({ q: e.target.value })}
              placeholder="Tìm mã hoặc tên…"
            />
            {query && (
              <button
                type="button"
                className="icon-button clear-search"
                aria-label="Xoá từ khoá"
                onClick={() => update({ q: '' })}
              >
                <X size={15} />
              </button>
            )}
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
                    <th>NGÀY / GIỜ</th>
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
                          {String(doctorOf(r.doctorId)?.data.name ?? r.doctorId)}
                        </span>
                        <small className="muted">
                          {String(doctorOf(r.doctorId)?.data.specialty ?? '')}
                        </small>
                      </td>
                      <td>
                        <strong className="table-date">{formatDate(r.date)}</strong>
                        <small>{timeSummary(r)}</small>
                      </td>
                      <td>
                        <Badge status={r.status} />
                      </td>
                      <td>
                        <Link
                          className="table-action"
                          aria-label={'Xem chi tiết ' + r.id + ' — ' + r.patientName}
                          to={detailPath(r.id)}
                          state={{ back }}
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
                <Link className="mobile-request" key={r.id} to={detailPath(r.id)} state={{ back }}>
                  <div className="mobile-request-heading">
                    <strong>{r.patientName}</strong>
                    <ArrowRight size={17} aria-hidden="true" />
                  </div>
                  <code>{r.id}</code>
                  <small className="muted">Liên hệ: {r.contactName}</small>
                  <Badge status={r.status} />
                  <div className="mobile-request-footer">
                    <span>{String(doctorOf(r.doctorId)?.data.name ?? r.doctorId)}</span>
                    <span>
                      {formatDate(r.date)} · {timeSummary(r)}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ) : (
          <div className="list-empty" role="status">
            <Search size={27} aria-hidden="true" />
            <h3>
              {!db.requests.length
                ? 'Chưa có yêu cầu đặt lịch'
                : !found.length
                  ? 'Không có yêu cầu khớp từ khoá'
                  : 'Không có yêu cầu ở trạng thái này'}
            </h3>
            <p className="muted">
              {!db.requests.length
                ? 'Yêu cầu sẽ hiển thị khi người bệnh gửi từ màn đặt lịch.'
                : !found.length
                  ? 'Kiểm tra lại mã hoặc tên. Tìm kiếm chưa hỗ trợ bỏ dấu.'
                  : 'Chọn "Tất cả" để xem các yêu cầu khớp từ khoá ở trạng thái khác.'}
            </p>
            {(query || filter !== 'all') && (
              <button className="button secondary" onClick={() => update({ q: '', filter: 'all' })}>
                Xoá bộ lọc
              </button>
            )}
          </div>
        )}
        <div className="table-footer">
          <span>
            Hiển thị {visible.length} / {found.length} yêu cầu khớp từ khoá
            {counts.cancelled ? ` · ${counts.cancelled} đã hủy (chỉ trong "Tất cả")` : ''}
          </span>
          <span>Số đếm được tính sau từ khoá, trước bộ lọc trạng thái</span>
        </div>
      </section>
      <div className="staff-footnote">
        <span className="icon-tile">
          <ClipboardList size={20} aria-hidden="true" />
        </span>
        <div>
          <strong>Đồng ý đổi giờ vẫn cần lễ tân xác nhận.</strong>
          <p>Yêu cầu và đề nghị chưa giữ chỗ. Hệ thống kiểm tra lại lịch ngay trước khi chốt.</p>
        </div>
      </div>
    </>
  );
}
