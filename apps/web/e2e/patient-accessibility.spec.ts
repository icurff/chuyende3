import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const routes = [
  '/tong-quan',
  '/bac-si',
  '/bac-si/bs-lan',
  '/co-so-y-te',
  '/co-so-y-te/an-tam-center',
  '/dich-vu',
  '/dat-lich',
  '/lich-hen',
  '/ho-so-y-te',
  '/ho-so-y-te/record-example',
  '/don-thuoc/record-example',
  '/ket-qua',
  '/gia-dinh',
  '/gia-dinh/family-self',
  '/tu-thuoc',
  '/nhat-ky-thuoc',
  '/tin-nhan',
  '/thong-bao',
  '/tai-khoan',
  '/cai-dat',
  '/ho-tro',
  '/tro-ly',
  '/dang-nhap',
  '/dang-ky',
  '/quen-mat-khau',
  '/dat-lai-mat-khau',
];
for (const route of routes) {
  test('automated accessibility: ' + route, async ({ page }, info) => {
    await page.clock.setFixedTime(new Date('2026-12-04T02:00:00Z'));
    await page.goto(route);
    await expect(page.locator('main h1')).toBeVisible();
    const scan = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    const summary = {
      route,
      viewport: page.viewportSize(),
      engine: scan.testEngine,
      violations: scan.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        help: v.help,
        nodes: v.nodes.map((n) => ({ target: n.target, summary: n.failureSummary, html: n.html })),
      })),
      incomplete: scan.incomplete.map((v) => ({ id: v.id, targets: v.nodes.map((n) => n.target) })),
    };
    await info.attach('accessibility-audit', {
      body: JSON.stringify(summary),
      contentType: 'application/json',
    });
    expect(
      scan.violations.map((v) => ({ rule: v.id, targets: v.nodes.map((n) => n.target) })),
    ).toEqual([]);
  });
}

for (const state of [
  'family-dialog',
  'medicine-dialog',
  'no-results',
  'empty-catalog',
  'auth-error',
  'permission',
]) {
  test('automated accessibility state: ' + state, async ({ page }, info) => {
    await page.clock.setFixedTime(new Date('2026-12-04T02:00:00Z'));
    if (state === 'family-dialog' || state === 'medicine-dialog') {
      await page.goto(state === 'family-dialog' ? '/gia-dinh' : '/tu-thuoc');
      await page
        .getByRole('button', {
          name: state === 'family-dialog' ? 'Thêm thành viên' : 'Thêm thuốc',
          exact: true,
        })
        .click();
      const dialog = page.getByRole('dialog');
      await expect(dialog).toBeVisible();
      for (let n = 0; n < 12; n++) {
        await page.keyboard.press('Shift+Tab');
        expect(await dialog.evaluate((el) => el.contains(document.activeElement))).toBe(true);
      }
    } else if (state === 'no-results') {
      await page.goto('/bac-si?q=qa-no-matching-doctor');
      await expect(page.locator('.physician-card')).toHaveCount(0);
    } else if (state === 'empty-catalog') {
      await page.goto('/tong-quan');
      await page.evaluate(() => {
        const key = 'antam.portal.local.v2';
        const s = JSON.parse(localStorage.getItem(key)!);
        for (const c of s.catalog) c.data.active = false;
        localStorage.setItem(key, JSON.stringify(s));
      });
      await page.reload();
      await expect(page.locator('.physician-card')).toHaveCount(0);
    } else if (state === 'auth-error') {
      await page.goto('/quen-mat-khau');
      await page.getByLabel('Địa chỉ email').fill('qa@example.test');
      await page.getByRole('button', { name: 'Gửi hướng dẫn khôi phục' }).click();
      await expect(page.getByRole('alert')).toBeVisible();
    } else {
      await page.goto('/quan-ly');
      await expect(page.getByRole('heading', { name: 'Không có quyền truy cập' })).toBeVisible();
    }
    const scan = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    await info.attach('accessibility-state', {
      body: JSON.stringify({
        state,
        viewport: page.viewportSize(),
        engine: scan.testEngine,
        violations: scan.violations.map((v) => ({
          id: v.id,
          targets: v.nodes.map((n) => n.target),
        })),
        incomplete: scan.incomplete.map((v) => ({
          id: v.id,
          targets: v.nodes.map((n) => n.target),
        })),
      }),
      contentType: 'application/json',
    });
    expect(
      scan.violations.map((v) => ({ rule: v.id, targets: v.nodes.map((n) => n.target) })),
    ).toEqual([]);
    await page.screenshot({ path: info.outputPath(state + '.png'), fullPage: true });
  });
}
