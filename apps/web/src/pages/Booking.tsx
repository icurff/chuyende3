import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  CalendarDays,
  Check,
  ChevronRight,
  Clock3,
  Info,
  MapPin,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { clinicAvailable } from '../portal/availability';
import { usePortal } from '../data/PortalProvider';
import { formatDate, slots } from '../domain/model';
import { ErrorMessage, Forward, PageTitle, StepTitle } from '../components/ui';
import { today, nextDays, val } from '../portal/types';
const dates = [today(), ...nextDays(4)];
export function Booking() {
  const { db, run, catalog, entries, profile } = usePortal(),
    navigate = useNavigate();
  const [params] = useSearchParams();
  const member = entries.find((e) => e.kind === 'family' && e.id === params.get('member'));
  const doctors = catalog
    .filter((c) => c.kind === 'doctor' && c.data.active !== false)
    .flatMap((c) => {
      const facility = catalog.find(
        (item) =>
          item.kind === 'facility' &&
          item.id === val(c, 'facilityId') &&
          item.data.active !== false,
      );
      if (!facility) return [];
      return [
        {
          id: c.id,
          name: val(c, 'name'),
          initials: val(c, 'initials', 'BS'),
          specialty: val(c, 'specialty'),
          description: val(c, 'description'),
          color: val(c, 'color', 'sage'),
          facilityName: val(facility, 'name'),
          facilityAddress: val(facility, 'address'),
        },
      ];
    });
  const [memberId, setMemberId] = useState(member?.id ?? '');
  const requestedDoctorId = params.get('doctor');
  const initialDoctorId = doctors.some((d) => d.id === requestedDoctorId)
    ? requestedDoctorId!
    : (doctors[0]?.id ?? '');
  const [doctorId, setDoctor] = useState(initialDoctorId),
    [date, setDate] = useState(dates[0]),
    [time, setTime] = useState('');
  const [contactName, setContactName] = useState(profile?.displayName ?? ''),
    [phone, setPhone] = useState(profile?.phone ?? ''),
    [patientName, setPatientName] = useState(member ? val(member, 'name') : ''),
    [self, setSelf] = useState(!member),
    [note, setNote] = useState('');
  const [error, setError] = useState(''),
    [busy, setBusy] = useState(false);
  const submissionId = useRef(crypto.randomUUID()),
    operationId = useRef(crypto.randomUUID()),
    signature = useRef('');
  const doctor = doctors.find((d) => d.id === doctorId) ?? doctors[0];
  useEffect(() => {
    const requested = params.get('doctor');
    const next = doctors.some((d) => d.id === requested) ? requested! : (doctors[0]?.id ?? '');
    if (next !== doctorId) {
      setDoctor(next);
      setTime('');
    }
  }, [params, catalog]);
  useEffect(() => {
    if (!params.has('member')) {
      setMemberId('');
      setPatientName('');
      setSelf(true);
      return;
    }
    const selected = entries.find(
      (entry) => entry.kind === 'family' && entry.id === params.get('member'),
    );
    setMemberId(selected?.id ?? '');
    setPatientName(selected ? val(selected, 'name') : '');
    setSelf(false);
  }, [params, entries]);
  if (!db) return null;
  if (!doctor)
    return (
      <section className="card empty">
        <h1>Chưa có bác sĩ mở lịch</h1>
        <p>Danh mục bác sĩ sẽ được hiển thị khi cơ sở cập nhật.</p>
      </section>
    );
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const selectedPatientName = self ? contactName : patientName;
    if (!contactName.trim()) {
      setError('Vui lòng nhập họ và tên người liên hệ.');
      return;
    }
    if (!phone.trim()) {
      setError('Vui lòng nhập số điện thoại liên hệ.');
      return;
    }
    if (!selectedPatientName.trim()) {
      setError('Vui lòng nhập họ và tên người được khám.');
      return;
    }
    if (memberId && !entries.some((entry) => entry.kind === 'family' && entry.id === memberId)) {
      setError('Hồ sơ người thân đã thay đổi. Vui lòng chọn lại hồ sơ.');
      return;
    }
    const input = {
      doctorId: doctor.id,
      date,
      requestedTime: time,
      contactName: contactName.trim(),
      phone: phone.trim(),
      patientName: selectedPatientName.trim(),
      note: note.trim(),
      patientProfileId: self
        ? entries.find((e) => e.kind === 'family' && val(e, 'relation') === 'Bản thân')?.id
        : memberId || undefined,
    };
    const next = JSON.stringify(input);
    if (signature.current && signature.current !== next) {
      submissionId.current = crypto.randomUUID();
      operationId.current = crypto.randomUUID();
    }
    signature.current = next;
    setError('');
    setBusy(true);
    try {
      const r = await run({
        type: 'create',
        input,
        submissionId: submissionId.current,
        operationId: operationId.current,
      });
      navigate('/yeu-cau/' + r.id);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Chưa gửi được yêu cầu.');
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <PageTitle
        eyebrow="CHĂM SÓC SỨC KHỎE, BẮT ĐẦU TỪ MỘT LỊCH HẸN"
        title="Đặt lịch khám, nhẹ nhàng hơn."
        action={
          <Link to="/tra-cuu" className="text-link">
            Đã có yêu cầu? Tra cứu <ChevronRight size={16} />
          </Link>
        }
      >
        Chọn bác sĩ và thời gian phù hợp. Lễ tân sẽ kiểm tra và phản hồi yêu cầu của bạn.
      </PageTitle>
      <div className="intro-strip">
        <span>
          <Stethoscope size={17} />
          Chọn bác sĩ
        </span>
        <ChevronRight size={15} />
        <span>
          <CalendarDays size={17} />
          Chọn thời gian
        </span>
        <ChevronRight size={15} />
        <span>
          <Check size={17} />
          Gửi yêu cầu
        </span>
        <span className="strip-note">Chỉ xác nhận sau khi lễ tân phản hồi</span>
      </div>
      <form className="booking-layout" onSubmit={submit}>
        <div className="booking-main">
          <section className="card">
            <StepTitle
              number="01"
              title="Bạn muốn khám với bác sĩ nào?"
              description="Lựa chọn chuyên khoa và bác sĩ phù hợp."
            />
            <div className="doctor-grid">
              {doctors.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  className={'doctor-card ' + (d.id === doctorId ? 'chosen' : '')}
                  aria-pressed={d.id === doctorId}
                  onClick={() => {
                    setDoctor(d.id);
                    setTime('');
                    setError('');
                  }}
                >
                  <span className={'doctor-avatar ' + d.color}>
                    {d.initials}
                    <Stethoscope size={15} />
                  </span>
                  <span className="selection-indicator">
                    {d.id === doctorId && <Check size={12} />}
                  </span>
                  <span className="specialty">{d.specialty}</span>
                  <strong>{d.name}</strong>
                  <span className="doctor-description">{d.description}</span>
                </button>
              ))}
            </div>
          </section>
          <section className="card">
            <StepTitle
              number="02"
              title="Chọn ngày và khung giờ"
              description="Chọn ngày và giờ mong muốn; lịch được kiểm tra trước khi xác nhận."
            />
            <div className="date-header">
              <strong>Lịch khám sắp tới</strong>
              <span className="muted small">Ngày khám</span>
            </div>
            <div className="date-grid">
              {dates.map((d) => (
                <button
                  className={'date-button ' + (date === d ? 'chosen' : '')}
                  key={d}
                  type="button"
                  aria-pressed={date === d}
                  onClick={() => {
                    setDate(d);
                    setTime('');
                    setError('');
                  }}
                >
                  <span>
                    {new Intl.DateTimeFormat('vi-VN', { weekday: 'short' }).format(
                      new Date(d + 'T12:00:00'),
                    )}
                  </span>
                  <strong>{d.slice(-2)}</strong>
                  <span>{d.slice(5, 7)}</span>
                </button>
              ))}
            </div>
            <div className="slot-header">
              <h3>
                <Clock3 size={16} />
                Khung giờ khám
              </h3>
              <span className="legend">
                <i />
                Còn chỗ <i className="unavailable" />
                Đã chốt
              </span>
            </div>
            <div className="slot-grid">
              {slots.map((t) => (
                <button
                  className={'slot ' + (time === t ? 'chosen' : '')}
                  type="button"
                  key={t}
                  disabled={!clinicAvailable(db, catalog, doctor.id, date, t)}
                  aria-pressed={time === t}
                  onClick={() => {
                    setTime(t);
                    setError('');
                  }}
                >
                  {t}
                  {time === t && <Check size={13} />}
                </button>
              ))}
            </div>
            <div className="subtle-note">
              <Info size={15} />
              Chọn giờ chưa giữ chỗ. Khung giờ sẽ được kiểm tra lại khi lễ tân xác nhận.
            </div>
          </section>
          <section className="card">
            <StepTitle
              number="03"
              title="Thông tin liên hệ và người khám"
              description="Thông tin người liên hệ có thể khác người được khám."
            />
            <div className="form-grid">
              <label>
                Người liên hệ <span className="required">*</span>
                <input
                  name="contactName"
                  maxLength={120}
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  autoComplete="off"
                  required
                  placeholder="Họ và tên người liên hệ"
                />
              </label>
              <label>
                Số liên hệ <span className="required">*</span>
                <input
                  name="phone"
                  type="tel"
                  maxLength={40}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  autoComplete="off"
                  placeholder="Số điện thoại liên hệ"
                />
              </label>
            </div>
            <fieldset className="patient-choice">
              <legend>Đặt lịch cho ai?</legend>
              <label>
                <input type="radio" name="for" checked={self} onChange={() => setSelf(true)} />
                Chính mình
              </label>
              <label>
                <input type="radio" name="for" checked={!self} onChange={() => setSelf(false)} />
                Người thân
              </label>
            </fieldset>
            {!self && (
              <label className="field-space">
                Chọn hồ sơ người thân
                <select
                  aria-label="Chọn hồ sơ người thân"
                  value={memberId}
                  onChange={(e) => {
                    setMemberId(e.target.value);
                    const selected = entries.find((m) => m.id === e.target.value);
                    setPatientName(selected ? val(selected, 'name') : '');
                  }}
                >
                  <option value="">Nhập thông tin người khác</option>
                  {entries
                    .filter((e) => e.kind === 'family')
                    .map((e) => (
                      <option value={e.id} key={e.id}>
                        {val(e, 'name')} · {val(e, 'relation')}
                      </option>
                    ))}
                </select>
              </label>
            )}
            {!self && (
              <label className="field-space">
                Tên người được khám <span className="required">*</span>
                <input
                  name="patientName"
                  maxLength={120}
                  value={patientName}
                  onChange={(e) => {
                    setPatientName(e.target.value);
                    setMemberId('');
                  }}
                  required
                  placeholder="Họ và tên người được khám"
                />
              </label>
            )}
            <label className="field-space">
              Ghi chú <span className="muted optional">Không bắt buộc</span>
              <textarea
                name="note"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Thông tin cần lưu ý cho lịch khám."
              />
            </label>
            <p className="muted small">Kiểm tra thông tin liên hệ trước khi gửi yêu cầu.</p>
          </section>
        </div>
        <aside className="booking-summary">
          <div className="card summary-card">
            <div className="summary-heading">
              <CalendarDays size={20} />
              <h2>Yêu cầu của bạn</h2>
            </div>
            <span className="summary-label">CƠ SỞ KHÁM</span>
            <h3>{doctor.facilityName}</h3>
            <p className="muted small">
              <MapPin size={14} />
              {doctor.facilityAddress || 'Địa chỉ cơ sở chưa được cập nhật'}
            </p>
            <hr />
            <div className="selected-doctor">
              <span className={'mini-avatar ' + doctor.color}>{doctor.initials}</span>
              <span>
                <strong>{doctor.name}</strong>
                <small>{doctor.specialty}</small>
              </span>
            </div>
            <dl>
              <div>
                <dt>Ngày mong muốn</dt>
                <dd>{formatDate(date)}</dd>
              </div>
              <div>
                <dt>Khung giờ</dt>
                <dd className={time ? 'time-value' : 'muted'}>{time || 'Chưa chọn giờ'}</dd>
              </div>
              <div>
                <dt>Người khám</dt>
                <dd>{(self ? contactName : patientName).trim() || 'Chưa nhập'}</dd>
              </div>
            </dl>
            <div className="pending-note">
              <Clock3 size={17} />
              <span>
                Đây là yêu cầu đặt lịch.
                <br />
                <strong>Chưa phải lịch đã xác nhận.</strong>
              </span>
            </div>
            <ErrorMessage>{error}</ErrorMessage>
            <button className="button full" type="submit" disabled={busy}>
              {busy ? 'Đang lưu…' : 'Gửi yêu cầu đặt lịch'}
              <Forward />
            </button>
            <div className="privacy-note">
              <ShieldCheck size={15} />
              Theo dõi phản hồi trong mục Lịch hẹn.
            </div>
          </div>
          <p className="summary-help">
            Sau khi gửi, hãy lưu mã yêu cầu để theo dõi phản hồi hoặc đề nghị đổi giờ.
          </p>
        </aside>
      </form>
    </>
  );
}
