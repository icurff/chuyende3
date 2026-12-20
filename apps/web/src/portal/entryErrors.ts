// Only explicit transactional rejections prove that a save did not commit.
const rejectedCodes = new Set([
  'P0001',
  '42501',
  '23502',
  '23503',
  '23505',
  '23514',
  '22007',
  '22008',
  '22023',
  '22P02',
  '40001',
  '40P01',
  '57014',
]);
export function entrySaveError(error: { message: string; code?: string }) {
  return Object.assign(new Error(error.message), {
    entryWriteRejected: rejectedCodes.has(error.code ?? ''),
  });
}
export function wasEntryWriteRejected(error: unknown): boolean {
  return (
    error instanceof Error && 'entryWriteRejected' in error && error.entryWriteRejected === true
  );
}
