import { expect, test, type Page } from '@playwright/test';
test.setTimeout(90_000);
test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-04T02:00:00Z'));
});
async function role(page: Page, value: string) {
  await page.goto('/cai-dat');
  await page.locator('.development-tools select').selectOption(value);
  await expect(page).toHaveURL(
    value === 'patient' ? /\/tong-quan$/ : value === 'doctor' ? /\/chuyen-mon$/ : /\/quan-ly$/,
  );
}
async function book(page: Page, name = 'QA web patient') {
  await page.goto('/dat-lich');
  await page.getByRole('button', { name: '09:30', exact: true }).click();
  await page.locator('[name=contactName]').fill(name);
  await page.locator('[name=phone]').fill('QA-CONTACT');
  await page.getByRole('button', { name: 'Gửi yêu cầu đặt lịch', exact: true }).click();
  await expect(page).toHaveURL(/\/yeu-cau\/YC-/);
  return page.url().split('/').at(-1)!;
}
test('booking, rescheduling, QR ticket and cancellation work end to end', async ({ page }) => {
  const id = await book(page);
  await role(page, 'reception');
  await page.goto('/quan-ly/lich-hen/' + id);
  await page.getByRole('button', { name: 'Đề nghị giờ khác', exact: true }).click();
  await page.getByLabel('Giờ thay thế cùng ngày').selectOption('10:00');
  await page.getByLabel('Lý do đề nghị').fill('QA schedule');
  await page.getByRole('button', { name: 'Gửi đề nghị mới' }).click();
  await expect(page.locator('.detail-title .badge')).toHaveText('Chờ phản hồi giờ mới');
  await role(page, 'patient');
  await page.goto('/lich-hen/' + id);
  await page.getByRole('button', { name: 'Đồng ý giờ mới' }).click();
  await expect(page.locator('.detail-title .badge')).toHaveText('Đã đồng ý · chờ xác nhận');
  await expect(page.locator('.confirmed-time')).toHaveCount(0);
  await role(page, 'reception');
  await page.goto('/quan-ly/lich-hen/' + id);
  await page.getByRole('button', { name: 'Xác nhận lịch khám', exact: true }).click();
  await expect(page.getByRole('dialog')).toContainText('giờ đề nghị đã được đồng ý');
  await page.getByRole('dialog').getByRole('button', { name: 'Chốt 10:00' }).click();
  await expect(page.locator('.confirmed-time')).toContainText('10:00');
  await role(page, 'patient');
  await page.goto('/phieu-hen/' + id);
  await expect(page.locator('.ticket-qr')).toBeVisible();
  expect(await page.locator('.ticket-qr').getAttribute('src')).toMatch(/^data:image\/png/);
  await page.goto('/thanh-toan/' + id);
  await page.getByRole('button', { name: 'Lưu phương thức thanh toán' }).click();
  await expect(page.locator('.success-notice')).toContainText('Chưa có khoản tiền được thu');
  const paymentStatus = await page.evaluate((requestId) => {
    const state = JSON.parse(localStorage.getItem('antam.portal.local.v2')!);
    return state.entries.find(
      (entry: { kind: string; data: { requestId?: string } }) =>
        entry.kind === 'payment' && entry.data.requestId === requestId,
    )?.data.status;
  }, id);
  expect(paymentStatus).toBe('unpaid');
  await page.goto('/dat-lich');
  await expect(page.getByRole('button', { name: '10:00', exact: true })).toBeDisabled();
  await page.goto('/lich-hen');
  const row = page.locator('.appointment-item').filter({ hasText: id });
  await row.getByRole('button', { name: 'Hủy lịch' }).click();
  await page.getByRole('dialog').getByLabel('Lý do hủy').fill('QA cancellation');
  await page.getByRole('dialog').getByRole('button', { name: 'Lưu thay đổi' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.getByRole('button', { name: 'Đã hủy', exact: true }).click();
  await expect(page.locator('.appointment-item').filter({ hasText: id })).toContainText('Đã hủy');
  await page.goto('/phieu-hen/' + id);
  await expect(page.locator('.ticket-qr')).toHaveCount(0);
});
