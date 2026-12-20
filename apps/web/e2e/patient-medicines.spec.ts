import { expect, test, type Page } from '@playwright/test';
test.setTimeout(90_000);
test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-04T02:00:00Z'));
});
test('expired medicine warning and dose toggles preserve one entry for the correct day', async ({
  page,
}) => {
  await page.goto('/tu-thuoc');
  await page.getByRole('button', { name: 'Thêm thuốc', exact: true }).click();
  const modal = page.getByRole('dialog');
  await modal.getByLabel('Tên thuốc').fill('QA Draft medicine');
  await modal.getByLabel('Người sử dụng').fill('QA fictional patient');
  await modal.getByLabel('Liều theo đơn đã được kê').fill('QA fixture only');
  await modal.getByLabel('Giờ nhắc').fill('08:00');
  await modal.getByLabel('Số lượng còn').fill('5');
  await modal.getByLabel('Hạn sử dụng').fill('2026-12-03');
  await modal.getByLabel('Hướng dẫn theo đơn').fill('Not medical advice');
  await modal.getByRole('button', { name: 'Lưu thay đổi' }).click();
  await expect(modal).toHaveCount(0);
  const card = page.locator('.medicine-card').filter({ hasText: 'QA Draft medicine' });
  await expect(card).toContainText('Ngày hết hạn đã qua: 2026-12-03');
  await page.goto('/nhat-ky-thuoc');
  const row = page.locator('.medication-row').filter({ hasText: 'QA Draft medicine' });
  await row.getByRole('button', { name: 'Ghi nhận đã dùng' }).click();
  await expect(row).toContainText('Đã ghi nhận');
  await row.getByRole('button', { name: 'Đã ghi nhận' }).click();
  await expect(row.getByRole('button', { name: 'Ghi nhận đã dùng' })).toBeVisible();
  await page.getByLabel('Ngày theo dõi').fill('2026-12-03');
  await expect(row.getByRole('button', { name: 'Ghi nhận đã dùng' })).toBeVisible();
  await page.getByLabel('Ngày theo dõi').fill('2026-12-04');
  await row.getByRole('button', { name: 'Ghi nhận đã dùng' }).click();
  await page.reload();
  await expect(row).toContainText('Đã ghi nhận');
  const count = await page.evaluate(() => {
    const state = JSON.parse(localStorage.getItem('antam.portal.local.v2')!);
    const med = state.entries.find(
      (e: { kind: string; data: { name?: string } }) =>
        e.kind === 'medicine' && e.data.name === 'QA Draft medicine',
    );
    return state.entries.filter(
      (e: { kind: string; data: { medicineId?: string; date?: string } }) =>
        e.kind === 'dose' && e.data.medicineId === med.id && e.data.date === '2026-12-04',
    ).length;
  });
  expect(count).toBe(1);
  await page.goto('/tu-thuoc');
  await expect(card.getByRole('button', { name: 'Xóa thuốc QA Draft medicine' })).toBeDisabled();
});
