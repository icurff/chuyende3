import { describe, it, expect } from 'vitest';
import { entrySaveError, wasEntryWriteRejected } from './entryErrors';
describe('entry transaction outcome', () => {
  it('permits cleanup only after an explicit transactional rejection', () => {
    for (const code of ['P0001', '42501', '23505', '22007'])
      expect(wasEntryWriteRejected(entrySaveError({ message: 'rejected', code }))).toBe(true);
  });
  it('does not treat transport, unknown or post-commit parse errors as a rollback', () => {
    for (const error of [
      new Error('fetch failed'),
      new SyntaxError('invalid response'),
      entrySaveError({ message: 'connection lost', code: '08006' }),
      entrySaveError({ message: 'unknown failure' }),
    ])
      expect(wasEntryWriteRejected(error)).toBe(false);
  });
});
