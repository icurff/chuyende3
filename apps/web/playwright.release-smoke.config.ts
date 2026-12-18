import { defineConfig } from '@playwright/test';

const target = process.env.RELEASE_SMOKE_URL;
if (!target) throw new Error('Đặt RELEASE_SMOKE_URL thành URL gốc của bản cần kiểm tra.');
const url = new URL(target);
if (
  !['http:', 'https:'].includes(url.protocol) ||
  url.username ||
  url.password ||
  url.pathname !== '/' ||
  url.search ||
  url.hash ||
  (url.protocol === 'http:' && !['localhost', '127.0.0.1', '[::1]'].includes(url.hostname))
) {
  throw new Error(
    'URL phải là origin HTTPS, hoặc HTTP trên localhost; không kèm đường dẫn hay token.',
  );
}

export default defineConfig({
  testDir: './e2e',
  outputDir: 'test-results/release-smoke',
  testMatch: 'release-smoke.spec.ts',
  timeout: 30_000,
  workers: 1,
  reporter: 'list',
  use: {
    baseURL: url.origin,
    channel: process.env.CI ? undefined : 'chrome',
    trace: 'off',
    screenshot: 'off',
  },
});
