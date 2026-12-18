import { defineConfig } from '@playwright/test';

// Synthetic Auth/Storage endpoints only; no hosted credentials or data.
export default defineConfig({
  testDir: './e2e',
  outputDir: 'test-results/storage',
  testMatch: 'storage-errors.spec.ts',
  timeout: 30_000,
  workers: 1,
  reporter: 'list',
  use: { baseURL: 'http://127.0.0.1:5176', channel: process.env.CI ? undefined : 'chrome' },
  webServer: {
    command:
      'node node_modules/vite/bin/vite.js --host 127.0.0.1 --port 5176 --strictPort --bypass-lock',
    url: 'http://127.0.0.1:5176',
    reuseExistingServer: false,
    env: {
      VITE_SUPABASE_URL: 'http://127.0.0.1:54321',
      VITE_SUPABASE_PUBLISHABLE_KEY: 'test-public-key',
      NEXT_PUBLIC_SUPABASE_URL: '',
      NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: '',
      NEXT_PUBLIC_SUPABASE_ANON_KEY: '',
    },
  },
});
