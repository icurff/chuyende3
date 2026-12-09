import { describe, it, expect, vi, afterEach } from 'vitest';
import { validateBirthDate, validateMedicine } from './patientValidation';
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
