#!/usr/bin/env node
/**
 * Kiểm tra read-only xem schema hosted đã được áp dụng chưa.
 * Chỉ cần publishable key trong apps/web/.env.local; không cần tài khoản QA.
 *
 *   npm run probe:cloud
 */
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { assertPublicKey, bucketState } from './cloud-check-utils.mjs';

const repoRoot = resolve(import.meta.dirname, '../../..');

function loadEnvFile(path) {
  if (!existsSync(path)) return;
  for (const raw of readFileSync(path, 'utf8').split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq < 1) continue;
    const name = line.slice(0, eq).trim();
    let value = line.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    )
      value = value.slice(1, -1);
    if (!(name in process.env)) process.env[name] = value;
  }
}

loadEnvFile(resolve(repoRoot, 'apps/web/.env.local'));
loadEnvFile(resolve(repoRoot, 'apps/web/.env.cloud.local'));

const url = (process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '').replace(/\/$/, '');
const key = (
  process.env.SUPABASE_PUBLISHABLE_KEY ||
  process.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  ''
).trim();

if (!url || !key) {
  console.error('LỖI: thiếu SUPABASE_URL hoặc publishable key.');
  process.exit(1);
}
try {
  assertPublicKey(key);
} catch (error) {
  console.error(error.message);
  process.exit(1);
}

async function probe(path, init = {}) {
  try {
    const response = await fetch(url + path, {
      ...init,
      headers: {
        apikey: key,
        Authorization: 'Bearer ' + key,
        ...(init.body ? { 'Content-Type': 'application/json' } : {}),
        ...init.headers,
      },
    });
    const text = await response.text();
    return { path, status: response.status, body: text.slice(0, 300) };
  } catch {
    return { path, status: 0, body: 'Network request failed' };
  }
}

const results = [];
results.push(await probe('/auth/v1/settings'));
results.push(await probe('/rest/v1/portal_catalog?select=id,kind&limit=1'));
results.push(await probe('/rest/v1/portal_requests?select=id&limit=1'));
results.push(await probe('/storage/v1/bucket/medical-documents'));

for (const result of results) console.log(`${result.status}  ${result.path}`);

const coreUnavailable = results.slice(0, 2).some((r) => r.status === 0 || r.status >= 500);
const schemaMissing = results[1].status === 404 && /PGRST205|42P01/.test(results[1].body);
const schemaReady = results[1].status === 200 ? true : schemaMissing ? false : null;
const authReady =
  results[0].status === 200
    ? true
    : results[0].status === 0 || results[0].status >= 500
      ? null
      : false;
const storageState = bucketState(results[3]);
const bucketReady = storageState === 'ready' ? true : storageState === 'missing' ? false : null;
const note = coreUnavailable
  ? 'Auth/Data API chưa truy cập được (HTTP ' +
    results
      .slice(0, 2)
      .map((r) => r.status || 'network')
      .join('/') +
    '). Chưa xác định schema; kiểm tra trạng thái project, mạng hoặc SSL trước khi thay đổi dữ liệu.'
  : schemaReady
    ? storageState === 'unknown'
      ? 'Schema đã hiện; public key không xác định được bucket private. Cần kiểm chứng Storage riêng bằng tài khoản QA.'
      : 'Schema đã hiện; kiểm tra dữ liệu bằng verify:cloud.'
    : schemaMissing
      ? 'Không tìm thấy portal_catalog trong schema cache; đối chiếu migration và schema trước khi thay đổi.'
      : 'Chưa xác định được schema từ phản hồi hiện tại; kiểm tra quyền/cấu hình, không suy ra dữ liệu rỗng.';

console.log(
  JSON.stringify(
    {
      project: url,
      schemaReady,
      bucketReady,
      storageState,
      authReady,
      availability: coreUnavailable ? 'unavailable' : 'reachable',
      note,
    },
    null,
    2,
  ),
);
process.exit(
  schemaReady === true && authReady === true && !['missing', 'error'].includes(storageState)
    ? 0
    : 1,
);
