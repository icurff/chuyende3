import { groupOf, type Request } from '../domain/model';

export const receptionFilters = [
  { id: 'all', label: 'Tất cả' },
  { id: 'waiting', label: 'Chờ xử lý' },
  { id: 'reply', label: 'Chờ người đặt' },
  { id: 'confirmed', label: 'Đã xác nhận' },
] as const;
export type ReceptionFilter = (typeof receptionFilters)[number]['id'];
export const isReceptionFilter = (v: string | null): v is ReceptionFilter =>
  receptionFilters.some((f) => f.id === v);

/**
 * BR-W19: trim từ khoá, không phân biệt hoa/thường, tìm theo mã / tên người khám / người liên hệ.
 * Count tính sau keyword, trước status filter. cancelled chỉ nằm trong "Tất cả".
 */
export function searchRequests(requests: Request[], keyword: string) {
  const q = keyword.trim().toLocaleLowerCase('vi');
  if (!q) return requests;
  return requests.filter((r) =>
    [r.id, r.patientName, r.contactName].some((v) => v.toLocaleLowerCase('vi').includes(q)),
  );
}
export function countByFilter(found: Request[]): Record<ReceptionFilter, number> & {
  cancelled: number;
} {
  return {
    all: found.length,
    waiting: found.filter((r) => groupOf(r) === 'waiting').length,
    reply: found.filter((r) => groupOf(r) === 'reply').length,
    confirmed: found.filter((r) => groupOf(r) === 'confirmed').length,
    cancelled: found.filter((r) => groupOf(r) === 'cancelled').length,
  };
}
export function applyFilter(found: Request[], filter: ReceptionFilter) {
  return filter === 'all' ? found : found.filter((r) => groupOf(r) === filter);
}
/** Ưu tiên việc cần xử lý, sau đó theo ngày/giờ khám gần nhất. */
export function sortForDesk(list: Request[]) {
  const rank = { waiting: 0, reply: 1, confirmed: 2, cancelled: 3 } as const;
  return [...list].sort(
    (a, b) =>
      rank[groupOf(a)] - rank[groupOf(b)] ||
      a.date.localeCompare(b.date) ||
      (a.confirmedTime ?? a.requestedTime).localeCompare(b.confirmedTime ?? b.requestedTime),
  );
}
/** Yêu cầu do dữ liệu mẫu khởi tạo (fixture) — không tính là hoạt động vận hành. */
export const isFixture = (r: Request) => r.events[0]?.source === 'fixture';

export type ReportRange = { from: string; to: string; excludeFixtures: boolean };
/**
 * FE2-11 — Số liệu báo cáo từ dữ liệu hiện hành.
 * Định nghĩa: lọc theo NGÀY KHÁM trong khoảng [from, to]; checkin/record ghép theo requestId.
 * Không cộng phí tham khảo thành doanh thu.
 */
export function reportSummary(
  requests: Request[],
  linked: { kind: string; requestId: string }[],
  range: ReportRange,
) {
  const inRange = requests.filter(
    (r) =>
      (!range.from || r.date >= range.from) &&
      (!range.to || r.date <= range.to) &&
      !(range.excludeFixtures && isFixture(r)),
  );
  const ids = new Set(inRange.map((r) => r.id));
  const linkedIn = (kind: string) =>
    new Set(linked.filter((l) => l.kind === kind && ids.has(l.requestId)).map((l) => l.requestId))
      .size;
  const byStatus = {
    waiting: inRange.filter((r) => groupOf(r) === 'waiting').length,
    reply: inRange.filter((r) => groupOf(r) === 'reply').length,
    confirmed: inRange.filter((r) => r.status === 'confirmed').length,
    cancelled: inRange.filter((r) => r.status === 'cancelled').length,
  };
  const byDoctor = new Map<string, { total: number; confirmed: number; cancelled: number }>();
  inRange.forEach((r) => {
    const row = byDoctor.get(r.doctorId) ?? { total: 0, confirmed: 0, cancelled: 0 };
    row.total++;
    if (r.status === 'confirmed') row.confirmed++;
    if (r.status === 'cancelled') row.cancelled++;
    byDoctor.set(r.doctorId, row);
  });
  return {
    total: inRange.length,
    fixtures: requests.filter(isFixture).length,
    byStatus,
    byDoctor,
    checkedIn: linkedIn('checkin'),
    records: linkedIn('record'),
  };
}
/** Giờ hiển thị cho lễ tân: gốc → đề nghị → chốt. */
export function timeSummary(r: Request) {
  if (r.status === 'confirmed' && r.confirmedTime)
    return r.confirmedTime === r.requestedTime
      ? 'Chốt ' + r.confirmedTime
      : r.requestedTime + ' → chốt ' + r.confirmedTime;
  if (r.proposal && ['reschedule', 'reschedule_accepted'].includes(r.status))
    return r.requestedTime + ' → đề nghị ' + r.proposal.time;
  return 'Mong muốn ' + r.requestedTime;
}
