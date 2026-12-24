import { afterEach, describe, expect, it, vi } from 'vitest';
import type { Entry } from './types';
const { sign, bucket } = vi.hoisted(() => {
  const sign = vi.fn();
  return { sign, bucket: vi.fn(() => ({ createSignedUrl: sign })) };
});
vi.mock('../lib/supabase', () => ({ supabase: { storage: { from: bucket } } }));
import { openLabWindow } from './staffApi';

const entry: Entry = {
  id: 'qa-lab',
  kind: 'lab',
  ownerId: 'qa-owner',
  revision: 1,
  createdAt: '2026-12-01T00:00:00Z',
  data: { filePath: 'qa-owner/result.pdf' },
};
const signedUrl = 'https://files.example.test/private/result.pdf?token=qa';
function browser(tab: unknown) {
  vi.stubGlobal('window', { open: vi.fn(() => tab), setTimeout });
}
function allow() {
  sign.mockResolvedValue({ data: { signedUrl }, error: null });
}
afterEach(() => {
  vi.resetAllMocks();
  vi.unstubAllGlobals();
});

describe('staff private attachment opening', () => {
  it('returns an authorized same-tab fallback when popups are blocked', async () => {
    browser(null);
    allow();
    await expect(openLabWindow(entry)).resolves.toBe(signedUrl);
    expect(bucket).toHaveBeenCalledWith('medical-documents');
    expect(sign).toHaveBeenCalledWith('qa-owner/result.pdf', 60);
  });
  it('preserves authorization errors and never exposes a fallback on failure', async () => {
    browser(null);
    sign.mockResolvedValue({ data: null, error: { message: 'Access denied' } });
    await expect(openLabWindow(entry)).rejects.toThrow('Access denied');
  });
  it('keeps normal popup navigation and clears its opener', async () => {
    const tab = { opener: {}, closed: false, location: { replace: vi.fn() }, close: vi.fn() };
    browser(tab);
    allow();
    await expect(openLabWindow(entry)).resolves.toBeNull();
    expect(tab.location.replace).toHaveBeenCalledWith(signedUrl);
    expect(tab.opener).toBeNull();
  });
  it('offers a fallback if the reserved tab was closed while resolving the URL', async () => {
    const tab = { opener: {}, closed: true, location: { replace: vi.fn() }, close: vi.fn() };
    browser(tab);
    allow();
    await expect(openLabWindow(entry)).resolves.toBe(signedUrl);
    expect(tab.location.replace).not.toHaveBeenCalled();
  });
  it('closes the reserved blank tab when signed URL resolution fails', async () => {
    const tab = { opener: {}, closed: false, location: { replace: vi.fn() }, close: vi.fn() };
    browser(tab);
    sign.mockResolvedValue({ data: null, error: { message: 'Storage unavailable' } });
    await expect(openLabWindow(entry)).rejects.toThrow('Storage unavailable');
    expect(tab.close).toHaveBeenCalledOnce();
    expect(tab.location.replace).not.toHaveBeenCalled();
  });
});
