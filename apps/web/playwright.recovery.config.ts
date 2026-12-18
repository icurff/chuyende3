import { defineConfig } from '@playwright/test';

// Dedicated server and fake endpoint prevent recovery tests from contacting hosted Auth.
export default defineConfig({
  testDir: './e2e',
  outputDir: 'test-results/recovery',
  testMatch: 'recovery.spec.ts',
  timeout: 30_000,
  workers: 1,
  reporter: 'list',
  use: { baseURL: 'http://127.0.0.1:5175', channel: process.env.CI ? undefined : 'chrome' },
  webServer: {
    command:
      'node node_modules/vite/bin/vite.js --host 127.0.0.1 --port 5175 --strictPort --bypass-lock',
    url: 'http://127.0.0.1:5175',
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
