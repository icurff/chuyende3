import { beforeEach, afterEach, it, expect, vi } from 'vitest';
import { readPendingLabUpload, storePendingLabUpload } from './pendingLabUpload';
beforeEach(() => {
  const values = new Map<string, string>();
  vi.stubGlobal('sessionStorage', {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value),
    removeItem: (key: string) => values.delete(key),
  });
});
afterEach(() => vi.unstubAllGlobals());
it('retains only recovery references across reload and isolates accounts', () => {
  const item = { ownerId: 'doctor-a', filePath: 'doctor-a/file.pdf', requestId: 'YC-QA' };
  expect(storePendingLabUpload('doctor-a', item)).toBe(true);
  expect(readPendingLabUpload('doctor-a')).toEqual(item);
  expect(readPendingLabUpload('doctor-b')).toBeNull();
  storePendingLabUpload('doctor-b', null);
  expect(readPendingLabUpload('doctor-a')).toEqual(item);
  storePendingLabUpload('doctor-a', null);
  expect(readPendingLabUpload('doctor-a')).toBeNull();
});
it('rejects corrupt or cross-account recovery references', () => {
  sessionStorage.setItem('antam.pendingLabUpload.v1:doctor-a', '{broken');
  expect(readPendingLabUpload('doctor-a')).toBeNull();
  storePendingLabUpload('doctor-a', {
    ownerId: 'doctor-b',
    filePath: 'doctor-b/x',
    requestId: 'YC',
  });
  expect(readPendingLabUpload('doctor-a')).toBeNull();
});
it('handles unavailable browser storage without claiming persistence', () => {
  vi.stubGlobal('sessionStorage', {
    getItem: () => {
      throw new Error('blocked');
    },
    removeItem: () => {
      throw new Error('blocked');
    },
  });
  expect(readPendingLabUpload('doctor-a')).toBeNull();
  expect(storePendingLabUpload('doctor-a', null)).toBe(false);
});
