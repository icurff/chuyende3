import { expect, test, type Page } from '@playwright/test';

const STORE = 'antam.portal.local.v2';
type Item = { id: string; kind: string; data: Record<string, unknown> };

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-04T02:00:00Z'));
  await page.goto('/tong-quan');
});

async function deactivate(page: Page, kinds: string[], ids: string[] = []) {
  await page.evaluate(
    ({ key, kinds, ids }) => {
      const state = JSON.parse(localStorage.getItem(key)!);
      for (const item of state.catalog)
        if (kinds.includes(item.kind) || ids.includes(item.id)) item.data.active = false;
      localStorage.setItem(key, JSON.stringify(state));
    },
    { key: STORE, kinds, ids },
  );
}

test('editing the patient name drops the linked family profile', async ({ page }) => {
  await page.goto('/dat-lich?member=family-mother');
  const profile = page.getByLabel('Chọn hồ sơ người thân');
  await expect(profile).toHaveValue('family-mother');
  await page.locator('[name=patientName]').fill('QA other person');
  await expect(profile).toHaveValue('');
  await page.getByRole('button', { name: '09:30', exact: true }).click();
  await page.locator('[name=contactName]').fill('QA contact');
  await page.locator('[name=phone]').fill('QA-CONTACT');
  await page.getByRole('button', { name: 'Gửi yêu cầu đặt lịch', exact: true }).click();
  await expect(page).toHaveURL(/\/yeu-cau\/YC-/);
  const request = await page.evaluate(
    ({ key, id }) =>
      JSON.parse(localStorage.getItem(key)!).db.requests.find((r: { id: string }) => r.id === id),
    { key: STORE, id: page.url().split('/').at(-1) },
  );
  expect(request.patientName).toBe('QA other person');
  expect(request.patientProfileId).toBeFalsy();
});

test('booking summary shows the facility of the chosen doctor', async ({ page }) => {
  const facility = await page.evaluate(
    (key) =>
      (JSON.parse(localStorage.getItem(key)!).catalog as Item[]).find(
        (c) => c.id === 'an-tam-west',
      )!.data,
    STORE,
  );
  await page.goto('/dat-lich?doctor=bs-thao');
  const summary = page.locator('.summary-card');
  await expect(summary.locator('h3')).toHaveText(String(facility.name));
  await expect(summary).toContainText(String(facility.address));
});

test('an inactive facility cannot be opened by URL', async ({ page }) => {
  await deactivate(page, [], ['an-tam-center']);
  await page.goto('/co-so-y-te/an-tam-center');
  await expect(page.getByText('Không tìm thấy cơ sở')).toBeVisible();
});

test('empty catalog areas explain that nothing is available', async ({ page }) => {
  await deactivate(page, ['doctor', 'service']);
  await page.goto('/tong-quan');
  await expect(page.getByText('Chưa có chuyên khoa đang nhận lịch')).toBeVisible();
  await expect(page.getByText('Chưa có bác sĩ đang nhận lịch', { exact: true })).toBeVisible();
  await page.goto('/dich-vu');
  await expect(page.getByText('Chưa có dịch vụ đang được cung cấp')).toBeVisible();
  await page.goto('/co-so-y-te/an-tam-center');
  await expect(page.getByText('Chưa có bác sĩ đang nhận lịch tại cơ sở này')).toBeVisible();
});
