export function assertPublicKey(key) {
  if (key.startsWith('sb_publishable_')) return;
  try {
    const payload = JSON.parse(Buffer.from(key.split('.')[1], 'base64url').toString());
    if (key.split('.').length === 3 && payload.role === 'anon') return;
  } catch {
    /* invalid token */
  }
  throw new Error('Cloud checks require a publishable or anon key; never use service_role/secret.');
}
export function permissionDenied(error) {
  return (
    !!error &&
    (['42501', '403', '401'].includes(String(error.code ?? error.statusCode ?? error.status)) ||
      /authorization required|not authorized|row.level security|permission denied|only the booking owner/i.test(
        error.message ?? '',
      ))
  );
}
export function bucketState(result) {
  if (result.status === 200) return 'ready';
  // This endpoint is queried with a public key. Private buckets may be concealed as not found.
  if ([400, 404].includes(result.status) && /NoSuchBucket|Bucket not found/i.test(result.body))
    return 'unknown';
  if ([401, 403].includes(result.status)) return 'unknown';
  return 'error';
}
