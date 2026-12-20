import { chromium } from '../apps/web/node_modules/@playwright/test/index.mjs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const root = resolve(import.meta.dirname, '..');
const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(resolve(root, 'docs/showcase/Healthcare-Portal-Final.html')).href);
  await page.evaluate(() => document.fonts.ready);
  const overflow = await page.locator('article, aside, h1').evaluateAll(nodes =>
    nodes.filter(n => n.scrollHeight > n.clientHeight + 2 || n.scrollWidth > n.clientWidth + 2)
      .map(n => n.textContent));
  if (overflow.length) throw new Error('Slide text overflow: ' + JSON.stringify(overflow));
  await page.pdf({ path: resolve(root, 'docs/showcase/Healthcare-Portal-Final.pdf'),
    preferCSSPageSize: true, printBackground: true });
  for (const n of [0, 8, 9, 15]) {
    await page.locator('.slide').nth(n).screenshot({
      path: resolve(root, 'local-only/slide-' + (n + 1) + '.png') });
  }
  console.log(JSON.stringify({ slides: await page.locator('.slide').count(), overflow: 0, pdf: 'written' }));
} finally { await browser.close(); }
