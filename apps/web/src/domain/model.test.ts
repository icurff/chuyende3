import { describe, expect, it } from 'vitest';
import {
  available,
  databaseSchema,
  execute,
  groupOf,
  type BookingInput,
  type Command,
  type Database,
} from './model';
import { seed } from './seed';
const empty = (): Database => ({ schemaVersion: 1, sessionId: crypto.randomUUID(), requests: [] });
const input: BookingInput = {
  doctorId: 'bs-lan',
  date: '2026-12-07',
  requestedTime: '09:30',
  contactName: ' Nguyễn An ',
  phone: ' SỐ-DEMO ',
  patientName: ' Người thân ',
  note: '',
};
const create = (db: Database = empty(), data = input) =>
  execute(db, {
    type: 'create',
    submissionId: crypto.randomUUID(),
    operationId: crypto.randomUUID(),
    input: data,
  });
const command = (r: { id: string; revision: number }, extra: Record<string, unknown>) =>
  ({ id: r.id, revision: r.revision, operationId: crypto.randomUUID(), ...extra }) as Command;
describe('booking rules', () => {
  it('trims names, separates contact/patient, and pending does not reserve a slot', () => {
    const { db, request: r } = create();
    expect(r.contactName).toBe('Nguyễn An');
    expect(r.patientName).toBe('Người thân');
    expect(r.status).toBe('pending');
    expect(r.confirmedTime).toBeUndefined();
    expect(available(db, r.doctorId, r.date, r.requestedTime)).toBe(true);
  });
  it('rejects whitespace-only required fields without changing data', () => {
    const db = empty();
    expect(() => create(db, { ...input, phone: '   ' })).toThrow();
    expect(db.requests).toHaveLength(0);
  });
  it('returns the same record/event on retry of an operation or submission', () => {
    const db = empty(),
      cmd: Command = { type: 'create', operationId: 'op-1', submissionId: 'sub-1', input };
    const first = execute(db, cmd);
    const second = execute(first.db, cmd);
    expect(second.request.id).toBe(first.request.id);
    expect(second.request.events).toHaveLength(1);
    const third = execute(second.db, { ...cmd, operationId: 'op-2' });
    expect(third.db.requests).toHaveLength(1);
    expect(third.request.events).toHaveLength(1);
    expect(() =>
      execute(third.db, { ...cmd, operationId: 'op-3', input: { ...input, patientName: 'khác' } }),
    ).toThrow('nội dung khác');
  });
  it('confirms only one request per slot in sequential processing', () => {
    const first = create(),
      second = create(first.db),
      confirmed = execute(second.db, command(first.request, { type: 'confirm' }));
    expect(confirmed.request.confirmedTime).toBe(input.requestedTime);
    expect(() => execute(confirmed.db, command(second.request, { type: 'confirm' }))).toThrow(
      'hết chỗ',
    );
    expect(() => create(confirmed.db)).toThrow('không còn khả dụng');
  });
  it('accepting a proposal does not confirm the appointment', () => {
    const a = create(),
      b = execute(
        a.db,
        command(a.request, { type: 'propose', time: '10:00', reason: 'Lý do mẫu' }),
      );
    const c = execute(
      b.db,
      command(b.request, { type: 'respond', proposalId: b.request.proposal!.id, accept: true }),
    );
    expect(c.request.status).toBe('reschedule_accepted');
    expect(c.request.confirmedTime).toBeUndefined();
    const d = execute(c.db, command(c.request, { type: 'confirm' }));
    expect(d.request.confirmedTime).toBe('10:00');
    expect(d.request.requestedTime).toBe('09:30');
  });
  it('declining keeps the original time; a later round has a new proposalId', () => {
    const a = create(),
      b = execute(a.db, command(a.request, { type: 'propose', time: '10:00', reason: 'Vòng 1' }));
    const c = execute(
      b.db,
      command(b.request, { type: 'respond', proposalId: b.request.proposal!.id, accept: false }),
    );
    expect(c.request.requestedTime).toBe('09:30');
    const d = execute(
      c.db,
      command(c.request, { type: 'propose', time: '10:30', reason: 'Vòng 2' }),
    );
    expect(d.request.proposal!.id).not.toBe(b.request.proposal!.id);
    expect(d.request.events[1].time).toBe('10:00');
    expect(d.request.events.at(-1)?.time).toBe('10:30');
  });
  it('rejects overwriting a waiting proposal and responding to the wrong round', () => {
    const a = create(),
      b = execute(a.db, command(a.request, { type: 'propose', time: '10:00', reason: 'Vòng 1' }));
    expect(() =>
      execute(b.db, command(b.request, { type: 'propose', time: '10:30', reason: 'Ghi đè' })),
    ).toThrow();
    expect(() =>
      execute(b.db, command(b.request, { type: 'respond', proposalId: 'old-round', accept: true })),
    ).toThrow();
  });
  it('requires a new patient response when an accepted slot is taken', () => {
    const a = create(),
      b = execute(a.db, command(a.request, { type: 'propose', time: '10:00', reason: 'Vòng 1' }));
    const c = execute(
      b.db,
      command(b.request, { type: 'respond', proposalId: b.request.proposal!.id, accept: true }),
    );
    expect(() =>
      execute(
        c.db,
        command(c.request, { type: 'propose', time: '10:30', reason: 'Không cần thiết' }),
      ),
    ).toThrow();
    const other = create(c.db, { ...input, requestedTime: '10:00' }),
      taken = execute(other.db, command(other.request, { type: 'confirm' }));
    expect(() => execute(taken.db, command(c.request, { type: 'confirm' }))).toThrow('hết chỗ');
    const recovery = execute(
      taken.db,
      command(c.request, { type: 'propose', time: '09:30', reason: 'Giờ đã đồng ý hết chỗ' }),
    );
    expect(recovery.request.status).toBe('reschedule');
    expect(recovery.request.confirmedTime).toBeUndefined();
    expect(recovery.request.proposal!.id).not.toBe(c.request.proposal!.id);
  });
  it('rejects stale revisions, but a successful operation retry adds no event', () => {
    const a = create(),
      cmd = command(a.request, { type: 'confirm' }),
      b = execute(a.db, cmd);
    expect(() => execute(b.db, command(a.request, { type: 'confirm' }))).toThrow('đã thay đổi');
    const retry = execute(b.db, cmd);
    expect(retry.request.revision).toBe(2);
    expect(retry.request.events).toHaveLength(2);
  });
  it('never falls back to another record when an ID is unknown', () => {
    const { db } = create();
    expect(() =>
      execute(db, {
        type: 'confirm',
        id: 'missing',
        revision: 1,
        operationId: crypto.randomUUID(),
      }),
    ).toThrow('Không tìm thấy');
  });
  it('validates schema, confirmation time and preserves a valid empty database', () => {
    expect(databaseSchema.parse(empty()).requests).toHaveLength(0);
    const a = create();
    const wrong = structuredClone(a.db);
    wrong.requests[0].status = 'confirmed';
    expect(databaseSchema.safeParse(wrong).success).toBe(false);
    const wrongDate = structuredClone(a.db);
    wrongDate.requests[0].date = '2026-02-30';
    expect(databaseSchema.safeParse(wrongDate).success).toBe(false);
    const wrongRevision = structuredClone(a.db);
    wrongRevision.requests[0].revision = 20;
    expect(databaseSchema.safeParse(wrongRevision).success).toBe(false);
  });
  it('seeds labelled fixtures and maps accepted/declined to waiting work', () => {
    const db = seed();
    expect(databaseSchema.safeParse(db).success).toBe(true);
    expect(db.requests).toHaveLength(4);
    expect(db.requests.every((r) => r.events.every((e) => e.source === 'fixture'))).toBe(true);
    expect(groupOf({ ...db.requests[0], status: 'reschedule_accepted' })).toBe('waiting');
    expect(groupOf({ ...db.requests[0], status: 'reschedule_declined' })).toBe('waiting');
  });
});
