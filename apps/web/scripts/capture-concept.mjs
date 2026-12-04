import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const target = new URL('../../../docs/implementation/evidence/2026-12-04/', import.meta.url);
await mkdir(target, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  const capture = async (route, width, height, name) => {
    await page.setViewportSize({ width, height });
    await page.goto('http://127.0.0.1:5173' + route, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: fileURLToPath(new URL(name, target)), fullPage: true });
  };
  await capture('/dat-lich', 1440, 1100, 'booking-desktop.png');
  await capture('/dat-lich', 375, 900, 'booking-mobile.png');
  await capture('/tiep-nhan', 1440, 1000, 'reception-desktop.png');
  await capture('/tiep-nhan', 375, 900, 'reception-mobile.png');
  const proposalId = await page.evaluate(() => {
    const db = JSON.parse(localStorage.getItem('antam.healthcare.concept.v1'));
    return db.requests.find((record) => record.status === 'reschedule').id;
  });
  await capture('/yeu-cau/' + proposalId, 1440, 1000, 'proposal-desktop.png');
  await capture('/yeu-cau/' + proposalId, 375, 900, 'proposal-mobile.png');
  console.log(JSON.stringify({ captures: 6, pageErrors: errors }));
} finally {
  await browser.close();
}
