import { describe, expect, it } from 'vitest';
import {
  execute,
  type BookingInput,
  type Command,
  type Database,
  type Request,
} from '../domain/model';
import {
  applyFilter,
  countByFilter,
  reportSummary,
  searchRequests,
  sortForDesk,
  timeSummary,
} from './staffFilters';
import { canSeeRequest, parseTicketCode, validateLabFile } from './staffApi';
import type { CatalogItem } from './types';

const base: BookingInput = {
  doctorId: 'bs-lan',
  date: '2026-12-07',
  requestedTime: '09:00',
  contactName: 'Người liên hệ',
  phone: 'SỐ-DEMO',
  patientName: 'Người khám',
  note: '',
};
function build() {
  let db: Database = { schemaVersion: 1, sessionId: 's', requests: [] };
  const add = (patientName: string, requestedTime: string, contactName = 'Liên hệ') => {
    const r = execute(db, {
      type: 'create',
      submissionId: crypto.randomUUID(),
      operationId: crypto.randomUUID(),
      input: { ...base, patientName, contactName, requestedTime },
    });
    db = r.db;
    return r.request;
  };
  const step = (r: Request, extra: Record<string, unknown>) => {
    const res = execute(db, {
      id: r.id,
      revision: r.revision,
      operationId: crypto.randomUUID(),
      ...extra,
    } as Command);
    db = res.db;
    return res.request;
  };
  add('Trần Bình', '08:00');
  const accepted = step(add('Lê Mai', '08:30'), { type: 'propose', time: '10:30', reason: 'Bận' });
  step(accepted, {
    type: 'respond',
    proposalId: accepted.proposal!.id,
    accept: true,
  });
  step(add('Phạm Linh', '09:30'), { type: 'propose', time: '10:00', reason: 'Bận' });
  step(add('Nguyễn An', '09:00', 'Mẹ An'), { type: 'confirm' });
  step(add('Võ Hà', '13:30'), { type: 'cancel', reason: 'Đổi ý' });
  return db.requests;
}

describe('BR-W19 desk search and counts', () => {
  const requests = build();
  it('trims keyword and ignores case across id / patient / contact', () => {
    expect(searchRequests(requests, '  trần ').map((r) => r.patientName)).toEqual(['Trần Bình']);
    expect(searchRequests(requests, 'MẸ AN')).toHaveLength(1);
    const id = requests[0].id.toLowerCase();
    expect(searchRequests(requests, id)).toHaveLength(1);
  });
  it('does not search by phone (not in BR-W19)', () => {
    expect(searchRequests(requests, 'SỐ-DEMO')).toHaveLength(0);
  });
  it('counts after keyword, before status; cancelled only in "all"', () => {
    const c = countByFilter(requests);
    expect(c).toMatchObject({ all: 5, waiting: 2, reply: 1, confirmed: 1, cancelled: 1 });
    expect(c.waiting + c.reply + c.confirmed).toBe(4);
    const narrowed = countByFilter(searchRequests(requests, 'Lê'));
    expect(narrowed).toMatchObject({ all: 1, waiting: 1, reply: 0 });
  });
  it('filters by group and keeps accepted in "waiting"', () => {
    expect(
      applyFilter(requests, 'waiting')
        .map((r) => r.status)
        .sort(),
    ).toEqual(['pending', 'reschedule_accepted']);
    expect(applyFilter(requests, 'all')).toHaveLength(5);
  });
  it('sorts actionable items first', () => {
    expect(sortForDesk(requests).at(-1)?.status).toBe('cancelled');
    expect(sortForDesk(requests)[0].status).not.toBe('confirmed');
  });
  it('summarises original, proposed and confirmed time', () => {
    const accepted = requests.find((r) => r.status === 'reschedule_accepted')!;
    expect(timeSummary(accepted)).toBe('08:30 → đề nghị 10:30');
    expect(timeSummary(requests.find((r) => r.status === 'confirmed')!)).toBe('Chốt 09:00');
  });
});

describe('FE2-11 report summary', () => {
  const requests = build();
  it('counts by status within range and joins check-ins/records by requestId', () => {
    const confirmed = requests.find((r) => r.status === 'confirmed')!;
    const s = reportSummary(
      requests,
      [
        { kind: 'checkin', requestId: confirmed.id },
        { kind: 'record', requestId: confirmed.id },
        { kind: 'record', requestId: 'YC-OTHER' },
      ],
      { from: '', to: '', excludeFixtures: true },
    );
    expect(s.total).toBe(5);
    expect(s.byStatus).toEqual({ waiting: 2, reply: 1, confirmed: 1, cancelled: 1 });
    expect(s.checkedIn).toBe(1);
    expect(s.records).toBe(1);
    expect(s.byDoctor.get('bs-lan')?.total).toBe(5);
  });
  it('returns empty totals outside the date range', () => {
    const s = reportSummary(requests, [], { from: '2027-01-01', to: '', excludeFixtures: false });
    expect(s.total).toBe(0);
  });
});

describe('staff adapter helpers', () => {
  it('normalises scanner input', () => {
    expect(parseTicketCode(' antam:yc-ab12 cd34 ')).toBe('YC-AB12CD34');
  });
  it('validates lab file type and size', () => {
    const pdf = new File(['x'], 'a.pdf', { type: 'application/pdf' });
    const exe = new File(['x'], 'a.exe', { type: 'application/x-msdownload' });
    const big = new File([new Uint8Array(2 * 1024 * 1024 + 1)], 'b.png', { type: 'image/png' });
    expect(validateLabFile(pdf)).toBe('');
    expect(validateLabFile(exe)).toMatch(/PDF/);
    expect(validateLabFile(big)).toMatch(/2MB/);
  });
  it('doctor only sees assigned requests in UI guard', () => {
    const catalog: CatalogItem[] = [
      { id: 'bs-lan', kind: 'doctor', revision: 1, data: { userId: 'doctor-lan' } },
      { id: 'bs-minh', kind: 'doctor', revision: 1, data: { userId: 'doctor-minh' } },
    ];
    const [r] = build();
    expect(canSeeRequest('doctor', r, catalog, 'doctor-lan')).toBe(true);
    expect(canSeeRequest('doctor', r, catalog, 'doctor-minh')).toBe(false);
    expect(canSeeRequest('reception', r, catalog, 'x')).toBe(true);
    expect(canSeeRequest('patient', r, catalog, 'x')).toBe(false);
  });
});
