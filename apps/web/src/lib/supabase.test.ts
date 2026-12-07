import { afterEach, describe, expect, it, vi } from 'vitest';

const createClient = vi.hoisted(() => vi.fn(() => ({})));
vi.mock('@supabase/supabase-js', () => ({ createClient }));

async function configure(values: Record<string, string>) {
  vi.resetModules();
  for (const name of [
    'VITE_SUPABASE_URL',
    'VITE_SUPABASE_PUBLISHABLE_KEY',
    'NEXT_PUBLIC_SUPABASE_URL',
    'NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY',
    'NEXT_PUBLIC_SUPABASE_ANON_KEY',
  ])
    vi.stubEnv(name, values[name] ?? '');
  return import('./supabase');
}

afterEach(() => {
  vi.unstubAllEnvs();
  createClient.mockClear();
});

describe('Supabase public configuration', () => {
  it('uses the Vercel publishable key', async () => {
    const result = await configure({
      NEXT_PUBLIC_SUPABASE_URL: 'https://example.supabase.co',
      NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_example',
      NEXT_PUBLIC_SUPABASE_ANON_KEY: 'anon',
    });
    expect(result.cloudConfigured).toBe(true);
    expect(createClient).toHaveBeenCalledWith(
      'https://example.supabase.co',
      'sb_publishable_example',
      expect.anything(),
    );
  });

  it('uses the anon key when publishable key is missing', async () => {
    const result = await configure({
      NEXT_PUBLIC_SUPABASE_URL: 'https://example.supabase.co',
      NEXT_PUBLIC_SUPABASE_ANON_KEY: 'anon',
    });
    expect(result.cloudConfigured).toBe(true);
    expect(createClient).toHaveBeenCalledWith(
      'https://example.supabase.co',
      'anon',
      expect.anything(),
    );
  });

  it('does not combine incomplete Vite configuration with Vercel configuration', async () => {
    const result = await configure({
      VITE_SUPABASE_URL: 'https://local.example',
      NEXT_PUBLIC_SUPABASE_URL: 'https://example.supabase.co',
      NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_example',
    });
    expect(result.cloudConfigured).toBe(false);
    expect(result.configurationError).not.toBe('');
    expect(createClient).not.toHaveBeenCalled();
  });

  it('rejects a secret key from the Vercel configuration', async () => {
    const result = await configure({
      NEXT_PUBLIC_SUPABASE_URL: 'https://example.supabase.co',
      NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: 'sb_secret_example',
    });
    expect(result.cloudConfigured).toBe(false);
    expect(createClient).not.toHaveBeenCalled();
  });
});
