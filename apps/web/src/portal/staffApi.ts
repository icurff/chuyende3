/**
 * Lớp adapter cho các màn lễ tân / bác sĩ / quản trị (TV2).
 *
 * Mọi chỗ cần backend mà hiện chưa có (hoặc chỉ chạy khi có Supabase) đi qua file này,
 * để màn hình không gọi trực tiếp localStorage hay RPC. Mỗi hàm có nhánh:
 *   - cloud: gọi RPC/Storage thật đã có trong supabase/migrations (do TV3 phụ trách);
 *   - mock: chạy khi chưa cấu hình Supabase, đánh dấu `MOCK` và liệt kê trong MOCK_ENDPOINTS.md.
 *
 * Khi TV3 hoàn thành backend, chỉ cần thay nhánh mock trong file này; màn hình giữ nguyên.
 */
import { supabase } from '../lib/supabase';
import type { Request } from '../domain/model';
import { num, today, val, type CatalogItem, type Entry, type Role } from './types';

export const isMockBackend = !supabase;

/* ------------------------------------------------------------------ */
/* Tài khoản & vai trò (FE2-10)                                        */
/* ------------------------------------------------------------------ */
export type Account = { id: string; display_name: string; role: Role; phone: string };

const MOCK_ACCOUNTS_KEY = 'antam.mock.accounts.v1';
const mockAccountSeed: Account[] = [
  { id: 'local-admin', display_name: 'Quản trị viên (mẫu)', role: 'admin', phone: '' },
  {
    id: 'local-reception',
    display_name: 'Nhân viên tiếp nhận (mẫu)',
    role: 'reception',
    phone: '',
  },
  { id: 'local-patient', display_name: 'Nguyễn An (mẫu)', role: 'patient', phone: '' },
  { id: 'doctor-lan', display_name: 'BS. Nguyễn Ngọc Lan (mẫu)', role: 'doctor', phone: '' },
  { id: 'doctor-minh', display_name: 'BS. Trần Hoàng Minh (mẫu)', role: 'doctor', phone: '' },
  { id: 'doctor-ha', display_name: 'BS. Lê Thanh Hà (mẫu)', role: 'doctor', phone: '' },
  { id: 'doctor-khoa', display_name: 'BS. Phạm Anh Khoa (mẫu)', role: 'doctor', phone: '' },
  { id: 'doctor-thao', display_name: 'BS. Võ Phương Thảo (mẫu)', role: 'doctor', phone: '' },
  { id: 'doctor-huy', display_name: 'BS. Đặng Quang Huy (mẫu)', role: 'doctor', phone: '' },
  { id: 'mock-new-user', display_name: 'Tài khoản mới đăng ký (mẫu)', role: 'patient', phone: '' },
];
function readMockAccounts(): Account[] {
  try {
    const raw = localStorage.getItem(MOCK_ACCOUNTS_KEY);
    if (raw) return JSON.parse(raw) as Account[];
  } catch {
    /* dữ liệu mock hỏng → khởi tạo lại */
  }
  localStorage.setItem(MOCK_ACCOUNTS_KEY, JSON.stringify(mockAccountSeed));
  return structuredClone(mockAccountSeed);
}
const delay = (ms = 250) => new Promise((r) => setTimeout(r, ms));

/** Cloud: rpc('portal_admin_users'). Mock: danh sách tài khoản mẫu cục bộ. */
export async function listAccounts(actorRole: Role | undefined): Promise<Account[]> {
  if (supabase) {
    const result = await supabase.rpc('portal_admin_users');
    if (result.error) throw Error(result.error.message);
    return (result.data ?? []) as Account[];
  }
  // MOCK: portal_admin_users
  await delay();
  if (actorRole !== 'admin') throw Error('Administrator authorization required');
  return readMockAccounts().sort((a, b) => a.display_name.localeCompare(b.display_name, 'vi'));
}

/** Cloud: rpc('portal_set_role'). Mock mô phỏng đúng 3 luật của server: quyền admin, stale, admin cuối. */
export async function setAccountRole(
  actorRole: Role | undefined,
  targetId: string,
  newRole: Role,
  expectedRole: Role,
) {
  if (supabase) {
    const result = await supabase.rpc('portal_set_role', {
      target_id: targetId,
      new_role: newRole,
      expected_role: expectedRole,
    });
    if (result.error) throw Error(result.error.message);
    return;
  }
  // MOCK: portal_set_role
  await delay();
  if (actorRole !== 'admin') throw Error('Administrator authorization required');
  const list = readMockAccounts();
  const target = list.find((a) => a.id === targetId);
  if (!target || target.role !== expectedRole) throw Error('Role changed; reload before updating');
  if (
    target.role === 'admin' &&
    newRole !== 'admin' &&
    list.filter((a) => a.role === 'admin').length <= 1
  )
    throw Error('Cannot demote the last administrator');
  target.role = newRole;
  localStorage.setItem(MOCK_ACCOUNTS_KEY, JSON.stringify(list));
}

/** Danh sách UUID tài khoản đang có vai trò bác sĩ — dùng để kiểm tra liên kết doctor ở FE2-09. */
export async function listDoctorAccounts(actorRole: Role | undefined) {
  const all = await listAccounts(actorRole);
  return all.filter((a) => a.role === 'doctor');
}

/** Dịch lỗi server (tiếng Anh) sang câu hướng dẫn cho nhân viên. */
export function explainError(err: unknown): string {
  const message =
    err instanceof Error
      ? err.message
      : typeof err === 'object' && err && 'message' in err
        ? String((err as { message: unknown }).message)
        : String(err);
  const map: [RegExp, string][] = [
    [
      /Slot is no longer available|không còn khả dụng|hết chỗ/i,
      'Giờ này vừa hết chỗ. Yêu cầu không thay đổi — hãy đề nghị giờ khác.',
    ],
    [
      /Cannot replace the current proposal|Chưa thể đề nghị vòng mới/i,
      'Đang có vòng đề nghị chờ phản hồi; không thể ghi đè.',
    ],
    [
      /Invalid alternative slot|Chọn giờ thay thế/i,
      'Giờ thay thế phải còn trống, khác giờ hiện tại và có lý do.',
    ],
    [/Cannot cancel|Không thể hủy/i, 'Không thể hủy lịch đã qua, đã tiếp đón hoặc đã khám.'],
    [
      /Staff authorization|không có quyền/i,
      'Vai trò hiện tại không có quyền thực hiện thao tác này.',
    ],
    [
      /Stale revision|revision conflict|đã thay đổi|changed; reload/i,
      'Dữ liệu đã được người khác cập nhật. Hãy tải lại và xem bản mới trước khi lưu.',
    ],
    [/last administrator/i, 'Không thể hạ quyền quản trị viên cuối cùng.'],
    [/Administrator authorization/i, 'Chỉ quản trị viên được thực hiện thao tác này.'],
    [/already checked in|đã được tiếp đón/i, 'Lịch này đã được tiếp đón trước đó.'],
    [/Only confirmed appointments|đúng ngày/i, 'Chỉ tiếp đón lịch đã xác nhận và đúng ngày khám.'],
    [
      /Check-in and examination|gọi vào khám|bắt đầu khám/i,
      'Cần tiếp đón và gọi vào khám trước khi lưu phiếu.',
    ],
    [/Assigned doctor|không được phân công/i, 'Tài khoản không được phân công cho lịch khám này.'],
    [/Doctor account is not authorized/i, 'UID chưa phải tài khoản có vai trò bác sĩ.'],
    [/Facility not found/i, 'Mã cơ sở chưa tồn tại.'],
    [/Invalid queue transition/i, 'Trạng thái hàng chờ không cho phép thao tác này.'],
    [/Cannot reassign/i, 'Không được đổi mã yêu cầu của phiếu/lượt đã lưu.'],
    [
      /Failed to fetch|NetworkError/i,
      'Mất kết nối. Thao tác chưa được xác nhận lưu — hãy kiểm tra lại trước khi thử.',
    ],
  ];
  return map.find(([re]) => re.test(message))?.[1] ?? message.replace(/^Error:\s*/, '');
}

/* ------------------------------------------------------------------ */
/* Tiếp đón & hàng chờ (FE2-06)                                         */
/* ------------------------------------------------------------------ */
type SaveEntry = (
  kind: Entry['kind'],
  data: Entry['data'],
  existing?: Entry,
  options?: { ownerId?: string; peerId?: string },
) => Promise<Entry>;

/** Chuẩn hoá nội dung máy quét (ANTAM:YC-xxxx, khoảng trắng, chữ thường). */
export function parseTicketCode(raw: string) {
  return raw
    .trim()
    .replace(/^ANTAM:/i, '')
    .replace(/\s+/g, '')
    .toUpperCase();
}

/**
 * Cloud: portal_save_entry(kind='checkin') — server khoá theo ngày, tự cấp queueNumber và bỏ qua
 * mọi số do client gửi. Mock: tự tính số kế tiếp trên dữ liệu cục bộ.
 */
export async function checkInRequest(saveEntry: SaveEntry, request: Request, entries: Entry[]) {
  const payload: Record<string, unknown> = {
    requestId: request.id,
    patientName: request.patientName,
    patientProfileId: request.patientProfileId,
    doctorId: request.doctorId,
    date: request.date,
    status: 'waiting',
  };
  if (!supabase) {
    // MOCK: cấp số hàng chờ phía server
    payload.queueNumber =
      Math.max(
        0,
        ...entries
          .filter((e) => e.kind === 'checkin' && val(e, 'date') === request.date)
          .map((e) => num(e, 'queueNumber')),
      ) + 1;
  }
  return saveEntry('checkin', payload);
}

export const queueLabels: Record<string, string> = {
  waiting: 'Đang chờ',
  examining: 'Đang khám',
  completed: 'Đã khám',
};

/* ------------------------------------------------------------------ */
/* Tệp kết quả (FE2-08)                                                 */
/* ------------------------------------------------------------------ */
export const LAB_FILE_TYPES = ['application/pdf', 'image/png', 'image/jpeg'];
export const LAB_FILE_MAX = 2 * 1024 * 1024;
export function validateLabFile(file: File | null): string {
  if (!file) return '';
  if (!LAB_FILE_TYPES.includes(file.type)) return 'Chỉ nhận tệp PDF, PNG hoặc JPG.';
  if (file.size > LAB_FILE_MAX) return 'Tệp vượt quá 2MB.';
  if (file.size === 0) return 'Tệp rỗng.';
  return '';
}
export type UploadStage = 'idle' | 'uploading' | 'saving' | 'cleaning' | 'done' | 'error';

/**
 * Tải tệp lên bucket private `medical-documents`.
 * Cloud: supabase.storage.upload (supabase-js không báo % tiến trình nên chỉ báo theo giai đoạn).
 * Mock: đọc tệp thành data URL để xem lại cục bộ — KHÔNG dùng cho cloud (server từ chối fileData).
 */
export async function uploadLabFile(ownerId: string, file: File, onProgress: (p: number) => void) {
  const error = validateLabFile(file);
  if (error) throw Error(error);
  if (supabase) {
    const ext = (file.name.split('.').at(-1) ?? 'bin').toLowerCase();
    const filePath = ownerId + '/' + crypto.randomUUID() + '.' + ext;
    onProgress(10);
    const result = await supabase.storage
      .from('medical-documents')
      .upload(filePath, file, { contentType: file.type, upsert: false });
    if (result.error) throw Error(result.error.message);
    onProgress(100);
    return { filePath, fileData: '' };
  }
  // MOCK: storage upload
  const fileData = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onprogress = (e) =>
      e.lengthComputable && onProgress(Math.round((e.loaded / e.total) * 90));
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(Error('Không đọc được tệp.'));
    reader.readAsDataURL(file);
  });
  onProgress(100);
  return { filePath: 'mock://' + crypto.randomUUID() + '/' + file.name, fileData };
}

/** Dọn tệp đã tải nhưng chưa gắn được vào bản ghi lab (tránh orphan). */
export async function removeLabFile(filePath: string) {
  if (!filePath) return;
  if (supabase && !filePath.startsWith('mock://')) {
    const result = await supabase.storage.from('medical-documents').remove([filePath]);
    if (result.error) throw Error(result.error.message);
  }
  // MOCK: dữ liệu nằm trong JSON cục bộ nên không có gì để dọn.
}

/** Resolve an uncertain save before deleting a possibly linked attachment. */
export async function reconcileLabUpload(
  filePath: string,
  options: { rejected?: boolean } = {},
): Promise<'linked' | 'removed' | 'pending'> {
  if (supabase && !filePath.startsWith('mock://')) {
    const result = await supabase
      .from('portal_entries')
      .select('id')
      .eq('kind', 'lab')
      .eq('data->>filePath', filePath)
      .limit(1);
    if (result.error) throw Error(result.error.message);
    if (result.data?.length) return 'linked';
    // An empty read can precede a delayed commit. Only a definite RPC rollback
    // permits cleanup; timeouts, parse failures and missing responses do not.
    if (!options.rejected) return 'pending';
  }
  await removeLabFile(filePath);
  return 'removed';
}

/** Cloud: signed URL 60 giây. Mock: data URL đã lưu cục bộ. */
export async function openLabFile(entry: Entry): Promise<string> {
  const path = val(entry, 'filePath');
  if (supabase && path && !path.startsWith('mock://')) {
    const { data, error } = await supabase.storage
      .from('medical-documents')
      .createSignedUrl(path, 60);
    if (error || !data?.signedUrl) throw Error(error?.message ?? 'Không tạo được liên kết tạm.');
    return data.signedUrl;
  }
  // MOCK: signed URL
  const local = val(entry, 'fileData');
  if (!local) throw Error('Kết quả này chưa có tệp đính kèm.');
  return local;
}

/* ------------------------------------------------------------------ */
/* Phân công bác sĩ                                                     */
/* ------------------------------------------------------------------ */
export function assignedDoctorIds(catalog: CatalogItem[], profileId?: string) {
  return catalog
    .filter((c) => c.kind === 'doctor' && !!profileId && val(c, 'userId') === profileId)
    .map((c) => c.id);
}
/** Kiểm tra UI: vai trò có được thấy yêu cầu này không. Server/RLS vẫn là nơi quyết định. */
export function canSeeRequest(
  role: Role | undefined,
  request: Request,
  catalog: CatalogItem[],
  profileId?: string,
) {
  if (role === 'admin' || role === 'reception') return true;
  if (role === 'doctor') return assignedDoctorIds(catalog, profileId).includes(request.doctorId);
  return false;
}
export const isToday = (date: string) => date === today();

/** Reserve the tab during the click, then navigate after private URL resolution. */
export async function openLabWindow(entry: Entry): Promise<void> {
  const tab = window.open('about:blank', '_blank');
  if (!tab)
    throw Error(
      'Tr\u00ecnh duy\u1ec7t \u0111\u00e3 ch\u1eb7n c\u1eeda s\u1ed5. H\u00e3y cho ph\u00e9p m\u1edf t\u1ec7p v\u00e0 th\u1eed l\u1ea1i.',
    );
  tab.opener = null;
  let objectUrl = '';
  try {
    let url = await openLabFile(entry);
    if (url.startsWith('data:')) {
      const response = await fetch(url);
      objectUrl = URL.createObjectURL(await response.blob());
      url = objectUrl;
    }
    tab.location.replace(url);
    if (objectUrl) {
      const disposable = objectUrl;
      window.setTimeout(() => URL.revokeObjectURL(disposable), 60_000);
    }
  } catch (error) {
    tab.close();
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    throw error;
  }
}
