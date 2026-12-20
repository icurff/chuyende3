#!/usr/bin/env node
/**
 * Kiểm tra nhanh cấu hình hosted bằng tài khoản QA đã tạo bởi seed-cloud.mjs.
 *
 * Mặc định chỉ đọc. Thêm --write để tạo một yêu cầu đặt lịch QA rồi kiểm tra
 * cách ly giữa các tài khoản. Không dùng service_role, không in token/mật khẩu.
 *
 * Cách dùng:
 *   $env:QA_SEED_PASSWORD = '<mật khẩu đã dùng khi seed>'
 *   npm run verify:cloud
 *   npm run verify:cloud -- --write
 */
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createClient } from '@supabase/supabase-js';
import { assertPublicKey, permissionDenied } from './cloud-check-utils.mjs';

const repoRoot = resolve(import.meta.dirname, '../../..');
const write = process.argv.includes('--write');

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

const url = (process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '').trim();
const publicKey = (
  process.env.SUPABASE_PUBLISHABLE_KEY ||
  process.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  ''
).trim();
const password = (process.env.QA_SEED_PASSWORD || '').trim();
const emailDomain = (process.env.QA_EMAIL_DOMAIN || 'example.com').replace(/^@/, '').trim();
const doctorCatalogId = (process.env.QA_DOCTOR_CATALOG_ID || 'bs-lan').trim();

function fail(message) {
  console.error(`\nLỖI: ${message}\n`);
  process.exit(1);
}

if (!url || !publicKey) fail('Thiếu SUPABASE_URL hoặc publishable key trong môi trường.');
if (!password) fail('Thiếu QA_SEED_PASSWORD (mật khẩu đã dùng khi chạy seed:cloud).');
try {
  assertPublicKey(publicKey);
} catch (error) {
  fail(error.message);
}

const accounts = {
  patientA: `qa.patient.a@${emailDomain}`,
  patientB: `qa.patient.b@${emailDomain}`,
  reception: `qa.reception@${emailDomain}`,
  doctor: `qa.doctor@${emailDomain}`,
  admin: `qa.admin@${emailDomain}`,
};

const slots = [
  '08:00',
  '08:30',
  '09:00',
  '09:30',
  '10:00',
  '10:30',
  '13:30',
  '14:00',
  '14:30',
  '15:00',
  '15:30',
  '16:00',
];

function makeClient() {
  return createClient(url, publicKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

function nextWorkingDate() {
  const shifted = new Date(Date.now() + 7 * 60 * 60 * 1000);
  const date = new Date(
    Date.UTC(shifted.getUTCFullYear(), shifted.getUTCMonth(), shifted.getUTCDate() + 1),
  );
  while (date.getUTCDay() === 0) date.setUTCDate(date.getUTCDate() + 1);
  return date.toISOString().slice(0, 10);
}

async function signIn(email) {
  const client = makeClient();
  const { data, error } = await client.auth.signInWithPassword({ email, password });
  if (error)
    throw new Error(
      `Không đăng nhập được ${email}: ${error.message}. Đã chạy npm run seed:cloud chưa?`,
    );
  return { client, id: data.user.id };
}

let availability = 'reachable';
const results = [];
function record(name, ok, detail) {
  results.push({ name, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`);
}
async function check(name, fn) {
  try {
    const detail = await fn();
    record(name, true, detail);
  } catch (error) {
    record(name, false, error.message);
  }
}

const anon = makeClient();
const session = {};
let createdRequestId = null;
let requestRevision = 1;

try {
  // A gateway outage is not a missing schema or an invalid QA password.
  // Fail before dependent logins/SQL instead of printing an HTML error page.
  let settings;
  try {
    settings = await fetch(url.replace(/\/$/, '') + '/auth/v1/settings', {
      headers: { apikey: publicKey, Authorization: 'Bearer ' + publicKey },
    });
  } catch {
    availability = 'unavailable';
    throw new Error('Không kết nối được Auth API; kiểm tra project/mạng trước khi thử lại.');
  }
  if (!settings.ok) {
    availability = settings.status >= 500 ? 'unavailable' : 'reachable';
    throw new Error(
      'Auth API trả HTTP ' +
        settings.status +
        '; chưa kiểm chứng được hosted data. Không suy ra tài khoản QA hoặc migration bị thiếu.',
    );
  }
  await check('anon đọc được catalog đã seed', async () => {
    const { data, error } = await anon.from('portal_catalog').select('id,kind').limit(5);
    if (error) throw new Error(error.message);
    if (!data?.length) throw new Error('Catalog rỗng: chưa chạy seed.sql hoặc RLS chặn nhầm.');
    return `${data.length} dòng`;
  });

  await check('anon không đọc được yêu cầu đặt lịch', async () => {
    const { data, error } = await anon.from('portal_requests').select('id').limit(1);
    if (error) {
      if (!permissionDenied(error)) throw error;
      return `bị chặn (${error.message})`;
    }
    if (data?.length) throw new Error('Anon đọc được portal_requests.');
    return '0 dòng';
  });

  for (const [key, email] of Object.entries(accounts)) {
    await check(`đăng nhập ${key}`, async () => {
      session[key] = await signIn(email);
      return email;
    });
  }

  if (
    !session.patientA ||
    !session.patientB ||
    !session.reception ||
    !session.doctor ||
    !session.admin
  )
    throw new Error('Thiếu phiên đăng nhập; bỏ qua các kiểm tra phụ thuốc.');

  await check('patient chỉ đọc profile của mình', async () => {
    const { data, error } = await session.patientA.client.from('portal_profiles').select('id');
    if (error) throw new Error(error.message);
    if (data?.length !== 1 || data[0].id !== session.patientA.id)
      throw new Error(`Thấy ${data?.length ?? 0} profile, không phải chỉ của mình.`);
    return '1 profile';
  });

  await check('role lấy từ database đúng seed', async () => {
    const expected = {
      patientA: 'patient',
      reception: 'reception',
      doctor: 'doctor',
      admin: 'admin',
    };
    for (const [key, role] of Object.entries(expected)) {
      const { data, error } = await session[key].client
        .from('portal_profiles')
        .select('role')
        .eq('id', session[key].id)
        .single();
      if (error) throw new Error(`${key}: ${error.message}`);
      if (data.role !== role) throw new Error(`${key} có role ${data.role}, mong đợi ${role}.`);
    }
    return 'patient/reception/doctor/admin';
  });

  await check(`bác sĩ ${doctorCatalogId} đã liên kết đúng tài khoản`, async () => {
    const { data, error } = await session.admin.client
      .from('portal_catalog')
      .select('id,data')
      .eq('id', doctorCatalogId)
      .single();
    if (error) throw new Error(error.message);
    if (data.data?.userId !== session.doctor.id)
      throw new Error(`userId của ${doctorCatalogId} không khớp tài khoản doctor.`);
    return `${doctorCatalogId} → doctor`;
  });

  await check('patient thường không gọi được portal_admin_users', async () => {
    const { error } = await session.patientA.client.rpc('portal_admin_users');
    if (!error) throw new Error('RPC quản trị không chặn patient.');
    if (!permissionDenied(error)) throw error;
    return 'bị chặn';
  });

  let requestId = '';
  let requestDoctor = '';

  if (write) {
    await check('patient A tạo yêu cầu đặt lịch', async () => {
      const date = nextWorkingDate();
      let lastError = '';
      for (const candidate of slots) {
        const command = {
          type: 'create',
          operationId: crypto.randomUUID(),
          submissionId: crypto.randomUUID(),
          input: {
            doctorId: doctorCatalogId,
            date,
            requestedTime: candidate,
            contactName: 'QA Bệnh nhân A',
            patientName: 'QA Bệnh nhân A',
            phone: '0000000000',
            note: 'Dữ liệu kiểm thử tự động; có thể xóa sau QA.',
          },
        };
        const { data, error } = await session.patientA.client.rpc('portal_command', { command });
        if (!error && data?.id) {
          requestId = data.id;
          createdRequestId = data.id;
          requestRevision = data.revision;
          requestDoctor = data.doctorId ?? doctorCatalogId;
          return `${data.id} · ${date} ${candidate}`;
        }
        lastError = error?.message ?? 'RPC không trả id yêu cầu.';
        if (!/unavailable|conflict/i.test(lastError)) break;
      }
      throw new Error(lastError || `Không còn slot trống cho ${doctorCatalogId} ngày ${date}.`);
    });
  } else {
    try {
      const { data, error } = await session.patientA.client
        .from('portal_requests')
        .select('id,doctor_id,revision')
        .limit(1)
        .maybeSingle();
      if (error) throw new Error(error.message);
      if (data) {
        requestId = data.id;
        requestDoctor = data.doctor_id;
        record('tìm yêu cầu sẵn có của patient A', true, data.id);
      } else {
        record(
          'tìm yêu cầu sẵn có của patient A',
          true,
          'chưa có yêu cầu; bỏ qua kiểm tra cách ly (chạy --write để kiểm tra đầy đủ)',
        );
      }
    } catch (error) {
      record('tìm yêu cầu sẵn có của patient A', false, error.message);
    }
  }

  if (requestId) {
    await check('patient B không đọc được yêu cầu của patient A', async () => {
      const { data, error } = await session.patientB.client
        .from('portal_requests')
        .select('id')
        .eq('id', requestId)
        .maybeSingle();
      if (error) throw new Error(error.message);
      if (data) throw new Error('Patient B đọc được yêu cầu của người khác.');
      return 'không thấy';
    });

    await check('lễ tân đọc được yêu cầu', async () => {
      const { data, error } = await session.reception.client
        .from('portal_requests')
        .select('id')
        .eq('id', requestId)
        .maybeSingle();
      if (error) throw new Error(error.message);
      if (!data) throw new Error('Lễ tân không thấy yêu cầu.');
      return 'thấy';
    });

    if (requestDoctor === doctorCatalogId) {
      await check('bác sĩ được phân công đọc được yêu cầu', async () => {
        const { data, error } = await session.doctor.client
          .from('portal_requests')
          .select('id')
          .eq('id', requestId)
          .maybeSingle();
        if (error) throw new Error(error.message);
        if (!data) throw new Error(`Bác sĩ ${doctorCatalogId} không thấy lịch được phân công.`);
        return 'thấy';
      });
    } else {
      record(
        'bác sĩ được phân công đọc được yêu cầu',
        true,
        `bỏ qua: yêu cầu thuộc ${requestDoctor}`,
      );
    }

    if (write) {
      await check('patient B không hủy được yêu cầu của patient A', async () => {
        const { error } = await session.patientB.client.rpc('portal_command', {
          command: {
            type: 'cancel',
            operationId: crypto.randomUUID(),
            id: requestId,
            revision: requestRevision,
            reason: 'Kiểm tra chặn hủy chéo tài khoản',
          },
        });
        if (!error) throw new Error('Patient B hủy được yêu cầu của patient A.');
        if (!permissionDenied(error)) throw error;
        return `bị chặn (${error.message})`;
      });
    }
  }

  await check('lễ tân không đọc được phiếu khám/kết quả', async () => {
    const { data, error } = await session.reception.client
      .from('portal_entries')
      .select('id,kind')
      .in('kind', ['record', 'lab'])
      .limit(5);
    if (error) throw new Error(error.message);
    if (data?.length) throw new Error(`Lễ tân thấy ${data.length} entry lâm sàng.`);
    return '0 dòng';
  });

  await check('patient B không đọc được tin nhắn của người khác', async () => {
    const { data, error } = await session.patientB.client
      .from('portal_entries')
      .select('id')
      .eq('kind', 'message')
      .eq('owner_id', session.patientA.id)
      .neq('peer_id', session.patientB.id)
      .limit(5);
    if (error) throw new Error(error.message);
    if (data?.length) throw new Error('Patient B thấy tin nhắn của patient A.');
    return '0 dòng';
  });

  if (write) {
    await check('patient không upload được tệp y tế', async () => {
      const path = `${session.patientA.id}/qa-${crypto.randomUUID()}.pdf`;
      const { error } = await session.patientA.client.storage
        .from('medical-documents')
        .upload(path, new Blob(['%PDF-1.4 QA'], { type: 'application/pdf' }), {
          contentType: 'application/pdf',
          upsert: false,
        });
      if (!error) {
        const cleanup = await session.patientA.client.storage
          .from('medical-documents')
          .remove([path]);
        throw new Error(
          'Unauthorized upload succeeded' +
            (cleanup.error ? '; cleanup failed: ' + cleanup.error.message : '; test file removed'),
        );
      }
      if (!permissionDenied(error)) throw error;
      if (/bucket not found/i.test(error.message))
        throw new Error('Bucket medical-documents chưa tồn tại: migration 004 chưa áp dụng.');
      return `bị chặn (${error.message})`;
    });

    await check('lễ tân không upload được tệp y tế', async () => {
      const path = `${session.reception.id}/qa-${crypto.randomUUID()}.pdf`;
      const { error } = await session.reception.client.storage
        .from('medical-documents')
        .upload(path, new Blob(['%PDF-1.4 QA'], { type: 'application/pdf' }), {
          contentType: 'application/pdf',
          upsert: false,
        });
      if (!error) {
        const cleanup = await session.reception.client.storage
          .from('medical-documents')
          .remove([path]);
        throw new Error(
          'Unauthorized upload succeeded' +
            (cleanup.error ? '; cleanup failed: ' + cleanup.error.message : '; test file removed'),
        );
      }
      if (!permissionDenied(error)) throw error;
      if (/bucket not found/i.test(error.message))
        throw new Error('Bucket medical-documents chưa tồn tại: migration 004 chưa áp dụng.');
      return `bị chặn (${error.message})`;
    });
  }

  if (write) {
    await check('doctor upload tệp y tế, tạo signed URL và dọn tệp', async () => {
      const path = `${session.doctor.id}/qa-${Date.now()}.pdf`;
      const bucket = session.doctor.client.storage.from('medical-documents');
      const { error: uploadError } = await bucket.upload(
        path,
        new Blob(['%PDF-1.4 QA'], { type: 'application/pdf' }),
        { contentType: 'application/pdf', upsert: false },
      );
      if (uploadError) throw new Error(`Doctor upload thất bại: ${uploadError.message}`);
      try {
        const { data: signed, error: signError } = await bucket.createSignedUrl(path, 60);
        if (signError || !signed?.signedUrl)
          throw new Error(`Không tạo được signed URL: ${signError?.message ?? 'rỗng'}`);
        const { data: leaked, error: deniedError } = await session.patientB.client.storage
          .from('medical-documents')
          .createSignedUrl(path, 60);
        const hiddenObject =
          deniedError &&
          /object not found/i.test(deniedError.message ?? '') &&
          ['400', '404'].includes(String(deniedError.statusCode ?? deniedError.status));
        if (deniedError && !permissionDenied(deniedError) && !hiddenObject) throw deniedError;
        if (!deniedError && !leaked?.signedUrl)
          throw new Error('No permission result from signed URL check');
        if (leaked?.signedUrl)
          throw new Error('Patient B tạo được signed URL cho tệp không được phân quyền.');
      } finally {
        const { error: cleanupError } = await bucket.remove([path]);
        if (cleanupError) throw new Error('QA file cleanup failed: ' + cleanupError.message);
      }
      return 'signed URL OK, patient B bị chặn, đã dọn tệp';
    });
  }
} catch (error) {
  record('luồng kiểm tra', false, error.message);
} finally {
  if (createdRequestId && session.patientA) {
    await check('cleanup QA appointment', async () => {
      const { data, error } = await session.patientA.client
        .from('portal_requests')
        .select('data')
        .eq('id', createdRequestId)
        .single();
      if (error) throw error;
      if (data.data.status !== 'cancelled') {
        const { error: cancelError } = await session.patientA.client.rpc('portal_command', {
          command: {
            type: 'cancel',
            id: createdRequestId,
            revision: data.data.revision,
            operationId: crypto.randomUUID(),
            reason: 'QA cleanup',
          },
        });
        if (cancelError) throw cancelError;
      }
      return createdRequestId + ' cancelled; retained in audit history';
    });
  }
  await Promise.all(
    Object.values(session).map(({ client }) =>
      client.auth.signOut({ scope: 'local' }).catch(() => undefined),
    ),
  );
}

const failed = results.filter((result) => !result.ok);
console.log(
  JSON.stringify(
    {
      project: url,
      mode: write ? 'write' : 'read-only',
      availability,
      checkedAt: new Date().toISOString(),
      passed: results.length - failed.length,
      failed: failed.length,
      results,
    },
    null,
    2,
  ),
);

process.exit(failed.length ? 1 : 0);
