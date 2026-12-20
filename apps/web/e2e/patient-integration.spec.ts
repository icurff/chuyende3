import { expect, test, type Page } from '@playwright/test';
test.setTimeout(90_000);
test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-04T02:00:00Z'));
});
test('notification read state is reflected in the global bell', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-04T04:00:00Z'));
  await page.goto('/thong-bao');
  await expect(page.locator('.notification-row.unread')).not.toHaveCount(0);
  await page.getByRole('button', { name: 'Đánh dấu đã đọc' }).click();
  await expect(page.locator('.notification-row.unread')).toHaveCount(0);
  await page.reload();
  await expect(page.locator('.notification-row.unread')).toHaveCount(0);
  await page.goto('/tong-quan');
  await expect(page.getByRole('link', { name: 'Thông báo' })).toBeVisible();
  await expect(page.locator('.notification-bell i')).toHaveCount(0);
});

test('patient keyboard focus, skip link and form labels are accessible', async ({ page }) => {
  await page.goto('/tong-quan');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip-link')).toBeFocused();
  const skipTop = await page
    .locator('.skip-link')
    .evaluate((element) => getComputedStyle(element).top);
  expect(skipTop).toBe('10px');

  await page.goto('/dat-lich');
  await expect(page.getByLabel('Người liên hệ')).toBeVisible();
  await expect(page.getByLabel('Số liên hệ')).toBeVisible();
  await page.getByRole('radio', { name: 'Người thân', exact: true }).check();
  await expect(page.getByLabel('Tên người được khám')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Gửi yêu cầu đặt lịch' })).toBeVisible();
});

test('local provider changes propagate to another open tab without sample fallback', async ({
  page,
  context,
}) => {
  await page.goto('/tong-quan');
  const secondTab = await context.newPage();
  await secondTab.goto('/tong-quan');
  await page.goto('/tai-khoan');
  await page.getByLabel('Họ và tên').fill('QA Cross Tab Patient');
  await page.getByRole('button', { name: 'Lưu thông tin' }).click();
  await expect(page.locator('.account-card h2')).toHaveText('QA Cross Tab Patient');
  await expect(secondTab.locator('.profile-link')).toContainText('QA Cross Tab Patient');
  await secondTab.close();
});

test('family profiles with duplicate names stay distinct by ID and self profile is unique', async ({
  page,
}) => {
  await page.goto('/gia-dinh');
  for (const relation of ['Mẹ', 'Con']) {
    await page.getByRole('button', { name: 'Thêm thành viên', exact: true }).click();
    const modal = page.getByRole('dialog');
    await modal.getByLabel('Họ và tên').fill('QA Same Name');
    await modal.getByLabel('Quan hệ').selectOption(relation);
    await modal.getByLabel('Ngày sinh').fill('2015-01-01');
    await modal.getByRole('button', { name: 'Lưu thay đổi' }).click();
    await expect(modal).toHaveCount(0);
  }

  const duplicateCards = page.locator('.member-card').filter({ hasText: 'QA Same Name' });
  await expect(duplicateCards).toHaveCount(2);
  const firstHref = await duplicateCards
    .nth(0)
    .getByRole('link', { name: 'Xem hồ sơ' })
    .getAttribute('href');
  const secondHref = await duplicateCards
    .nth(1)
    .getByRole('link', { name: 'Xem hồ sơ' })
    .getAttribute('href');
  expect(firstHref).toBeTruthy();
  expect(secondHref).toBeTruthy();
  expect(firstHref).not.toBe(secondHref);
  const firstId = firstHref!.split('/').at(-1)!;
  const secondId = secondHref!.split('/').at(-1)!;

  await page.evaluate(
    ({ firstId, secondId }) => {
      const key = 'antam.portal.local.v2';
      const state = JSON.parse(localStorage.getItem(key)!);
      state.entries.push(
        {
          id: 'qa-family-record-first',
          kind: 'record',
          ownerId: 'local-patient',
          peerId: null,
          revision: 1,
          data: {
            patientProfileId: firstId,
            title: 'QA record first profile',
            date: '2026-01-01',
          },
          createdAt: '2026-01-01T00:00:00.000Z',
        },
        {
          id: 'qa-family-record-second',
          kind: 'record',
          ownerId: 'local-patient',
          peerId: null,
          revision: 1,
          data: {
            patientProfileId: secondId,
            title: 'QA record second profile',
            date: '2026-01-02',
          },
          createdAt: '2026-01-02T00:00:00.000Z',
        },
      );
      localStorage.setItem(key, JSON.stringify(state));
    },
    { firstId, secondId },
  );

  await page.goto(firstHref!);
  await expect(page.locator('main')).toContainText('QA record first profile');
  await expect(page.locator('main')).not.toContainText('QA record second profile');
  await page.goto(secondHref!);
  await expect(page.locator('main')).toContainText('QA record second profile');
  await expect(page.locator('main')).not.toContainText('QA record first profile');

  await page.goto('/gia-dinh');
  await page.getByRole('button', { name: 'Thêm thành viên', exact: true }).click();
  const modal = page.getByRole('dialog');
  const relationOptions = await modal.getByLabel('Quan hệ').locator('option').allTextContents();
  expect(relationOptions).not.toContain('Bản thân');
  await modal.getByRole('button', { name: 'Hủy', exact: true }).click();
});

test('patient records remain read-only and missing result files are explicit', async ({ page }) => {
  await page.goto('/ho-so-y-te/record-example');
  await expect(page.getByRole('heading', { name: 'Phiếu khám tổng quát' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Xuất thông tin' })).toBeVisible();
  await expect(page.getByRole('button', { name: /Chỉnh sửa|Lưu thay đổi/ })).toHaveCount(0);

  await page.goto('/ket-qua');
  const missingFile = page.locator('.lab-row').filter({ hasText: 'Phiếu kết quả xét nghiệm mẫu' });
  await missingFile.getByRole('button', { name: 'Xem kết quả' }).click();
  await expect(page.getByRole('heading', { name: 'Chưa có tệp đính kèm' })).toBeVisible();
  await expect(page.locator('.file-viewer')).toContainText(
    'Tài liệu minh họa cách lưu và xem kết quả.',
  );
});
