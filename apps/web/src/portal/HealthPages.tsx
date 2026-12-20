import { useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Download,
  FileHeart,
  FileText,
  FlaskConical,
  Pencil,
  Pill,
  Plus,
  Trash2,
} from 'lucide-react';
import { usePortal } from '../data/PortalProvider';
import {
  EditModal,
  EntryFacts,
  Heading,
  NoData,
  Notice,
  SearchInput,
  Section,
  type Field,
} from './ui';
import { today, val, type Entry } from './types';
import { supabase } from '../lib/supabase';
const familyFields: Field[] = [
  { name: 'name', label: 'Họ và tên', required: true },
  {
    name: 'relation',
    label: 'Quan hệ',
    options: ['Bản thân', 'Cha', 'Mẹ', 'Vợ/chồng', 'Con', 'Anh/chị/em', 'Khác'],
    required: true,
  },
  { name: 'birthDate', label: 'Ngày sinh', type: 'date', required: true, max: today() },
  { name: 'gender', label: 'Giới tính', options: ['Nam', 'Nữ', 'Khác', 'Không muốn cung cấp'] },
  { name: 'phone', label: 'Số liên hệ', type: 'tel' },
  { name: 'bloodGroup', label: 'Nhóm máu', options: ['Chưa xác định', 'A', 'B', 'AB', 'O'] },
  { name: 'allergies', label: 'Dị ứng cần lưu ý', type: 'textarea' },
];
export function Family() {
  const { entries, saveEntry, removeEntry } = usePortal(),
    [editing, setEditing] = useState<Entry | null | undefined>(undefined),
    [error, setError] = useState('');
  const list = entries.filter((e) => e.kind === 'family');
  return (
    <>
      <Heading
        overline="CẢ GIA ĐÌNH, CÙNG MỘT KHÔNG GIAN"
        title="Hồ sơ gia đình"
        description="Lưu thông tin người thân để đặt lịch và theo dõi chăm sóc thuận tiện hơn."
        action={
          <button className="button" onClick={() => setEditing(null)}>
            <Plus size={17} />
            Thêm thành viên
          </button>
        }
      />
      <Notice error>{error}</Notice>
      <div className="family-grid">
        {list.map((e) => (
          <article className="card member-card" key={e.id}>
            <div className="member-heading">
              <span className="member-avatar">
                {val(e, 'name').split(' ').at(-1)?.slice(0, 2).toUpperCase()}
              </span>
              <span className="soft-tag">{val(e, 'relation')}</span>
            </div>
            <h2>{val(e, 'name')}</h2>
            <p>
              {val(e, 'gender', 'Chưa cập nhật')} · {val(e, 'birthDate', 'Chưa có ngày sinh')}
            </p>
            <div className="member-note">
              <FileHeart size={16} />
              <span>Dị ứng: {val(e, 'allergies', 'Chưa cập nhật')}</span>
            </div>
            <div className="inline-actions">
              <Link className="button secondary" to={'/gia-dinh/' + e.id}>
                Xem hồ sơ <ArrowRight size={14} />
              </Link>
              <button
                className="icon-button"
                aria-label={'Sửa ' + val(e, 'name')}
                onClick={() => setEditing(e)}
              >
                <Pencil size={17} />
              </button>
              <button
                className="icon-button danger"
                aria-label={'Xóa ' + val(e, 'name')}
                onClick={() => {
                  if (
                    window.confirm(
                      'Xóa hồ sơ thành viên này? Các phiếu khám cũ vẫn giữ thông tin lúc khám.',
                    )
                  )
                    void removeEntry(e).catch((err) => setError(String(err)));
                }}
              >
                <Trash2 size={17} />
              </button>
            </div>
          </article>
        ))}
        <button className="add-member-card" onClick={() => setEditing(null)}>
          <span>
            <Plus size={27} />
          </span>
          <strong>Thêm người thân</strong>
          <small>Chăm sóc những người bạn yêu thương</small>
        </button>
      </div>
      {editing !== undefined && (
        <EditModal
          title={editing ? 'Chỉnh sửa hồ sơ' : 'Thêm thành viên gia đình'}
          fields={familyFields.map((field) =>
            field.name === 'relation' &&
            entries.some(
              (e) =>
                e.kind === 'family' && e.id !== editing?.id && val(e, 'relation') === 'Bản thân',
            )
              ? { ...field, options: field.options?.filter((option) => option !== 'Bản thân') }
              : field,
          )}
          initial={editing?.data}
          onClose={() => setEditing(undefined)}
          onSave={(data) => saveEntry('family', data, editing ?? undefined)}
        />
      )}
    </>
  );
}
export function FamilyDetail() {
  const { id } = useParams(),
    { entries } = usePortal();
  const member = entries.find((e) => e.id === id && e.kind === 'family');
  if (!member) return <NoData title="Không tìm thấy thành viên" />;
  const records = entries.filter(
    (e) => e.kind === 'record' && val(e, 'patientProfileId') === member.id,
  );
  return (
    <>
      <Heading
        overline="HỒ SƠ GIA ĐÌNH"
        title={val(member, 'name')}
        description={val(member, 'relation')}
        action={
          <Link className="button" to={'/dat-lich?member=' + member.id}>
            <Plus size={16} />
            Đặt lịch cho người thân
          </Link>
        }
      />
      <div className="card">
        <EntryFacts
          entry={member}
          fields={[
            ['name', 'Họ và tên'],
            ['birthDate', 'Ngày sinh'],
            ['gender', 'Giới tính'],
            ['phone', 'Liên hệ'],
            ['bloodGroup', 'Nhóm máu'],
            ['allergies', 'Dị ứng'],
          ]}
        />
      </div>
      <Section title="Lịch sử thăm khám">
        {records.length ? (
          <div className="records-grid">
            {records.map((e) => (
              <RecordCard entry={e} key={e.id} />
            ))}
          </div>
        ) : (
          <NoData title="Chưa có phiếu khám">
            Phiếu khám của thành viên sẽ được liên kết khi thông tin người khám trùng khớp.
          </NoData>
        )}
      </Section>
    </>
  );
}
export function RecordCard({ entry }: { entry: Entry }) {
  return (
    <Link to={'/ho-so-y-te/' + entry.id} className="card record-card">
      <span className="record-icon">
        <FileText size={23} />
      </span>
      <div>
        <span className="specialty">{val(entry, 'date')}</span>
        <h3>{val(entry, 'title', 'Phiếu khám')}</h3>
        <p>
          {val(entry, 'patientName')} · {val(entry, 'doctorName')}
        </p>
        <span className="soft-tag">Đã lưu hồ sơ</span>
      </div>
      <ArrowRight size={18} />
    </Link>
  );
}
export function Records() {
  const { entries } = usePortal(),
    [query, setQuery] = useState('');
  const list = entries.filter(
    (e) =>
      e.kind === 'record' &&
      [val(e, 'title'), val(e, 'patientName'), val(e, 'doctorName')]
        .join(' ')
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <Heading
        overline="THEO DÕI HÀNH TRÌNH CHĂM SÓC"
        title="Hồ sơ sức khỏe"
        description="Tập hợp phiếu khám, hướng dẫn theo dõi và đơn thuốc của bạn."
        action={
          <Link className="button secondary" to="/ket-qua">
            <FlaskConical size={16} />
            Kết quả xét nghiệm
          </Link>
        }
      />
      <SearchInput
        value={query}
        onChange={setQuery}
        placeholder="Tìm phiếu khám, người khám hoặc bác sĩ"
      />
      <div className="records-grid">
        {list.map((e) => (
          <RecordCard key={e.id} entry={e} />
        ))}
      </div>
      {!list.length && (
        <NoData title="Chưa có phiếu khám phù hợp">
          Hồ sơ sẽ xuất hiện khi bác sĩ lưu kết quả sau thăm khám.
        </NoData>
      )}
    </>
  );
}
export function RecordDetail() {
  const { id } = useParams(),
    { entries } = usePortal();
  const e = entries.find((item) => item.id === id && item.kind === 'record');
  if (!e) return <NoData title="Không tìm thấy phiếu khám" />;
  const exportText = () => {
    const content = [
      'An Tâm Healthcare',
      val(e, 'title'),
      ...[
        'patientName',
        'doctorName',
        'date',
        'complaint',
        'assessment',
        'plan',
        'prescription',
      ].map((k) => k + ': ' + val(e, k)),
    ].join('\n');
    const url = URL.createObjectURL(
      new Blob(['\ufeff' + content], { type: 'text/plain;charset=utf-8' }),
    );
    const a = document.createElement('a');
    a.href = url;
    a.download = 'phieu-kham-' + e.id + '.txt';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return (
    <>
      <Link className="text-link back-link" to="/ho-so-y-te">
        ← Hồ sơ sức khỏe
      </Link>
      <Heading
        overline="PHIẾU KHÁM"
        title={val(e, 'title', 'Thông tin thăm khám')}
        description={val(e, 'date')}
        action={
          <button className="button secondary" onClick={exportText}>
            <Download size={16} />
            Xuất thông tin
          </button>
        }
      />
      <div className="portal-two-column">
        <div className="card prose">
          <h2>Nội dung thăm khám</h2>
          {[
            ['complaint', 'Lý do khám'],
            ['assessment', 'Nhận định của bác sĩ'],
            ['plan', 'Hướng dẫn theo dõi'],
          ].map(([k, t]) => (
            <div key={k}>
              <h3>{t}</h3>
              <p className="pre-wrap">{val(e, k, 'Chưa cập nhật')}</p>
            </div>
          ))}
        </div>
        <aside className="card">
          <h2>Thông tin phiếu khám</h2>
          <EntryFacts
            entry={e}
            fields={[
              ['patientName', 'Người được khám'],
              ['doctorName', 'Bác sĩ'],
              ['date', 'Ngày khám'],
            ]}
          />
          <Link className="button secondary full" to={'/don-thuoc/' + e.id}>
            <Pill size={16} />
            Xem đơn thuốc
          </Link>
        </aside>
      </div>
    </>
  );
}
export function Prescription() {
  const { id } = useParams(),
    { entries } = usePortal();
  const e = entries.find((item) => item.id === id && item.kind === 'record');
  if (!e) return <NoData title="Không tìm thấy đơn thuốc" />;
  return (
    <>
      <Heading
        overline="ĐƠN THUỐC TRONG PHIẾU KHÁM"
        title="Đơn thuốc & hướng dẫn"
        description={val(e, 'patientName') + ' · ' + val(e, 'date')}
      />
      <div className="card prescription-sheet">
        <span className="record-icon">
          <Pill size={28} />
        </span>
        <h2>{val(e, 'doctorName')}</h2>
        <p className="pre-wrap">
          {val(e, 'prescription', 'Chưa có đơn thuốc được lưu trong phiếu khám.')}
        </p>
        <div className="info-panel">
          Sử dụng thuốc theo chỉ định của bác sĩ điều trị. Không tự thay đổi liều từ thông tin trên
          giao diện.
        </div>
        <Link className="button secondary" to="/tu-thuoc">
          Mở tủ thuốc <ArrowRight size={15} />
        </Link>
      </div>
    </>
  );
}
export function Labs() {
  const { entries } = usePortal(),
    [selected, setSelected] = useState<Entry | null>(null),
    [url, setUrl] = useState(''),
    [error, setError] = useState(''),
    [opening, setOpening] = useState(false),
    openVersion = useRef(0);
  const list = entries.filter((e) => e.kind === 'lab');
  async function open(e: Entry) {
    const version = ++openVersion.current;
    setSelected(e);
    setUrl('');
    setError('');
    setOpening(false);
    if (val(e, 'fileData')) {
      setUrl(val(e, 'fileData'));
      return;
    }
    if (val(e, 'filePath') && supabase) {
      setOpening(true);
      try {
        const result = await supabase.storage
          .from('medical-documents')
          .createSignedUrl(val(e, 'filePath'), 60);
        if (version !== openVersion.current) return;
        if (result.error) setError(result.error.message);
        else setUrl(result.data.signedUrl);
      } catch (err) {
        if (version === openVersion.current) setError(String(err));
      } finally {
        if (version === openVersion.current) setOpening(false);
      }
    }
  }
  return (
    <>
      <Heading
        overline="TÀI LIỆU SỨC KHỎE"
        title="Kết quả xét nghiệm & chẩn đoán hình ảnh"
        description="Xem các kết quả được bác sĩ lưu cho hồ sơ của bạn."
      />
      <div className="lab-list">
        {list.map((e) => (
          <article className="card lab-row" key={e.id}>
            <span className="record-icon">
              <FlaskConical size={25} />
            </span>
            <div>
              <span className="specialty">{val(e, 'type', 'Kết quả xét nghiệm')}</span>
              <h3>{val(e, 'title')}</h3>
              <p>
                {val(e, 'patientName')} · {val(e, 'date')}
              </p>
              <p className="muted">{val(e, 'description')}</p>
            </div>
            <button className="button secondary" onClick={() => void open(e)}>
              Xem kết quả <ArrowRight size={14} />
            </button>
          </article>
        ))}
      </div>
      {!list.length && (
        <NoData title="Chưa có kết quả">Kết quả sẽ hiển thị sau khi bác sĩ cập nhật.</NoData>
      )}
      {selected && (
        <div className="card file-viewer">
          <div className="section-title">
            <h2>{val(selected, 'title')}</h2>
            <button
              className="button secondary"
              onClick={() => {
                openVersion.current++;
                setSelected(null);
                setUrl('');
                setOpening(false);
              }}
            >
              Đóng kết quả
            </button>
          </div>
          <Notice error>{error}</Notice>
          {opening ? (
            <p role="status">Đang mở tệp kết quả…</p>
          ) : url ? (
            <a className="button" href={url} target="_blank" rel="noreferrer">
              Mở tệp kết quả <Download size={16} />
            </a>
          ) : error ? (
            <button className="button secondary" onClick={() => void open(selected)}>
              Thử lại
            </button>
          ) : (
            <NoData title="Chưa có tệp đính kèm">{val(selected, 'description')}</NoData>
          )}
        </div>
      )}
    </>
  );
}
const medicineFields: Field[] = [
  { name: 'name', label: 'Tên thuốc', required: true },
  { name: 'patientName', label: 'Người sử dụng', required: true },
  { name: 'quantity', label: 'Liều theo đơn đã được kê', required: true },
  { name: 'time', label: 'Giờ nhắc', type: 'time', required: true },
  { name: 'stock', label: 'Số lượng còn', type: 'number', min: '0', step: '1' },
  { name: 'expiry', label: 'Hạn sử dụng', type: 'date' },
  { name: 'instruction', label: 'Hướng dẫn theo đơn', type: 'textarea', required: true },
];
export function Medicines() {
  const { entries, saveEntry, removeEntry } = usePortal(),
    [editing, setEditing] = useState<Entry | null | undefined>(),
    [error, setError] = useState('');
  const list = entries.filter((e) => e.kind === 'medicine');
  return (
    <>
      <Heading
        overline="THEO DÕI THUỐC TẠI NHÀ"
        title="Tủ thuốc gia đình"
        description="Ghi lại thuốc theo đơn, số lượng và thời gian sử dụng."
        action={
          <button className="button" onClick={() => setEditing(null)}>
            <Plus size={16} />
            Thêm thuốc
          </button>
        }
      />
      <div className="pill-filters">
        <Link className="active" to="/tu-thuoc">
          Tủ thuốc
        </Link>
        <Link to="/nhat-ky-thuoc">Nhật ký sử dụng</Link>
      </div>
      <Notice error>{error}</Notice>
      <div className="medicine-grid">
        {list.map((e) => (
          <article className="card medicine-card" key={e.id}>
            <div className="section-title">
              <span className="quick-icon teal">
                <Pill size={25} />
              </span>
              <span className="soft-tag">{val(e, 'stock', '0')} còn lại</span>
            </div>
            <h2>{val(e, 'name')}</h2>
            <p>{val(e, 'patientName')}</p>
            <EntryFacts
              entry={e}
              fields={[
                ['quantity', 'Liều theo đơn'],
                ['time', 'Giờ nhắc'],
                ['expiry', 'Hạn dùng'],
              ]}
            />
            {val(e, 'expiry') && val(e, 'expiry') < today() && (
              <p className="field-error">Ngày hết hạn đã qua: {val(e, 'expiry')}</p>
            )}
            <p className="medicine-instruction">{val(e, 'instruction')}</p>
            <div className="inline-actions">
              <button className="button secondary" onClick={() => setEditing(e)}>
                <Pencil size={15} />
                Chỉnh sửa
              </button>
              <button
                className="icon-button danger"
                aria-label={'Xóa thuốc ' + val(e, 'name')}
                disabled={entries.some((d) => d.kind === 'dose' && val(d, 'medicineId') === e.id)}
                title={
                  entries.some((d) => d.kind === 'dose' && val(d, 'medicineId') === e.id)
                    ? 'Không thể xóa thuốc đã có lịch sử sử dụng.'
                    : 'Xóa thuốc'
                }
                onClick={() => {
                  if (window.confirm('Xóa thuốc khỏi tủ thuốc?'))
                    void removeEntry(e).catch((err) => setError(String(err)));
                }}
              >
                <Trash2 size={17} />
              </button>
            </div>
          </article>
        ))}
      </div>
      {!list.length && (
        <NoData title="Tủ thuốc đang trống">
          Thêm thông tin từ đơn bác sĩ đã kê để bắt đầu theo dõi.
        </NoData>
      )}
      {editing !== undefined && (
        <EditModal
          title={editing ? 'Chỉnh sửa thuốc' : 'Thêm thuốc theo đơn'}
          fields={medicineFields}
          initial={editing?.data}
          onClose={() => setEditing(undefined)}
          onSave={(data) => saveEntry('medicine', data, editing ?? undefined)}
        />
      )}
    </>
  );
}
export function MedicationLog() {
  const { entries, saveEntry } = usePortal(),
    [date, setDate] = useState(today()),
    [error, setError] = useState(''),
    [busyIds, setBusyIds] = useState<string[]>([]);
  const busyRef = useRef(new Set<string>());
  const meds = entries.filter((e) => e.kind === 'medicine'),
    taken = entries.filter(
      (e) =>
        e.kind === 'dose' &&
        val(e, 'date') === date &&
        e.data.taken === true &&
        meds.some((m) => m.id === val(e, 'medicineId')),
    );
  async function toggleDose(medicine: Entry, dose: Entry | undefined, checked: boolean) {
    if (busyRef.current.has(medicine.id)) return;
    busyRef.current.add(medicine.id);
    setBusyIds([...busyRef.current]);
    setError('');
    try {
      await saveEntry('dose', { medicineId: medicine.id, date, taken: !checked }, dose);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể lưu nhật ký sử dụng.');
    } finally {
      busyRef.current.delete(medicine.id);
      setBusyIds([...busyRef.current]);
    }
  }
  return (
    <>
      <Heading
        overline="MỖI NGÀY MỘT THÓI QUEN TỐT"
        title="Nhật ký sử dụng thuốc"
        description="Đánh dấu theo thực tế sử dụng; nhật ký không thay thế chỉ định của bác sĩ."
        action={
          <Link className="button secondary" to="/tu-thuoc">
            Về tủ thuốc
          </Link>
        }
      />
      <div className="card log-overview">
        <div>
          <span className="eyebrow">ĐÃ GHI NHẬN</span>
          <h2>
            {taken.length}/{meds.length}{' '}
            {date === today()
              ? 'lượt hôm nay'
              : 'lượt ngày ' +
                new Intl.DateTimeFormat('vi-VN').format(new Date(date + 'T12:00:00'))}
          </h2>
        </div>
        <label>
          Ngày theo dõi
          <input
            type="date"
            value={date}
            max={today()}
            onChange={(e) => e.target.value && setDate(e.target.value)}
          />
        </label>
      </div>
      <Notice error>{error}</Notice>
      <div className="medication-timeline">
        {meds.map((m) => {
          const dose = entries.find(
              (e) => e.kind === 'dose' && val(e, 'medicineId') === m.id && val(e, 'date') === date,
            ),
            checked = dose?.data.taken === true;
          return (
            <article className={'card medication-row ' + (checked ? 'taken' : '')} key={m.id}>
              <span className="medication-time">{val(m, 'time')}</span>
              <span className="quick-icon teal">
                <Pill size={23} />
              </span>
              <div>
                <h3>{val(m, 'name')}</h3>
                <p>
                  {val(m, 'quantity')} · {val(m, 'patientName')}
                </p>
              </div>
              <button
                className={'button ' + (checked ? 'secondary' : '')}
                disabled={busyIds.includes(m.id)}
                onClick={() => void toggleDose(m, dose, checked)}
              >
                <Check size={16} />
                {busyIds.includes(m.id)
                  ? 'Đang lưu…'
                  : checked
                    ? 'Đã ghi nhận'
                    : 'Ghi nhận đã dùng'}
              </button>
            </article>
          );
        })}
      </div>
      {!meds.length && (
        <NoData
          title="Chưa có lịch sử dụng"
          action={
            <Link className="button" to="/tu-thuoc">
              Thêm thuốc từ đơn
            </Link>
          }
        />
      )}
    </>
  );
}
