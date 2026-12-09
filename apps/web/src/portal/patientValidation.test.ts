import { describe, it, expect, vi, afterEach } from 'vitest';
import {
  validateBirthDate,
  validateMedicine,
  validateFamily,
  validateDose,
} from './patientValidation';
afterEach(() => vi.useRealTimers());
describe('patient data boundaries', () => {
  it('rejects future and impossible birthdays but allows blank and leap days', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-09T03:00:00Z'));
    for (const value of ['2030-01-01', '2026-02-30', '0000-01-01', null])
      expect(() => validateBirthDate(value)).toThrow();
    for (const value of ['', '2000-02-29']) expect(() => validateBirthDate(value)).not.toThrow();
  });
  it('requires valid recorded medicine fields without generating clinical instructions', () => {
    const good = {
      name: 'QA',
      patientName: 'QA',
      quantity: 'QA',
      instruction: 'Synthetic only',
      time: '08:00',
      stock: 1,
      expiry: '2027-01-01',
    };
    expect(() => validateMedicine(good)).not.toThrow();
    for (const change of [
      { patientName: ' ' },
      { quantity: '' },
      { time: '24:00' },
      { expiry: '2026-02-30' },
      { stock: 0.5 },
      { stock: -1 },
    ])
      expect(() => validateMedicine({ ...good, ...change })).toThrow();
  });
});

describe('required family and medication history dates', () => {
  it('requires canonical, nonfuture family birth dates', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-04T02:00:00Z'));
    for (const birthDate of [undefined, null, '', ' ', '2026-12-4', '2026-02-30', '2030-01-01', 42])
      expect(() => validateFamily({ birthDate })).toThrow();
    expect(() => validateFamily({ birthDate: '2000-02-29' })).not.toThrow();
  });
  it('requires a canonical date and boolean status for every dose', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-04T02:00:00Z'));
    for (const date of [undefined, null, '', '2026-12-4', '2026-02-30', '2026-12-05'])
      expect(() => validateDose({ date, taken: true })).toThrow();
    expect(() => validateDose({ date: '2026-12-04', taken: 'true' })).toThrow();
    expect(() => validateDose({ date: '2026-12-04', taken: false })).not.toThrow();
  });
});
