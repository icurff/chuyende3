import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CalendarDays,
  Check,
  Clock3,
  Heart,
  MapPin,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { usePortal } from '../data/PortalProvider';
import { DoctorAvatar, Heading, NoData, Notice, SearchInput, Section } from './ui';
import { money, num, val, type CatalogItem } from './types';
export function DoctorCard({ doctor }: { doctor: CatalogItem }) {
  const { entries, saveEntry } = usePortal(),
    [error, setError] = useState(''),
    [busy, setBusy] = useState(false);
  const saved = entries.find(
      (e) => e.kind === 'preference' && val(e, 'favoriteDoctorId') === doctor.id,
    ),
    favorite = saved?.data.saved === true;
  async function toggle() {
    if (busy) return;
    setBusy(true);
    setError('');
    try {
      await saveEntry('preference', { favoriteDoctorId: doctor.id, saved: !favorite }, saved);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể lưu bác sĩ.');
    } finally {
      setBusy(false);
    }
  }
  return (
    <article className="physician-card">
      <div className="physician-visual">
        <DoctorAvatar doctor={doctor} />
        <button
          className={'favorite-button ' + (favorite ? 'saved' : '')}
          onClick={() => void toggle()}
          aria-label={favorite ? 'Bỏ lưu bác sĩ' : 'Lưu bác sĩ'}
          aria-pressed={favorite}
          disabled={busy}
        >
          <Heart size={17} fill={favorite ? 'currentColor' : 'none'} />
        </button>
        <span className="verified-label">
          <ShieldCheck size={12} />
          Hồ sơ bác sĩ
        </span>
      </div>
      <div className="physician-content">
        <span className="specialty">{val(doctor, 'specialty')}</span>
        <Link to={'/bac-si/' + doctor.id}>
          <h3>{val(doctor, 'name')}</h3>
        </Link>
        <p>
          {num(doctor, 'experience')} năm kinh nghiệm · {val(doctor, 'education', 'Y khoa')}
        </p>
        <div className="physician-meta">
          <span>
            <MapPin size={13} />
            An Tâm Healthcare
          </span>
          <strong>{money(num(doctor, 'fee'))}</strong>
        </div>
        <div className="physician-actions">
          <Link className="button secondary" to={'/bac-si/' + doctor.id}>
            Xem hồ sơ
          </Link>
          <Link className="button" to={'/dat-lich?doctor=' + doctor.id}>
            Đặt lịch <ArrowRight size={14} />
          </Link>
        </div>
        <Notice error>{error}</Notice>
      </div>
    </article>
  );
}
export function Doctors() {
  const { catalog, entries } = usePortal(),
    [params] = useSearchParams(),
    [query, setQuery] = useState(params.get('q') ?? ''),
    [specialty, setSpecialty] = useState(params.get('specialty') ?? 'Tất cả'),
    [favorite, setFavorite] = useState(false);
  useEffect(() => {
    setQuery(params.get('q') ?? '');
    setSpecialty(params.get('specialty') ?? 'Tất cả');
  }, [params]);
  const all = catalog.filter((c) => c.kind === 'doctor' && c.data.active !== false);
  const specialties = ['Tất cả', ...new Set(all.map((d) => val(d, 'specialty')))];
  const filtered = all.filter(
    (d) =>
      (specialty === 'Tất cả' || val(d, 'specialty') === specialty) &&
      [val(d, 'name'), val(d, 'specialty')].some((s) =>
        s.toLocaleLowerCase('vi').includes(query.trim().toLocaleLowerCase('vi')),
      ) &&
      (!favorite ||
        entries.some(
          (e) => e.kind === 'preference' && val(e, 'favoriteDoctorId') === d.id && e.data.saved,
        )),
  );
  return (
    <>
      <Heading
        overline="ĐỘI NGŨ CHUYÊN MÔN"
        title="Tìm bác sĩ đồng hành cùng bạn"
        description="Khám phá chuyên khoa, xem hồ sơ và lựa chọn lịch khám phù hợp."
      />
      <div className="catalog-toolbar">
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Tìm tên bác sĩ hoặc chuyên khoa"
        />
        <button
          className={'button secondary ' + (favorite ? 'selected' : '')}
          onClick={() => setFavorite(!favorite)}
        >
          <Heart size={16} />
          {favorite ? 'Đang xem đã lưu' : 'Bác sĩ đã lưu'}
        </button>
      </div>
      <div className="pill-filters">
        {specialties.map((s) => (
          <button
            className={specialty === s ? 'active' : ''}
            key={s}
            onClick={() => setSpecialty(s)}
          >
            {s}
          </button>
        ))}
      </div>
      <div className="results-caption">{filtered.length} bác sĩ phù hợp</div>
      {filtered.length ? (
        <div className="physician-grid">
          {filtered.map((d) => (
            <DoctorCard key={d.id} doctor={d} />
          ))}
        </div>
      ) : (
        <NoData title="Không tìm thấy bác sĩ">Thử một chuyên khoa hoặc từ khóa khác.</NoData>
      )}
    </>
  );
}
export function DoctorDetail() {
  const { id } = useParams(),
    { catalog, entries, saveEntry } = usePortal(),
    [error, setError] = useState(''),
    [review, setReview] = useState(''),
    [rating, setRating] = useState('5'),
    [notice, setNotice] = useState('');
  const doctor = catalog.find((c) => c.kind === 'doctor' && c.id === id && c.data.active !== false);
  if (!doctor)
    return (
      <NoData
        title="Không tìm thấy bác sĩ"
        action={
          <Link className="button" to="/bac-si">
            Danh sách bác sĩ
          </Link>
        }
      />
    );
  const facility = catalog.find((c) => c.id === val(doctor, 'facilityId'));
  const reviews = entries.filter(
    (e) => e.kind === 'review' && val(e, 'doctorId') === id && e.data.approved === true,
  );
  return (
    <>
      <Link className="text-link back-link" to="/bac-si">
        ← Đội ngũ bác sĩ
      </Link>
      <div className="doctor-profile-hero card">
        <DoctorAvatar doctor={doctor} large />
        <div>
          <span className="specialty">{val(doctor, 'specialty')}</span>
          <Heading title={val(doctor, 'name')} description={val(doctor, 'description')} />
          <div className="profile-credentials">
            <span>
              <ShieldCheck size={16} />
              {val(doctor, 'education')}
            </span>
            <span>
              <Stethoscope size={16} />
              {num(doctor, 'experience')} năm kinh nghiệm
            </span>
            <span>
              <Building2 size={16} />
              {val(facility, 'name', 'An Tâm Healthcare')}
            </span>
          </div>
        </div>
        <div className="doctor-fee">
          <span>Phí khám tham khảo</span>
          <strong>{money(num(doctor, 'fee'))}</strong>
          <Link className="button" to={'/dat-lich?doctor=' + id}>
            <CalendarDays size={16} />
            Đặt lịch với bác sĩ
          </Link>
        </div>
      </div>
      <div className="portal-two-column">
        <div>
          <Section title="Giới thiệu bác sĩ">
            <div className="card prose">
              <p>{val(doctor, 'about')}</p>
              <h3>Lĩnh vực chuyên môn</h3>
              <p>{val(doctor, 'specialty')}</p>
              <h3>Học vấn & kinh nghiệm</h3>
              <p>
                {val(doctor, 'education')} · {num(doctor, 'experience')} năm kinh nghiệm
              </p>
            </div>
          </Section>
          <Section title="Chia sẻ sau thăm khám">
            {reviews.length ? (
              reviews.map((r) => (
                <article className="card review-card" key={r.id}>
                  <strong>{val(r, 'authorName', 'Người bệnh')}</strong>
                  <span>{'★'.repeat(num(r, 'rating'))}</span>
                  <p>{val(r, 'body')}</p>
                </article>
              ))
            ) : (
              <div className="card">
                <NoData title="Chưa có đánh giá được công bố">
                  Đánh giá được hiển thị sau khi quản trị viên duyệt.
                </NoData>
              </div>
            )}
          </Section>
        </div>
        <aside>
          <Section title="Thông tin lịch khám">
            <div className="card prose">
              <h3>
                <Clock3 size={16} />
                Thời gian làm việc
              </h3>
              <p>{val(doctor, 'schedule')}</p>
              <h3>
                <MapPin size={16} />
                Địa điểm
              </h3>
              <p>
                {val(facility, 'name')}
                <br />
                {val(facility, 'address')}
              </p>
              {facility ? (
                <Link className="text-link" to={'/co-so-y-te/' + facility.id}>
                  Xem cơ sở <ArrowRight size={14} />
                </Link>
              ) : (
                <p className="muted">Thông tin cơ sở chưa được cập nhật.</p>
              )}
            </div>
          </Section>
          <Section title="Gửi đánh giá">
            <form
              className="card"
              onSubmit={async (e) => {
                e.preventDefault();
                setError('');
                try {
                  await saveEntry('review', {
                    doctorId: id,
                    rating: Number(rating),
                    body: review.trim(),
                    authorName: 'Người bệnh',
                    approved: false,
                  });
                  setReview('');
                  setNotice('Đánh giá đã được gửi và đang chờ duyệt.');
                } catch (err) {
                  setError(err instanceof Error ? err.message : 'Không thể gửi.');
                }
              }}
            >
              <label>
                Mức đánh giá
                <select value={rating} onChange={(e) => setRating(e.target.value)}>
                  {[5, 4, 3, 2, 1].map((n) => (
                    <option key={n}>{n}</option>
                  ))}
                </select>
              </label>
              <label>
                Nội dung
                <textarea
                  value={review}
                  onChange={(e) => setReview(e.target.value)}
                  required
                  placeholder="Chia sẻ trải nghiệm thăm khám của bạn."
                />
              </label>
              <button className="button full">Gửi đánh giá</button>
              <Notice error>{error}</Notice>
              <Notice>{notice}</Notice>
            </form>
          </Section>
        </aside>
      </div>
    </>
  );
}
export function Facilities() {
  const { catalog } = usePortal(),
    [query, setQuery] = useState('');
  const list = catalog.filter(
    (c) =>
      c.kind === 'facility' &&
      c.data.active !== false &&
      val(c, 'name').toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <Heading
        overline="MẠNG LƯỚI CHĂM SÓC"
        title="Không gian chăm sóc dành cho bạn"
        description="Xem thông tin cơ sở, chuyên khoa và đội ngũ bác sĩ trước khi đặt lịch."
      />
      <SearchInput value={query} onChange={setQuery} placeholder="Tìm cơ sở y tế" />
      <div className="facility-grid">
        {list.map((f) => (
          <article className="card facility-card" key={f.id}>
            <div className={'facility-art ' + val(f, 'color')}>
              <Building2 size={65} />
              <span>AN TÂM</span>
              <i />
              <i />
            </div>
            <span className="specialty">{val(f, 'tag')}</span>
            <h2>{val(f, 'name')}</h2>
            <p>
              <MapPin size={15} />
              {val(f, 'address')}
            </p>
            <p>
              <Clock3 size={15} />
              {val(f, 'hours')}
            </p>
            <Link className="button secondary full" to={'/co-so-y-te/' + f.id}>
              Khám phá cơ sở <ArrowRight size={16} />
            </Link>
          </article>
        ))}
      </div>
      {!list.length && <NoData title="Không tìm thấy cơ sở" />}
    </>
  );
}
export function FacilityDetail() {
  const { id } = useParams(),
    { catalog } = usePortal();
  const f = catalog.find(
    (c) => c.kind === 'facility' && c.id === id && c.data.active !== false,
  );
  if (!f) return <NoData title="Không tìm thấy cơ sở" />;
  return (
    <>
      <Heading overline="CƠ SỞ Y TẾ" title={val(f, 'name')} description={val(f, 'description')} />
      <div className="card facility-detail">
        <div className={'facility-art ' + val(f, 'color')}>
          <Building2 size={80} />
          <span>AN TÂM HEALTHCARE</span>
        </div>
        <div className="prose">
          <h2>Thông tin cơ sở</h2>
          <p>
            <MapPin size={17} />
            {val(f, 'address')}
          </p>
          <p>
            <Clock3 size={17} />
            {val(f, 'hours')}
          </p>
          <p>{val(f, 'phone')}</p>
          <p className="muted">
            Địa chỉ và số liên hệ của cơ sở cần được nhóm xác nhận trước khi công bố.
          </p>
        </div>
      </div>
      <Section title="Bác sĩ tại cơ sở">
        {catalog.some(
          (c) => c.kind === 'doctor' && val(c, 'facilityId') === id && c.data.active !== false,
        ) ? (
          <div className="physician-grid">
            {catalog
              .filter(
                (c) => c.kind === 'doctor' && val(c, 'facilityId') === id && c.data.active !== false,
              )
              .map((d) => (
                <DoctorCard doctor={d} key={d.id} />
              ))}
          </div>
        ) : (
          <NoData title="Chưa có bác sĩ đang nhận lịch tại cơ sở này" />
        )}
      </Section>
    </>
  );
}
export function Services() {
  const { catalog } = usePortal();
  const services = catalog.filter((c) => c.kind === 'service' && c.data.active !== false);
  return (
    <>
      <Heading
        overline="DỊCH VỤ CHĂM SÓC"
        title="Chăm sóc đúng nhu cầu của bạn"
        description="Thông tin dịch vụ và phí tham khảo được quản lý từ cùng danh mục của cơ sở."
      />
      <div className="service-grid">
        {services.map((s) => (
          <article key={s.id} className="card service-card">
              <span className="service-symbol">
                <Stethoscope size={27} />
              </span>
              <span className="specialty">{val(s, 'specialty')}</span>
              <h2>{val(s, 'name')}</h2>
              <p>{val(s, 'description')}</p>
              <div className="service-price">
                <strong>{money(num(s, 'price'))}</strong>
                <span>
                  <Clock3 size={14} />
                  {num(s, 'duration')} phút
                </span>
              </div>
              <Link
                className="button secondary full"
                to={'/bac-si?specialty=' + encodeURIComponent(val(s, 'specialty'))}
              >
                Chọn bác sĩ <ArrowRight size={16} />
              </Link>
            </article>
          ))}
      </div>
      {!services.length && <NoData title="Chưa có dịch vụ đang được cung cấp" />}
      <div className="info-panel">
        <Check size={19} />
        <p>
          Phí khám được hiển thị để bạn tham khảo. Chi phí phát sinh và chỉ định chuyên môn cần được
          cơ sở xác nhận.
        </p>
      </div>
    </>
  );
}
