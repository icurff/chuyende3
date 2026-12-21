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
test('family deletion requires confirmation and persists after accepting it', async ({ page }) => {
  await page.goto('/gia-dinh');
  await page.getByRole('button', { name: 'Thêm thành viên', exact: true }).click();
  const modal = page.getByRole('dialog');
  await modal.getByLabel('Họ và tên').fill('QA Delete Relative');
  await modal.getByLabel('Quan hệ').selectOption('Mẹ');
  await modal.getByLabel('Ngày sinh').fill('2000-01-01');
  await modal.getByRole('button', { name: 'Lưu thay đổi' }).click();
  await expect(modal).toHaveCount(0);
  const remove = page.getByRole('button', { name: 'Xóa QA Delete Relative', exact: true });
  page.once('dialog', (d) => void d.dismiss());
  await remove.click();
  await expect(remove).toBeVisible();
  page.once('dialog', (d) => void d.accept());
  await remove.click();
  await expect(remove).toHaveCount(0);
  await page.reload();
  await expect(page.locator('main')).not.toContainText('QA Delete Relative');
});
test('reception list opens the exact request from the visible desktop or mobile row', async ({
  page,
}) => {
  await role(page, 'reception');
  await page.goto('/quan-ly/lich-hen');
  const link = page.locator('a.table-action:visible, a.mobile-request:visible').first();
  const href = (await link.getAttribute('href'))!;
  expect(href).toMatch(/^\/quan-ly\/lich-hen\/YC-/);
  const id = href.split('/').at(-1)!;
  await link.click();
  await expect(page).toHaveURL(new RegExp(href + '$'));
  await expect(page.locator('main')).toContainText(id);
});
test('notification links follow each local role and never claim email delivery', async ({
  page,
}) => {
  for (const value of ['patient', 'reception', 'doctor']) {
    if (value !== 'patient') await role(page, value);
    await page.goto('/thong-bao');
    const links = page.locator('.notification-row');
    await expect(links).not.toHaveCount(0);
    const prefix =
      value === 'patient'
        ? '/lich-hen/'
        : value === 'doctor'
          ? '/chuyen-mon/ho-so?request='
          : '/quan-ly/lich-hen/';
    for (const a of await links.all())
      expect(await a.getAttribute('href')).toMatch(
        new RegExp('^' + prefix.replace('?', '\\?') + 'YC-'),
      );
  }
  await role(page, 'patient');
  await page.goto('/cai-dat');
  await expect(page.locator('main')).toContainText('chưa gửi push/email ngoài ứng dụng');
});
test('clinical records distinguish two assigned requests with identical patient names', async ({
  page,
}) => {
  await page.goto('/tong-quan');
  await page.evaluate(() => {
    const key = 'antam.portal.local.v2';
    const s = JSON.parse(localStorage.getItem(key)!);
    const base = s.db.requests.find((r: { status: string }) => r.status === 'confirmed');
    for (const [index, time] of ['10:30', '13:30'].entries()) {
      const id = 'YC-QA-TWIN-' + index;
      const r = structuredClone(base);
      r.id = id;
      r.doctorId = 'bs-lan';
      r.patientName = 'QA Trùng Tên';
      r.submissionId = crypto.randomUUID();
      r.requestedTime = time;
      r.confirmedTime = time;
      r.events = r.events.map((e: Record<string, unknown>) => ({
        ...e,
        eventId: crypto.randomUUID(),
        ...(e.action === 'confirm' ? { time } : {}),
      }));
      s.db.requests.push(r);
      s.entries.push({
        id: 'qa-record-twin-' + index,
        kind: 'record',
        ownerId: 'local-patient',
        peerId: null,
        revision: 1,
        data: {
          requestId: id,
          title: 'QA Record Twin ' + index,
          complaint: 'Synthetic ' + index,
          assessment: 'QA',
          plan: 'QA',
        },
        createdAt: '2026-12-04T02:00:00.000Z',
      });
    }
    localStorage.setItem(key, JSON.stringify(s));
  });
  await role(page, 'doctor');
  for (const index of [0, 1]) {
    await page.goto('/chuyen-mon/ho-so?request=YC-QA-TWIN-' + index);
    await expect(page.getByLabel('Chọn lịch khám đã xác nhận')).toHaveValue('YC-QA-TWIN-' + index);
    await expect(page.locator('main')).toContainText('QA Record Twin ' + index);
    await expect(page.locator('main')).not.toContainText('QA Record Twin ' + (1 - index));
  }
});
test('guidance remains static and reports never invent revenue from catalog fees', async ({
  page,
}) => {
  await page.goto('/ho-tro');
  await expect(page.locator('main')).toContainText('không kết nối AI y tế');
  await expect(page.locator('main')).toContainText('chưa cấu hình cổng thanh toán');
  await expect(page.locator('main')).toContainText('chưa có luồng xác nhận thu tiền');
  for (const a of await page.locator('.faq-list a').all())
    expect(await a.getAttribute('href')).toMatch(/^\//);
  await page.goto('/tro-ly');
  await expect(page.locator('main')).toContainText('Chưa kết nối mô hình AI');
  await role(page, 'admin');
  await page.goto('/quan-ly/thong-ke');
  await expect(page.locator('main')).toContainText('không hiển thị doanh thu');
  await expect(page.locator('main')).toContainText(
    'phí tham khảo trong danh mục không phải doanh thu',
  );
});
