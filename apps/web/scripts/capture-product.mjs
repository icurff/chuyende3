import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const target = new URL(
  '../../../docs/implementation/evidence/2026-12-07/product/',
  import.meta.url,
);
await mkdir(target, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const capture = async (route, width, name) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('http://127.0.0.1:5173' + route, { waitUntil: 'networkidle' });
    await page.locator('.loading-state').waitFor({ state: 'hidden' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: fileURLToPath(new URL(name, target)), fullPage: true });
    console.log(
      JSON.stringify({
        route,
        width,
        title: await page.locator('main h1').allTextContents(),
        overflow: await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),
      }),
    );
  };
  await capture('/tong-quan', 1440, 'home-desktop.png');
  await capture('/tong-quan', 375, 'home-mobile.png');
  await capture('/bac-si', 1440, 'doctors-desktop.png');
  await capture('/gia-dinh', 375, 'family-mobile.png');
  await capture('/dat-lich', 768, 'booking-tablet.png');
  await capture('/lich-hen', 375, 'appointments-mobile.png');
  await capture('/ho-so-y-te', 1440, 'records-desktop.png');
  await capture('/tin-nhan', 375, 'messages-mobile.png');
  await page.goto('http://127.0.0.1:5173/cai-dat');
  await page.locator('.development-tools select').selectOption('admin');
  await capture('/quan-ly', 1440, 'admin-desktop.png');
  await capture('/quan-ly/bac-si', 375, 'admin-doctors-mobile.png');
  await writeFile(
    new URL('visual-result.json', target),
    JSON.stringify({ pageErrors: errors }, null, 2),
  );
  console.log(JSON.stringify({ pageErrors: errors }));
} finally {
  await browser.close();
}
