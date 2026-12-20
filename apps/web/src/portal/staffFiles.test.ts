import { beforeEach, describe, expect, it, vi } from 'vitest';
const { remove, lookup } = vi.hoisted(() => ({ remove: vi.fn(), lookup: vi.fn() }));
vi.mock('../lib/supabase', () => ({
  supabase: {
    storage: { from: () => ({ remove }) },
    from: () => ({ select: () => ({ eq: () => ({ eq: () => ({ limit: lookup }) }) }) }),
  },
}));
import { reconcileLabUpload, removeLabFile } from './staffApi';
beforeEach(() => {
  vi.clearAllMocks();
});
describe('attachment save recovery', () => {
  it('propagates Storage SDK cleanup errors', async () => {
    remove.mockResolvedValue({ error: { message: 'cleanup unavailable' } });
    await expect(removeLabFile('doctor/qa.pdf')).rejects.toThrow('cleanup unavailable');
  });
  it('never deletes an attachment whose save actually committed', async () => {
    lookup.mockResolvedValue({ data: [{ id: 'saved-lab' }], error: null });
    expect(await reconcileLabUpload('doctor/qa.pdf')).toBe('linked');
    expect(remove).not.toHaveBeenCalled();
  });
  it('does not delete if save outcome cannot be established', async () => {
    lookup.mockResolvedValue({ data: null, error: { message: 'network unavailable' } });
    await expect(reconcileLabUpload('doctor/qa.pdf')).rejects.toThrow('network unavailable');
    expect(remove).not.toHaveBeenCalled();
  });
  it('removes an uploaded file only after confirming no linked lab', async () => {
    lookup.mockResolvedValue({ data: [], error: null });
    remove.mockResolvedValue({ data: [{ name: 'doctor/qa.pdf' }], error: null });
    expect(await reconcileLabUpload('doctor/qa.pdf', { rejected: true })).toBe('removed');
    expect(remove).toHaveBeenCalledWith(['doctor/qa.pdf']);
  });
});

it('retains an upload while a delayed save may still commit', async () => {
  lookup
    .mockResolvedValueOnce({ data: [], error: null })
    .mockResolvedValueOnce({ data: [{ id: 'late-lab' }], error: null });
  remove.mockResolvedValue({ data: [], error: null });
  expect(await reconcileLabUpload('doctor/pending.pdf')).toBe('pending');
  expect(remove).not.toHaveBeenCalled();
  expect(await reconcileLabUpload('doctor/pending.pdf')).toBe('linked');
  expect(remove).not.toHaveBeenCalled();
});

it('keeps a linked attachment even when the caller reports a rejection', async () => {
  lookup.mockResolvedValue({ data: [{ id: 'saved-lab' }], error: null });
  expect(await reconcileLabUpload('doctor/saved.pdf', { rejected: true })).toBe('linked');
  expect(remove).not.toHaveBeenCalled();
});
