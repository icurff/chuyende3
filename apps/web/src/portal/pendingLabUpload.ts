export type PendingLabUpload = { ownerId: string; filePath: string; requestId: string };
const key = (ownerId: string) => 'antam.pendingLabUpload.v1:' + ownerId;
export function readPendingLabUpload(ownerId?: string): PendingLabUpload | null {
  if (!ownerId) return null;
  try {
    const item = JSON.parse(sessionStorage.getItem(key(ownerId)) ?? 'null');
    return item?.ownerId === ownerId &&
      typeof item.filePath === 'string' &&
      item.filePath.startsWith(ownerId + '/') &&
      typeof item.requestId === 'string' &&
      item.requestId.length > 0
      ? item
      : null;
  } catch {
    return null;
  }
}
export function storePendingLabUpload(ownerId: string, item: PendingLabUpload | null): boolean {
  try {
    if (item) sessionStorage.setItem(key(ownerId), JSON.stringify(item));
    else sessionStorage.removeItem(key(ownerId));
    return true;
  } catch {
    return false;
  }
}
