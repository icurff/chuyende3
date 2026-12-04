import { useRef, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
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
import { useDemo } from '../data/DemoProvider';
import { available, doctors, formatDate, slots } from '../domain/model';
import { ErrorMessage, Forward, PageTitle, StepTitle } from '../components/ui';
const dates = ['2026-12-07', '2026-12-08', '2026-12-09', '2026-12-10', '2026-12-11'];
export function Booking() {
  const { db, run } = useDemo(),
    navigate = useNavigate();
  const [doctorId, setDoctor] = useState(doctors[0].id),
    [date, setDate] = useState(dates[0]),
    [time, setTime] = useState('');
  const [contactName, setContactName] = useState(''),
    [phone, setPhone] = useState(''),
    [patientName, setPatientName] = useState(''),
    [self, setSelf] = useState(true),
    [note, setNote] = useState('');
  const [error, setError] = useState(''),
    [busy, setBusy] = useState(false);
  const submissionId = useRef(crypto.randomUUID()),
    operationId = useRef(crypto.randomUUID()),
    signature = useRef('');
  const doctor = doctors.find((d) => d.id === doctorId)!;
  if (!db) return null;
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const input = {
      doctorId,
      date,
      requestedTime: time,
      contactName,
      phone,
      patientName: self ? contactName : patientName,
      note,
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
      const r = run({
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
              description="Danh sách bác sĩ giả định phục vụ demo."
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
              description="Lịch mẫu cố định · mỗi khung giờ có một chỗ."
            />
            <div className="date-header">
              <strong>Tháng 12, 2026</strong>
              <span className="muted small">Tuần lịch mẫu</span>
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
                  <span>Tháng 12</span>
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
                  disabled={!available(db, doctorId, date, t)}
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
              description="Vui lòng chỉ nhập thông tin giả cho bản demo."
            />
            <div className="form-grid">
              <label>
                Người liên hệ <span className="required">*</span>
                <input
                  name="contactName"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  autoComplete="off"
                  required
                  placeholder="Ví dụ: Nguyễn An (mẫu)"
                />
              </label>
              <label>
                Số liên hệ <span className="required">*</span>
                <input
                  name="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  autoComplete="off"
                  placeholder="Ví dụ: SỐ-DEMO"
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
                Tên người được khám <span className="required">*</span>
                <input
                  name="patientName"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  required
                  placeholder="Họ và tên người khám (mẫu)"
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
                placeholder="Ghi chú tình huống demo; không nhập bệnh án hoặc thông tin nhạy cảm."
              />
            </label>
            <p className="muted small">
              Số liên hệ chỉ kiểm tra không bỏ trống trong demo; chưa xác minh số thật.
            </p>
          </section>
        </div>
        <aside className="booking-summary">
          <div className="card summary-card">
            <div className="summary-heading">
              <CalendarDays size={20} />
              <h2>Yêu cầu của bạn</h2>
            </div>
            <span className="summary-label">PHÒNG KHÁM MÔ PHỎNG</span>
            <h3>An Tâm Healthcare</h3>
            <p className="muted small">
              <MapPin size={14} />
              Không phải cơ sở khám đang hoạt động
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
              Dữ liệu chỉ lưu trên trình duyệt này.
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
