import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FileText, Plus, Save } from 'lucide-react';
import { usePortal } from '../../data/PortalProvider';
import { wasEntryWriteRejected } from '../entryErrors';
import {
  readPendingLabUpload,
  storePendingLabUpload,
  type PendingLabUpload,
} from '../pendingLabUpload';
import { Badge, QueueBadge } from '../../components/ui';
import { formatDate } from '../../domain/model';
import { EditModal, Heading, NoData, Notice, type Field } from '../ui';
import { val, type Entry } from '../types';
import {
  assignedDoctorIds,
  explainError,
  isMockBackend,
  LAB_FILE_MAX,
  openLabWindow,
  reconcileLabUpload,
  uploadLabFile,
  validateLabFile,
  type UploadStage,
} from '../staffApi';
import { UnlinkedDoctorNotice } from './Schedule';

const recordFields: Field[] = [
  { name: 'title', label: 'Tên phiếu khám', required: true },
  { name: 'complaint', label: 'Lý do khám', type: 'textarea', required: true },
  {
    name: 'assessment',
    label: 'Nhận định / kết luận của bác sĩ',
    type: 'textarea',
    required: true,
  },
  { name: 'plan', label: 'Hướng dẫn theo dõi', type: 'textarea', required: true },
  { name: 'prescription', label: 'Đơn thuốc và hướng dẫn đã kê', type: 'textarea' },
];
const labFields: Field[] = [
  { name: 'title', label: 'Tên kết quả', required: true },
  {
    name: 'type',
    label: 'Loại tài liệu',
    options: ['Xét nghiệm', 'Chẩn đoán hình ảnh', 'Tài liệu khác'],
    required: true,
  },
  { name: 'description', label: 'Ghi chú kết quả', type: 'textarea' },
];
const stageText: Record<UploadStage, string> = {
  idle: '',
  uploading: 'Đang tải tệp lên kho riêng tư…',
  saving: 'Đang lưu thông tin kết quả…',
  cleaning: 'Lưu thất bại — đang dọn tệp chưa gắn…',
  done: 'Đã lưu kết quả.',
  error: 'Chưa lưu được kết quả.',
};

/** FE2-07/08 — Phiếu khám, đơn thuốc và tệp kết quả cho đúng lượt được phân công. */
export function ClinicalRecords() {
  const { db, catalog, entries, profile, saveEntry, reload } = usePortal(),
    [params, setParams] = useSearchParams(),
    [message, setMessage] = useState(''),
    [fileError, setFileError] = useState(''),
    [editing, setEditing] = useState(false),
    [labForm, setLabForm] = useState(false),
    [file, setFile] = useState<File | null>(null),
    [stage, setStage] = useState<UploadStage>('idle'),
    [progress, setProgress] = useState(0),
    [pendingState, setPendingState] = useState<PendingLabUpload | null>(() =>
      readPendingLabUpload(profile?.id),
    ),
    [recovering, setRecovering] = useState(false);
  const requestId = params.get('request') ?? '';
  const isAdmin = profile?.role === 'admin';
  const mine = assignedDoctorIds(catalog, profile?.id);
  const requests = (db?.requests ?? [])
    .filter((r) => r.status === 'confirmed' && (isAdmin || mine.includes(r.doctorId)))
    .sort((a, b) => b.date.localeCompare(a.date));
  const r = requests.find((x) => x.id === requestId);
  const old = entries.find((e) => e.kind === 'record' && val(e, 'requestId') === requestId);
  const labs = entries.filter((e) => e.kind === 'lab' && val(e, 'requestId') === requestId);
  const checkin = r
    ? entries.find((e) => e.kind === 'checkin' && val(e, 'requestId') === r.id)
    : undefined;
  const canWrite = !!checkin && ['examining', 'completed'].includes(val(checkin, 'status'));
  const pendingUpload = pendingState?.ownerId === profile?.id ? pendingState : null;
  useEffect(() => {
    setPendingState(readPendingLabUpload(profile?.id));
  }, [profile?.id]);
  function rememberPending(item: PendingLabUpload | null) {
    setPendingState(item);
    const ownerId = item?.ownerId ?? profile?.id;
    if (ownerId && !storePendingLabUpload(ownerId, item))
      setFileError(
        'Không lưu được tham chiếu khôi phục trong phiên này. Hãy kiểm tra tệp trước khi tải lại trang.',
      );
  }

  const select = (id: string) => {
    setMessage('');
    setFileError('');
    setParams(id ? { request: id } : {}, { replace: true });
  };
  async function saveRecord(data: Record<string, unknown>) {
    if (!r) return;
    // requestId lấy từ phiếu đã lưu (bất biến) — không cho đổi liên kết sang yêu cầu khác.
    const linkedId = old ? val(old, 'requestId') : r.id;
    try {
      await saveEntry(
        'record',
        {
          ...data,
          requestId: linkedId,
          patientName: r.patientName,
          patientProfileId: r.patientProfileId,
          doctorId: r.doctorId,
          doctorName: val(
            catalog.find((c) => c.id === r.doctorId),
            'name',
          ),
          date: r.date,
          status: 'completed',
        },
        old,
      );
    } catch (err) {
      // EditModal giữ nguyên nội dung đã nhập khi lỗi.
      throw Error(explainError(err));
    }
    setMessage(
      'Đã lưu phiếu khám' +
        (old ? ' (phiên bản mới)' : '') +
        '. Lượt khám được đánh dấu hoàn tất; người bệnh xem theo quyền tài khoản.',
    );
  }
  async function saveLab(data: Record<string, unknown>) {
    if (!r || !profile) return;
    if (pendingUpload) throw Error('Hãy kiểm tra lại tệp đã tải trước khi lưu lần nữa.');
    const invalid = validateLabFile(file);
    if (invalid) throw Error(invalid);
    let uploaded = { filePath: '', fileData: '' };
    try {
      if (file) {
        setStage('uploading');
        setProgress(0);
        uploaded = await uploadLabFile(profile.id, file, setProgress);
      }
      setStage('saving');
      await saveEntry('lab', {
        ...data,
        requestId: r.id,
        patientName: r.patientName,
        patientProfileId: r.patientProfileId,
        date: r.date,
        fileName: file?.name ?? '',
        fileType: file?.type ?? '',
        fileSize: file?.size ?? 0,
        filePath: uploaded.filePath,
        // Chỉ chế độ cục bộ mới giữ data URL; cloud để trống (server từ chối nội dung tệp trong JSON).
        fileData: uploaded.fileData,
        status: 'available',
      });
      setStage('done');
      setMessage('Đã lưu kết quả "' + String(data.title) + '".');
    } catch (err) {
      if (uploaded.filePath) {
        setStage('cleaning');
        let outcome: 'linked' | 'removed' | 'pending' = 'pending';
        try {
          outcome = await reconcileLabUpload(uploaded.filePath, {
            rejected: wasEntryWriteRejected(err),
          });
        } catch {
          // Keep the file if lookup or cleanup cannot establish an outcome.
        }
        if (outcome === 'linked') {
          await reload();
          setStage('done');
          setMessage('Đã kiểm tra: kết quả và tệp đã được lưu.');
          return;
        }
        if (outcome === 'pending') {
          rememberPending({ ownerId: profile.id, filePath: uploaded.filePath, requestId: r.id });
          setStage('error');
          throw Error(
            explainError(err) +
              ' Chưa xác nhận được kết quả lưu. Tệp được giữ lại; hãy kiểm tra lại, không tải thêm bản sao.',
          );
        }
      }
      setStage('error');
      throw Error(explainError(err));
    }
  }
  async function recoverUpload() {
    if (!pendingUpload || recovering) return;
    setRecovering(true);
    setFileError('');
    try {
      const outcome = await reconcileLabUpload(pendingUpload.filePath);
      if (outcome === 'pending') {
        setStage('error');
        setFileError(
          'Chưa thấy kết quả lưu. Tệp vẫn được giữ; thử kiểm tra lại sau hoặc nhờ quản trị đối chiếu.',
        );
        return;
      }
      rememberPending(null);
      if (outcome === 'linked') {
        await reload();
        setParams({ request: pendingUpload.requestId }, { replace: true });
        setStage('done');
        setLabForm(false);
        setMessage('Đã kiểm tra: kết quả của ' + pendingUpload.requestId + ' và tệp đã được lưu.');
      } else {
        setStage('idle');
        setMessage('Đã dọn tệp cục bộ chưa lưu. Bạn có thể lưu lại kết quả.');
      }
    } catch (err) {
      setFileError('Chưa xử lý được tệp đã tải. ' + explainError(err));
    } finally {
      setRecovering(false);
    }
  }
  async function open(e: Entry) {
    setFileError('');
    try {
      await openLabWindow(e);
    } catch (err) {
      setFileError(explainError(err));
    }
  }
  return (
    <>
      <Heading
        overline="HỒ SƠ CHUYÊN MÔN"
        title="Phiếu khám & đơn thuốc"
        description="Lưu kết quả cho đúng lịch khám được phân công. Nội dung chuyên môn do bác sĩ nhập."
      />
      {pendingUpload && !labForm && (
        <section className="card" role="alert">
          <h2>Tệp kết quả đang chờ kiểm tra</h2>
          <p>
            Yêu cầu {pendingUpload.requestId} chưa rõ kết quả lưu. Tệp được giữ lại; không tải thêm
            bản sao.
          </p>
          <button
            type="button"
            className="button secondary"
            disabled={recovering}
            onClick={() => void recoverUpload()}
          >
            {recovering ? 'Đang kiểm tra tệp…' : 'Kiểm tra lại tệp'}
          </button>
          <Notice error>{fileError}</Notice>
        </section>
      )}
      {profile?.role === 'doctor' && !mine.length && <UnlinkedDoctorNotice />}
      <section className="card">
        <label>
          Chọn lịch khám đã xác nhận
          <select value={r ? requestId : ''} onChange={(e) => select(e.target.value)}>
            <option value="">Chọn người bệnh / mã yêu cầu</option>
            {requests.map((x) => {
              const q = entries.find((e) => e.kind === 'checkin' && val(e, 'requestId') === x.id);
              return (
                <option value={x.id} key={x.id}>
                  {x.patientName} · {formatDate(x.date)} {x.confirmedTime} · {x.id}
                  {q
                    ? ' · ' +
                      (val(q, 'status') === 'completed'
                        ? 'đã khám'
                        : val(q, 'status') === 'examining'
                          ? 'đang khám'
                          : 'đang chờ')
                    : ''}
                </option>
              );
            })}
          </select>
        </label>
      </section>
      {requestId && !r && (
        <Notice error>
          Không tìm thấy lịch đã xác nhận được phân công với mã {requestId}. Hệ thống không mở yêu
          cầu khác thay thế.
        </Notice>
      )}
      {r ? (
        <>
          <section className="card prose">
            <div className="section-title">
              <h2>{r.patientName}</h2>
              {checkin ? (
                <QueueBadge status={val(checkin, 'status')} />
              ) : (
                <Badge status={r.status} />
              )}
            </div>
            <p>
              {r.id} · {formatDate(r.date)} · {r.confirmedTime} ·{' '}
              <Link to={'/chuyen-mon/benh-nhan/' + r.id}>Xem thông tin yêu cầu</Link>
            </p>
            <p>Ghi chú từ người đặt: {r.note || 'Không có'}</p>
            {!canWrite && (
              <p className="warning-note">
                {checkin
                  ? 'Người bệnh đang chờ — cần được gọi vào khám trước khi lưu phiếu.'
                  : 'Người bệnh chưa được tiếp đón. Cần tiếp đón và gọi vào khám trước khi lưu phiếu.'}
              </p>
            )}
            <div className="inline-actions">
              <button className="button" disabled={!canWrite} onClick={() => setEditing(true)}>
                <Save size={16} />
                {old ? 'Chỉnh sửa phiếu khám' : 'Tạo phiếu khám'}
              </button>
              <button
                className="button secondary"
                onClick={() => {
                  setLabForm(true);
                  setFile(null);
                  setStage('idle');
                  setProgress(0);
                }}
              >
                <Plus size={16} />
                Thêm kết quả xét nghiệm
              </button>
            </div>
          </section>
          <Notice>{message}</Notice>
          {old && (
            <section className="card prose">
              <div className="section-title">
                <h2>{val(old, 'title')}</h2>
                <span className="soft-tag">Phiên bản {old.revision}</span>
              </div>
              {[
                ['complaint', 'Lý do khám'],
                ['assessment', 'Nhận định'],
                ['plan', 'Hướng dẫn'],
                ['prescription', 'Đơn thuốc'],
              ].map(([k, t]) => (
                <div key={k}>
                  <h3>{t}</h3>
                  <p className="pre-wrap">{val(old, k) || 'Chưa cập nhật'}</p>
                </div>
              ))}
            </section>
          )}
          <section className="card prose">
            <h2>Kết quả & tệp đính kèm</h2>
            <Notice error>{fileError}</Notice>
            {labs.length ? (
              <ul className="clinical-lab-list">
                {labs.map((e) => (
                  <li key={e.id}>
                    <div>
                      <strong>{val(e, 'title')}</strong>
                      <small className="muted">
                        {val(e, 'type')}
                        {val(e, 'fileName') && ' · ' + val(e, 'fileName')}
                      </small>
                    </div>
                    {val(e, 'filePath') || val(e, 'fileData') ? (
                      <button className="button secondary" onClick={() => void open(e)}>
                        <FileText size={15} /> Mở tệp
                      </button>
                    ) : (
                      <span className="muted small">Không có tệp</span>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="muted">Chưa có kết quả cho lượt khám này.</p>
            )}
            <p className="muted small">
              Tệp lưu ở kho riêng tư; mở bằng liên kết tạm 60 giây
              {isMockBackend ? ' (chế độ cục bộ: mô phỏng)' : ''}.
            </p>
          </section>
        </>
      ) : (
        !requestId && (
          <NoData title="Chọn một lịch khám để bắt đầu">
            Chỉ các lịch đã xác nhận và được phân công cho tài khoản mới hiển thị.
          </NoData>
        )
      )}
      {editing && r && (
        <EditModal
          title={old ? 'Cập nhật phiếu khám' : 'Lưu kết quả thăm khám'}
          fields={recordFields}
          initial={{ title: 'Phiếu khám ' + r.patientName, ...old?.data }}
          onClose={() => setEditing(false)}
          onSave={saveRecord}
        >
          <p className="muted small">
            Mã yêu cầu: <code>{old ? val(old, 'requestId') : r.id}</code> (không thể đổi sau khi
            lưu).
          </p>
        </EditModal>
      )}
      {labForm && r && (
        <EditModal
          title="Thêm kết quả xét nghiệm"
          fields={labFields}
          onClose={() => setLabForm(false)}
          onSave={saveLab}
          canClose={!recovering}
          cancelLabel={pendingUpload ? 'Đóng và giữ tệp' : 'Hủy'}
          saveDisabled={!!pendingUpload}
        >
          <label className="field-space">
            Tệp kết quả (PDF/PNG/JPG, tối đa {LAB_FILE_MAX / 1024 / 1024}MB, không bắt buộc)
            <input
              type="file"
              accept=".pdf,.png,.jpg,.jpeg,application/pdf,image/png,image/jpeg"
              disabled={!!pendingUpload}
              onChange={(e) => {
                setFile(e.target.files?.[0] ?? null);
                setStage('idle');
              }}
            />
          </label>
          {pendingUpload && (
            <div role="alert">
              <p>
                Tệp vừa tải chưa được xác nhận lưu hoặc dọn. Hãy kiểm tra lại trước khi đóng hoặc
                tải tệp khác.
              </p>
              <button
                type="button"
                className="button secondary"
                disabled={recovering}
                onClick={() => void recoverUpload()}
              >
                {recovering ? 'Đang kiểm tra tệp…' : 'Kiểm tra lại tệp'}
              </button>
              <Notice error>{fileError}</Notice>
            </div>
          )}
          {file && validateLabFile(file) && <Notice error>{validateLabFile(file)}</Notice>}
          {stage !== 'idle' && (
            <div className="upload-progress" role="status" aria-live="polite">
              <progress max={100} value={stage === 'uploading' ? progress : 100} />
              <span>{stageText[stage]}</span>
            </div>
          )}
        </EditModal>
      )}
    </>
  );
}
