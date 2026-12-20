import { createClient } from '@supabase/supabase-js';
const localUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const localKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();
const useViteConfig = Boolean(localUrl || localKey);
const url = useViteConfig ? localUrl : import.meta.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
const key = useViteConfig
  ? localKey
  : import.meta.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ||
    import.meta.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
let issue = '';
if (Boolean(url) !== Boolean(key)) issue = 'Cấu hình Supabase còn thiếu URL hoặc publishable key.';
if (url) {
  try {
    const parsed = new URL(url);
    if (!['https:', 'http:'].includes(parsed.protocol)) throw Error();
  } catch {
    issue = 'Supabase URL không hợp lệ.';
  }
}
if (key?.startsWith('sb_secret_'))
  issue = 'Không được dùng secret key ở frontend. Hãy cấu hình publishable key.';
if (key?.split('.').length === 3) {
  try {
    const payload = JSON.parse(atob(key.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    if (payload.role === 'service_role') issue = 'Không được dùng service_role key ở frontend.';
  } catch {
    /* Non-JWT public keys are handled by Supabase. */
  }
}
export const configurationError = issue;
export const cloudConfigured = Boolean(url && key && !issue);
export const supabase = cloudConfigured
  ? createClient(url!, key!, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
    })
  : null;
