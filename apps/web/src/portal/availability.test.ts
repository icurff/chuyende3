import { describe, expect, it, vi, afterEach } from 'vitest';
import { clinicAvailable } from './availability';
import { defaultCatalog } from './catalog';
import { execute, type Database } from '../domain/model';
const empty: Database = { schemaVersion: 1, sessionId: 'test', requests: [] };
afterEach(() => vi.useRealTimers());
describe('catalog and calendar availability', () => {
  it('respects working days and blocked times', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-04T02:00:00Z'));
    expect(clinicAvailable(empty, defaultCatalog, 'bs-lan', '2026-12-06', '09:30')).toBe(false);
    expect(clinicAvailable(empty, defaultCatalog, 'bs-lan', '2026-12-07', '09:30')).toBe(true);
    const changed = defaultCatalog.map((c) =>
      c.id === 'bs-lan' ? { ...c, data: { ...c.data, blockedTimes: '09:30,10:00' } } : c,
    );
    expect(clinicAvailable(empty, changed, 'bs-lan', '2026-12-07', '09:30')).toBe(false);
  });
  it('rejects inactive, unknown doctors and past dates', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-04T02:00:00Z'));
    expect(clinicAvailable(empty, defaultCatalog, 'unknown', '2026-12-07', '09:30')).toBe(false);
    expect(clinicAvailable(empty, defaultCatalog, 'bs-lan', '2026-12-01', '09:30')).toBe(false);
    expect(
      clinicAvailable(
        empty,
        defaultCatalog.map((c) =>
          c.id === 'bs-lan' ? { ...c, data: { ...c.data, active: false } } : c,
        ),
        'bs-lan',
        '2026-12-07',
        '09:30',
      ),
    ).toBe(false);
  });
  it('rejects past same-day slots using the clinic time zone', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-04T02:00:00Z')); // 09:00 in Asia/Ho_Chi_Minh
    expect(clinicAvailable(empty, defaultCatalog, 'bs-lan', '2026-12-04', '08:30')).toBe(false);
    expect(clinicAvailable(empty, defaultCatalog, 'bs-lan', '2026-12-04', '09:00')).toBe(false);
    expect(clinicAvailable(empty, defaultCatalog, 'bs-lan', '2026-12-04', '09:30')).toBe(true);
    expect(clinicAvailable(empty, defaultCatalog, 'bs-lan', '2026-12-05', '08:00')).toBe(true);
  });
  it('rejects doctors attached to an inactive or missing facility', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-04T02:00:00Z'));
    const inactiveFacility = defaultCatalog.map((item) =>
      item.id === 'an-tam-center'
        ? { ...item, data: { ...item.data, active: false } }
        : item,
    );
    expect(
      clinicAvailable(empty, inactiveFacility, 'bs-lan', '2026-12-07', '09:30'),
    ).toBe(false);
    const missingFacility = defaultCatalog.filter((item) => item.id !== 'an-tam-center');
    expect(clinicAvailable(empty, missingFacility, 'bs-lan', '2026-12-07', '09:30')).toBe(false);
  });
  it('releases a confirmed slot on explicit cancellation and preserves history', () => {
    const created = execute(empty, {
      type: 'create',
      operationId: 'create',
      submissionId: 'submission',
      input: {
        doctorId: 'bs-lan',
        date: '2026-12-07',
        requestedTime: '09:30',
        patientName: 'QA',
        contactName: 'QA',
        phone: 'QA',
        note: '',
      },
    });
    const confirmed = execute(created.db, {
      type: 'confirm',
      operationId: 'confirm',
      id: created.request.id,
      revision: 1,
    });
    const cancelled = execute(confirmed.db, {
      type: 'cancel',
      operationId: 'cancel',
      id: created.request.id,
      revision: 2,
      reason: 'QA cancellation',
    });
    expect(cancelled.request.status).toBe('cancelled');
    expect(cancelled.request.confirmedTime).toBeUndefined();
    expect(cancelled.request.events[1].time).toBe('09:30');
    expect(cancelled.request.events[2].role).toBe('patient');
    expect(() =>
      execute(cancelled.db, {
        type: 'cancel',
        operationId: 'cancel-again',
        id: created.request.id,
        revision: 3,
        reason: 'QA',
      }),
    ).toThrow();
  });
  it('rejects cancellation without a reason and does not change original data', () => {
    const created = execute(empty, {
      type: 'create',
      operationId: 'create',
      submissionId: 'submission',
      input: {
        doctorId: 'bs-lan',
        date: '2026-12-07',
        requestedTime: '09:30',
        patientName: 'QA',
        contactName: 'QA',
        phone: 'QA',
        note: '',
      },
    });
    expect(() =>
      execute(created.db, {
        type: 'cancel',
        operationId: 'cancel',
        id: created.request.id,
        revision: 1,
        reason: '   ',
      }),
    ).toThrow();
    expect(created.request.revision).toBe(1);
    expect(created.request.status).toBe('pending');
  });
});
