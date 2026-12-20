/** Aggregate existing QA data only. Does not create, update, delete, or seed records. */
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createClient } from '@supabase/supabase-js';
import { assertPublicKey } from './cloud-check-utils.mjs';

if (process.argv.length > 2) throw new Error('This inspector accepts no write/seed options.');
const root = resolve(import.meta.dirname, '../../..');
for (const file of ['.env.local', '.env.cloud.local']) {
  const path = resolve(root, 'apps/web', file);
  if (!existsSync(path)) continue;
  for (const raw of readFileSync(path, 'utf8').split(/\r?\n/)) {
    const match = raw.trim().match(/^([A-Z0-9_]+)=(.*)$/);
    if (!match || match[1] in process.env) continue;
    process.env[match[1]] = match[2].trim().replace(/^(['"])(.*)\1$/, '$2');
  }
}
const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const key = process.env.SUPABASE_PUBLISHABLE_KEY || process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
const password = process.env.QA_SEED_PASSWORD;
if (!url || !key || !password) throw new Error('Missing public configuration or QA credentials.');
const parsed = new URL(url);
if (parsed.protocol !== 'https:' || parsed.username || parsed.password)
  throw new Error('Expected a public HTTPS project origin without credentials.');
assertPublicKey(key);
const domain = (process.env.QA_EMAIL_DOMAIN || 'example.com').replace(/^@/, '');
const report = {
  mode: 'read-only',
  checkedAt: new Date().toISOString(),
  projectRef: parsed.hostname.split('.')[0],
  countMethod: 'PostgREST exact HEAD counts under each QA role; not estimated table rows',
  accounts: [],
  notChecked: [
    'deployed frontend SHA',
    'migration ledger',
    'Storage downloads',
    'Realtime event delivery',
    'mutations',
  ],
};
for (const [code, email, expected] of [
  ['patientA', 'qa.patient.a', 'patient'],
  ['patientB', 'qa.patient.b', 'patient'],
  ['reception', 'qa.reception', 'reception'],
  ['doctor', 'qa.doctor', 'doctor'],
  ['admin', 'qa.admin', 'admin'],
]) {
  const client = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const entry = { code, expectedRole: expected, auth: 'BLOCKED', role: null, counts: {} };
  report.accounts.push(entry);
  try {
    const signed = await client.auth.signInWithPassword({ email: email + '@' + domain, password });
    if (signed.error || !signed.data.user) throw new Error('QA_LOGIN_UNAVAILABLE');
    entry.auth = 'PASS';
    const profile = await client
      .from('portal_profiles')
      .select('role')
      .eq('id', signed.data.user.id)
      .single();
    if (profile.error) throw new Error('QA_ROLE_UNAVAILABLE');
    entry.role = profile.data.role;
    entry.roleMatches = entry.role === expected;
    const kinds =
      expected === 'patient'
        ? ['family', 'medicine', 'dose', 'record', 'lab', 'message']
        : ['checkin', 'record', 'lab', 'message'];
    for (const kind of kinds) {
      const result = await client
        .from('portal_entries')
        .select('id', { count: 'exact', head: true })
        .eq('kind', kind);
      entry.counts[kind] =
        result.error || result.count === null
          ? { status: 'UNAVAILABLE', count: null, code: result.error?.code || 'NO_EXACT_COUNT' }
          : { status: 'READ', count: result.count };
    }
    const requests = await client
      .from('portal_requests')
      .select('id', { count: 'exact', head: true });
    entry.counts.requests =
      requests.error || requests.count === null
        ? { status: 'UNAVAILABLE', count: null, code: requests.error?.code || 'NO_EXACT_COUNT' }
        : { status: 'READ', count: requests.count };
  } catch (error) {
    entry.blocker = ['QA_LOGIN_UNAVAILABLE', 'QA_ROLE_UNAVAILABLE'].includes(error.message)
      ? error.message
      : 'QA_INSPECTION_UNAVAILABLE';
  } finally {
    await client.auth.signOut({ scope: 'local' }).catch(() => {});
  }
}
console.log(JSON.stringify(report, null, 2));
if (
  report.accounts.some(
    (a) =>
      a.auth !== 'PASS' ||
      !a.roleMatches ||
      Object.values(a.counts).some((value) => value.status !== 'READ'),
  )
)
  process.exitCode = 2;
