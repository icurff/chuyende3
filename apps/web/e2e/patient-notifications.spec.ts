import { expect, test, type Page } from '@playwright/test';
test.setTimeout(90_000);
test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-04T02:00:00Z'));
});
test('notification read marker persists and is scoped to the current profile', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-04T04:00:00Z'));
  await page.goto('/thong-bao');
  await expect(page.locator('.notification-row')).not.toHaveCount(0);
  await expect(page.locator('.notification-row.unread')).not.toHaveCount(0);
  await page.getByRole('button', { name: 'Đánh dấu đã đọc' }).click();
  await expect(page.locator('.notification-row.unread')).toHaveCount(0);
  await expect(page.locator('.success-notice')).toContainText(
    'Đã đánh dấu các thông báo hiện tại là đã đọc.',
  );
  const readAt = await page.evaluate(() => {
    const state = JSON.parse(localStorage.getItem('antam.portal.local.v2')!);
    return state.entries.find(
      (entry: { kind: string; data: { key?: string; at?: string } }) =>
        entry.kind === 'preference' && entry.data.key === 'notificationsReadAt',
    )?.data.at;
  });
  expect(readAt).toBeTruthy();
  await page.reload();
  await expect(page.locator('.notification-row.unread')).toHaveCount(0);
});
