import { expect, test } from '@playwright/test';
const key = 'antam.healthcare.concept.v1';

test('booking for a family member, proposing, responding, then confirming', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/dat-lich');
  await page.getByRole('button', { name: '09:30', exact: true }).click();
  await page.locator('[name=contactName]').fill('Người liên hệ QA (mẫu)');
  await page.locator('[name=phone]').fill('SỐ-DEMO');
  await page.getByLabel('Người thân', { exact: true }).check();
  await page.locator('[name=patientName]').fill('Người khám QA (mẫu)');
  await page.locator('[name=note]').fill('<img src=x onerror=alert(1)> · dữ liệu giả');
  await page.getByRole('button', { name: 'Gửi yêu cầu đặt lịch', exact: true }).click();
  await expect(page).toHaveURL(/\/yeu-cau\/YC-/);
  const id = page.url().split('/').at(-1)!;
  await expect(page.locator('.contact-card')).toContainText('Người khám QA (mẫu)');
  await expect(page.locator('.contact-card')).toContainText('Người liên hệ QA (mẫu)');
  await expect(page.locator('.contact-card img')).toHaveCount(0);
  await page.reload();
  await expect(page.locator('.detail-title')).toContainText(id);
  await page.goto('/tiep-nhan/' + id);
  await page.getByRole('button', { name: 'Đề nghị giờ khác', exact: true }).click();
  await page.getByLabel('Giờ thay thế cùng ngày').selectOption('10:00');
  await page.getByLabel('Lý do đề nghị').fill('Điều chỉnh giờ trong demo');
  await page.getByRole('button', { name: 'Gửi đề nghị mới' }).click();
  await expect(page.locator('.detail-title .badge')).toHaveText('Chờ phản hồi giờ mới');
  await page.getByRole('link', { name: 'Xem phía người đặt' }).click();
  await page.getByRole('button', { name: 'Đồng ý giờ mới' }).click();
  await expect(page.locator('.detail-title .badge')).toHaveText('Đã đồng ý · chờ xác nhận');
  await expect(page.locator('.confirmed-time')).toHaveCount(0);
  await page.goto('/tiep-nhan/' + id);
  await page.getByRole('button', { name: 'Xác nhận lịch khám', exact: true }).click();
  await expect(page.locator('.confirmed-time')).toContainText('10:00');
  await expect(page.locator('.detail-title .badge')).toHaveText('Đã xác nhận');
  await page.goto('/dat-lich');
  await expect(page.getByRole('button', { name: '10:00', exact: true })).toBeDisabled();
  expect(errors).toEqual([]);
});

test('unknown IDs never show another request; routes fit the viewport', async ({ page }) => {
  await page.goto('/dat-lich');
  const id = await page.evaluate((k) => JSON.parse(localStorage.getItem(k)!).requests[0].id, key);
  for (const route of [
    '/dat-lich',
    '/tra-cuu',
    '/tiep-nhan',
    '/yeu-cau/' + id,
    '/tiep-nhan/' + id,
  ]) {
    await page.goto(route);
    await expect(page.locator('h1')).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
      route,
    ).toBe(true);
  }
  await page.goto('/yeu-cau/UNKNOWN-ID');
  await expect(
    page.getByRole('heading', { name: 'Không tìm thấy yêu cầu', exact: true }),
  ).toBeVisible();
  await expect(page.locator('.contact-card')).toHaveCount(0);
  await page.goto('/tiep-nhan/UNKNOWN-ID');
  await expect(
    page.getByRole('heading', { name: 'Không tìm thấy yêu cầu', exact: true }),
  ).toBeVisible();
});

test('changing doctor/date clears time, preserves inputs, search counts respect keyword', async ({
  page,
}) => {
  await page.goto('/dat-lich');
  await page.locator('[name=contactName]').fill('QA giả định');
  await page.getByRole('button', { name: '09:30', exact: true }).click();
  await page.locator('.date-button').nth(1).click();
  await expect(page.locator('.slot[aria-pressed=true]')).toHaveCount(0);
  await expect(page.locator('[name=contactName]')).toHaveValue('QA giả định');
  await page.getByRole('button', { name: '09:30', exact: true }).click();
  await page.locator('.doctor-card').nth(1).click();
  await expect(page.locator('.slot[aria-pressed=true]')).toHaveCount(0);
  await expect(page.locator('[name=contactName]')).toHaveValue('QA giả định');
  await page.goto('/tiep-nhan');
  await page.getByRole('textbox', { name: 'Tìm yêu cầu' }).fill('  phạm linh  ');
  await expect(page.locator('.request-results tbody tr')).toHaveCount(1);
  await expect(page.locator('.filter-tabs button').first()).toContainText('1');
  await page.locator('.filter-tabs button').filter({ hasText: 'Đã xác nhận' }).click();
  await expect(page.getByRole('heading', { name: 'Không có yêu cầu khớp bộ lọc' })).toBeVisible();
  await expect(page.locator('.filter-tabs button').first()).toContainText('1');
});

test('corrupt storage blocks actions; reset requires confirmation and clears form', async ({
  page,
}) => {
  await page.goto('/dat-lich');
  await page.evaluate((k) => localStorage.setItem(k, '{broken'), key);
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Không thể mở dữ liệu demo' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Gửi yêu cầu đặt lịch', exact: true })).toHaveCount(
    0,
  );
  await page.getByRole('button', { name: 'Khôi phục mẫu', exact: true }).click();
  await page.getByRole('button', { name: 'Giữ dữ liệu', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Không thể mở dữ liệu demo' })).toBeVisible();
  await page.getByRole('button', { name: 'Khôi phục mẫu', exact: true }).click();
  await page.getByRole('button', { name: 'Đặt lại dữ liệu mẫu', exact: true }).click();
  await expect(
    page.getByRole('heading', { name: 'Đặt lịch khám, nhẹ nhàng hơn.', exact: true }),
  ).toBeVisible();
  await page.locator('[name=contactName]').fill('Dữ liệu cần giữ khi hủy');
  await page.getByRole('button', { name: 'Đặt lại demo' }).click();
  await page.getByRole('button', { name: 'Giữ dữ liệu', exact: true }).click();
  await expect(page.locator('[name=contactName]')).toHaveValue('Dữ liệu cần giữ khi hủy');
  await page.getByRole('button', { name: 'Đặt lại demo' }).click();
  await page.getByRole('button', { name: 'Đặt lại dữ liệu mẫu', exact: true }).click();
  await expect(page.locator('[name=contactName]')).toHaveValue('');
});

test('a valid empty database stays empty, and invalid schema is not shown', async ({ page }) => {
  await page.goto('/dat-lich');
  await page.evaluate((k) => {
    const db = JSON.parse(localStorage.getItem(k)!);
    db.requests = [];
    localStorage.setItem(k, JSON.stringify(db));
  }, key);
  await page.goto('/tiep-nhan');
  await expect(page.getByRole('heading', { name: 'Chưa có yêu cầu đặt lịch' })).toBeVisible();
  expect(
    await page.evaluate((k) => JSON.parse(localStorage.getItem(k)!).requests.length, key),
  ).toBe(0);
  await page.getByRole('button', { name: 'Đặt lại demo' }).click();
  await page.getByRole('button', { name: 'Đặt lại dữ liệu mẫu', exact: true }).click();
  await page.evaluate((k) => {
    const db = JSON.parse(localStorage.getItem(k)!);
    db.requests[0].status = 'confirmed';
    delete db.requests[0].confirmedTime;
    localStorage.setItem(k, JSON.stringify(db));
  }, key);
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Không thể mở dữ liệu demo' })).toBeVisible();
});
