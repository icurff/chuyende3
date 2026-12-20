import { expect, test, type Page } from '@playwright/test';
test.setTimeout(90_000);
test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-04T02:00:00Z'));
});
test('patient account profile and notification preferences persist in local mode', async ({
  page,
}) => {
  await page.goto('/tai-khoan');
  await page.getByLabel('Họ và tên').fill('QA Account Patient');
  await page.getByLabel('Số liên hệ').fill('0900000000');
  await page.getByLabel('Ngày sinh').fill('1998-05-09');
  await page.getByLabel('Giới tính').selectOption('Khác');
  await page.getByLabel('Địa chỉ').fill('Da Nang');
  await page.getByRole('button', { name: 'Lưu thông tin' }).click();
  await expect(page.locator('.account-card h2')).toHaveText('QA Account Patient');
  await expect(page.locator('.account-form')).toContainText('Đã cập nhật thông tin tài khoản.');
  await page.reload();
  await expect(page.getByLabel('Họ và tên')).toHaveValue('QA Account Patient');
  await expect(page.getByLabel('Số liên hệ')).toHaveValue('0900000000');
  await expect(page.getByLabel('Ngày sinh')).toHaveValue('1998-05-09');
  await expect(page.getByLabel('Giới tính')).toHaveValue('Khác');
  await expect(page.getByLabel('Địa chỉ')).toHaveValue('Da Nang');

  await page.goto('/cai-dat');
  const notifications = page.getByRole('switch', { name: 'Thông báo trong ứng dụng' });
  const initial = await notifications.getAttribute('aria-checked');
  await notifications.click();
  await expect(notifications).toHaveAttribute(
    'aria-checked',
    initial === 'true' ? 'false' : 'true',
  );
  const changed = await notifications.getAttribute('aria-checked');
  await page.reload();
  await expect(page.getByRole('switch', { name: 'Thông báo trong ứng dụng' })).toHaveAttribute(
    'aria-checked',
    changed ?? '',
  );
});

test('registration rejects whitespace-only profile fields and cloud auth never fakes success', async ({
  page,
}) => {
  await page.goto('/dang-ky');
  await page.getByLabel('Họ và tên').fill('   ');
  await page.getByLabel('Số điện thoại').fill('0900000000');
  await page.getByLabel('Địa chỉ email').fill('qa@example.com');
  await page.getByLabel('Mật khẩu', { exact: true }).fill('QA-password-123');
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Tạo tài khoản', exact: true }).click();
  await expect(page.getByRole('alert')).toContainText('Vui lòng nhập họ và tên.');
  await expect(page.locator('.success-notice')).toHaveCount(0);

  await page.getByLabel('Họ và tên').fill('QA Registration');
  await page.getByLabel('Số điện thoại').fill('   ');
  await page.getByRole('button', { name: 'Tạo tài khoản', exact: true }).click();
  await expect(page.getByRole('alert')).toContainText('Vui lòng nhập số điện thoại.');
  await expect(page.locator('.success-notice')).toHaveCount(0);

  await page.goto('/quen-mat-khau');
  await page.getByLabel('Địa chỉ email').fill('qa@example.com');
  await page.getByRole('button', { name: 'Gửi hướng dẫn khôi phục' }).click();
  await expect(page.getByRole('alert')).toContainText('chưa kết nối Supabase');
  await expect(page.locator('.success-notice')).toHaveCount(0);

  await page.goto('/dat-lai-mat-khau');
  await page.getByLabel('Mật khẩu', { exact: true }).fill('QA-password-123');
  await page.getByRole('button', { name: 'Cập nhật mật khẩu' }).click();
  await expect(page.getByRole('alert')).toContainText('chưa kết nối Supabase');
  await expect(page.locator('.success-notice')).toHaveCount(0);
});
