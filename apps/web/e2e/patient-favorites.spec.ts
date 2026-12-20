import { expect, test, type Page } from '@playwright/test';
test.setTimeout(90_000);
test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-04T02:00:00Z'));
});
test('doctor search, specialty filters and favorites persist for the current patient', async ({
  page,
}) => {
  await page.goto('/bac-si');
  const doctor = page.locator('.physician-card').filter({ hasText: 'BS. Phạm Anh Khoa' });
  await expect(doctor).toBeVisible();
  await doctor.getByRole('button', { name: 'Lưu bác sĩ' }).click();
  await expect(doctor.getByRole('button', { name: 'Bỏ lưu bác sĩ' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await page.reload();
  const savedDoctor = page.locator('.physician-card').filter({ hasText: 'BS. Phạm Anh Khoa' });
  await expect(savedDoctor.getByRole('button', { name: 'Bỏ lưu bác sĩ' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );

  await page.getByRole('button', { name: 'Bác sĩ đã lưu' }).click();
  await expect(page.locator('.physician-card')).toHaveCount(1);
  await expect(page.locator('.physician-card')).toContainText('BS. Phạm Anh Khoa');
  await page.getByRole('button', { name: 'Bỏ lưu bác sĩ' }).click();
  await expect(page.locator('.physician-card')).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Không tìm thấy bác sĩ' })).toBeVisible();
  await page.getByRole('button', { name: 'Đang xem đã lưu' }).click();
  await expect(page.locator('.physician-card').first()).toBeVisible();

  await page.goto('/bac-si');
  await page
    .getByRole('textbox', { name: 'Tìm tên bác sĩ hoặc chuyên khoa' })
    .fill('Phạm Anh Khoa');
  await expect(page.locator('.physician-card')).toHaveCount(1);
  await page
    .getByRole('textbox', { name: 'Tìm tên bác sĩ hoặc chuyên khoa' })
    .fill('khong-co-bac-si');
  await expect(page.getByRole('heading', { name: 'Không tìm thấy bác sĩ' })).toBeVisible();
  await page.goto('/bac-si?specialty=' + encodeURIComponent('Da liễu'));
  await expect(page.locator('.physician-card')).toHaveCount(1);
  await expect(page.locator('.physician-card')).toContainText('BS. Phạm Anh Khoa');
});
