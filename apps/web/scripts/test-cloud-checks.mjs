import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const fixture = new URL('./cloud-fetch-fixture.mjs', import.meta.url).href;
function run(file, scenario = 'healthy', args = [], overrides = {}) {
  const result = spawnSync(
    process.execPath,
    ['--import', fixture, fileURLToPath(new URL('./' + file, import.meta.url)), ...args],
    {
      encoding: 'utf8',
      timeout: 20000,
      env: {
        ...process.env,
        SUPABASE_URL: 'https://qa.invalid',
        SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_qa',
        SUPABASE_SERVICE_ROLE_KEY: 'sb_secret_qa',
        QA_SEED_PASSWORD: 'qa-only-password',
        QA_TEST_SCENARIO: scenario,
        ...overrides,
      },
    },
  );
  assert.ifError(result.error);
  const split = result.stdout.indexOf('\n{');
  let report;
  if (split >= 0) {
    const end = result.stdout.indexOf('\nQA_HTTP:', split);
    report = JSON.parse(result.stdout.slice(split + 1, end < 0 ? undefined : end));
  }
  const calls = JSON.parse(result.stdout.match(/QA_HTTP:(.*)/)?.[1] || '[]');
  return { ...result, report, calls };
}
test('verify handles failed authentication and still prints a summary', () => {
  const r = run('verify-cloud.mjs', 'auth-fail');
  assert.equal(r.status, 1);
  assert.ok(r.report.failed > 0);
  assert.doesNotMatch(r.stderr, /ReferenceError/);
});
test('default verify only reads business data, even with an existing appointment', () => {
  const r = run('verify-cloud.mjs');
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.equal(r.report.mode, 'read-only');
  assert.ok(
    !r.calls.some(
      (c) => c.path.includes('portal_command') || c.path.includes('/storage/v1/object/'),
    ),
  );
  const logouts = r.calls.filter((c) => c.path === '/auth/v1/logout');
  assert.equal(logouts.length, 5);
  assert.ok(logouts.every((call) => call.scope === 'local'));
});
test('missing admin session stops dependent checks cleanly', () => {
  const r = run('verify-cloud.mjs', 'admin-missing');
  assert.equal(r.status, 1);
  assert.doesNotMatch(r.stderr, /TypeError|ReferenceError/);
});
test('write verify exercises mutation checks and cleans its own appointment', () => {
  const r = run('verify-cloud.mjs', 'healthy', ['--write']);
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.ok(r.calls.some((c) => c.actor === 'patientA' && c.command === 'cancel'));
  assert.ok(r.calls.some((c) => c.method === 'DELETE' && c.path.includes('/storage/')));
});
test('unexpected storage permission leaks fail and attempt file cleanup', () => {
  const r = run('verify-cloud.mjs', 'leak-upload', ['--write']);
  assert.equal(r.status, 1);
  assert.ok(r.calls.some((c) => c.actor === 'patientA' && c.method === 'DELETE'));
});
test('private object concealment is accepted only after an authorized signed URL succeeds', () => {
  const r = run('verify-cloud.mjs', 'hidden-private-object', ['--write']);
  assert.equal(r.status, 0, r.stdout + r.stderr);
});
test('file cleanup errors cannot be reported as successful', () => {
  const r = run('verify-cloud.mjs', 'cleanup-fail', ['--write']);
  assert.equal(r.status, 1);
  assert.ok(r.report.results.some((r) => !r.ok && /cleanup/i.test(r.detail)));
});
test('database outages cannot pass negative authorization checks', () => {
  for (const scenario of ['anon-server-error', 'rpc-server-error']) {
    const r = run('verify-cloud.mjs', scenario);
    assert.equal(r.status, 1, r.stdout);
  }
});
test('probe marks unauthorized storage access unknown, not ready', () => {
  const r = run('probe-cloud.mjs', 'bucket403');
  assert.equal(r.report.bucketReady, null);
  assert.equal(r.report.storageState, 'unknown');
});
test('public probe cannot distinguish a concealed private bucket from a missing bucket', () => {
  const r = run('probe-cloud.mjs', 'bucket404');
  assert.equal(r.status, 0);
  assert.equal(r.report.bucketReady, null);
  assert.equal(r.report.storageState, 'unknown');
});
test('probe still fails for a Storage server outage', () => {
  const r = run('probe-cloud.mjs', 'bucket500');
  assert.equal(r.status, 1);
  assert.equal(r.report.storageState, 'error');
});
test('probe reports a successful bucket lookup ready', () => {
  const r = run('probe-cloud.mjs');
  assert.equal(r.status, 0);
  assert.equal(r.report.bucketReady, true);
});
test('cloud checks reject classic service_role JWT before any request', () => {
  const token =
    'e30.' + Buffer.from(JSON.stringify({ role: 'service_role' })).toString('base64url') + '.qa';
  for (const file of ['probe-cloud.mjs', 'verify-cloud.mjs']) {
    const r = run(file, 'healthy', [], { SUPABASE_PUBLISHABLE_KEY: token });
    assert.equal(r.status, 1);
    assert.equal(r.calls.length, 0);
  }
});
test('seed detects a zero-row optimistic update conflict', () => {
  const r = run('seed-cloud.mjs', 'cas-conflict', ['--yes']);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /revision conflict/i);
});

test('probe treats HTTP 526 as unavailable, not missing schema', () => {
  const r = run('probe-cloud.mjs', 'gateway526');
  assert.equal(r.status, 1);
  assert.equal(r.report.schemaReady, null);
  assert.equal(r.report.authReady, null);
  assert.equal(r.report.availability, 'unavailable');
  assert.doesNotMatch(r.report.note, /migration chưa áp dụng/);
});

test('verify stops before QA logins if the Auth gateway is unavailable', () => {
  const r = run('verify-cloud.mjs', 'gateway526');
  assert.equal(r.status, 1);
  assert.equal(r.report.availability, 'unavailable');
  assert.ok(!r.calls.some((c) => c.path === '/auth/v1/token'));
  assert.doesNotMatch(JSON.stringify(r.report), /<html>/i);
});

test('probe distinguishes a missing table from a network failure', () => {
  const missing = run('probe-cloud.mjs', 'catalog404');
  assert.equal(missing.report.schemaReady, false);
  const offline = run('probe-cloud.mjs', 'network-outage');
  assert.equal(offline.status, 1);
  assert.equal(offline.report.schemaReady, null);
  assert.equal(offline.report.availability, 'unavailable');
});
