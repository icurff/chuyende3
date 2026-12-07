#!/usr/bin/env node
/**
 * Tạo tài khoản QA và liên kết bác sĩ trên Supabase hosted.
 *
 * Không chạy script này trước khi đã áp dụng migration 001–005 và seed.sql.
 * Script chỉ dùng service_role/secret key từ biến môi trường; không ghi khóa
 * hoặc mật khẩu xuống repo, log hay file kết quả.
 *
 * Cách dùng (PowerShell):
 *   $env:SUPABASE_SERVICE_ROLE_KEY = '<secret key>'
 *   $env:QA_SEED_PASSWORD = '<mật khẩu tối thiểu 12 ký tự>'
 *   npm run seed:cloud
 *
 * Có thể đặt hai biến trên trong apps/web/.env.cloud.local (đã bị Git bỏ qua)
 * thay vì nhập trực tiếp vào shell.
 */
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createClient } from '@supabase/supabase-js';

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

const url = (process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '').trim();
const serviceKey = (
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.SUPABASE_SECRET_KEY ||
  ''
).trim();
const password = (process.env.QA_SEED_PASSWORD || '').trim();
const emailDomain = (process.env.QA_EMAIL_DOMAIN || 'example.com').replace(/^@/, '').trim();
const doctorCatalogId = (process.env.QA_DOCTOR_CATALOG_ID || 'bs-lan').trim();

function fail(message) {
  console.error(`\nLỖI: ${message}\n`);
  process.exit(1);
}

if (!url) fail('Thiếu SUPABASE_URL hoặc VITE_SUPABASE_URL.');
try {
  if (!['https:', 'http:'].includes(new URL(url).protocol)) throw Error();
} catch {
  fail('SUPABASE_URL không hợp lệ.');
}
if (!serviceKey)
  fail(
    'Thiếu SUPABASE_SERVICE_ROLE_KEY. Khóa này chỉ dùng ở máy quản trị, không đưa vào .env.local của frontend.',
  );
if (serviceKey.startsWith('sb_publishable_'))
  fail('Đang dùng publishable key; script cần secret/service_role key để tạo Auth user.');
if (password.length < 12)
  fail('QA_SEED_PASSWORD phải có ít nhất 12 ký tự. Không dùng mật khẩu thật của bạn.');
if (!process.argv.includes('--yes'))
  fail(
    'Script tạo tài khoản admin QA trên project đang trỏ tới. Thêm --yes để xác nhận: npm run seed:cloud -- --yes',
  );

const accounts = [
  {
    key: 'patientA',
    email: `qa.patient.a@${emailDomain}`,
    displayName: 'QA Bệnh nhân A',
    role: 'patient',
  },
  {
    key: 'patientB',
    email: `qa.patient.b@${emailDomain}`,
    displayName: 'QA Bệnh nhân B',
    role: 'patient',
  },
  {
    key: 'reception',
    email: `qa.reception@${emailDomain}`,
    displayName: 'QA Lễ tân',
    role: 'reception',
  },
  {
    key: 'doctor',
    email: `qa.doctor@${emailDomain}`,
    displayName: 'QA Bác sĩ Lan',
    role: 'doctor',
  },
  {
    key: 'admin',
    email: `qa.admin@${emailDomain}`,
    displayName: 'QA Quản trị',
    role: 'admin',
  },
];

const admin = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

async function findUserByEmail(email) {
  for (let page = 1; page <= 20; page += 1) {
    const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 200 });
    if (error) throw error;
    const found = data.users.find((user) => user.email?.toLowerCase() === email.toLowerCase());
    if (found) return found;
    if (data.users.length < 200) return null;
  }
  return null;
}

async function upsertAccount(account) {
  const { data, error } = await admin.auth.admin.createUser({
    email: account.email,
    password,
    email_confirm: true,
    user_metadata: { display_name: account.displayName },
  });

  let user = data?.user;
  if (error) {
    if (!/already|registered|exists/i.test(error.message)) throw error;
    user = await findUserByEmail(account.email);
    if (!user)
      throw new Error(
        `Không tìm thấy user ${account.email} dù Auth báo đã tồn tại. Kiểm tra dashboard.`,
      );
    const { data: updated, error: updateError } = await admin.auth.admin.updateUserById(user.id, {
      password,
      email_confirm: true,
      user_metadata: { display_name: account.displayName },
    });
    if (updateError || !updated)
      throw new Error(
        `Không cập nhật được mật khẩu QA cho ${account.email}: ${updateError?.message ?? 'Catalog revision conflict'}`,
      );
  }

  const { error: profileError } = await admin.from('portal_profiles').upsert(
    {
      id: user.id,
      display_name: account.displayName,
      phone: '',
      role: account.role,
      metadata: {},
    },
    { onConflict: 'id' },
  );
  if (profileError)
    throw new Error(
      `Không ghi được portal_profiles cho ${account.email}: ${profileError.message}. ` +
        'Đã áp dụng migration 001–005 chưa?',
    );

  return { ...account, id: user.id };
}

async function linkDoctor(doctorId) {
  const { data: catalog, error } = await admin
    .from('portal_catalog')
    .select('id,revision,data')
    .eq('id', doctorCatalogId)
    .maybeSingle();
  if (error)
    throw new Error(`Không đọc được portal_catalog: ${error.message}. Đã chạy seed.sql chưa?`);
  if (!catalog)
    throw new Error(
      `Chưa có hồ sơ ${doctorCatalogId} trong portal_catalog. Hãy chạy supabase/seed.sql.`,
    );

  const currentUserId = catalog.data?.userId ?? '';
  if (currentUserId === doctorId)
    return {
      doctorId,
      catalogId: doctorCatalogId,
      revision: catalog.revision,
      changed: false,
    };

  const { data: updated, error: updateError } = await admin
    .from('portal_catalog')
    .update({
      revision: catalog.revision + 1,
      data: { ...catalog.data, userId: doctorId, active: true },
    })
    .eq('id', doctorCatalogId)
    .eq('revision', catalog.revision)
    .select('id,revision')
    .maybeSingle();

  if (updateError || !updated)
    throw new Error(
      `Không liên kết được ${doctorCatalogId}: ${updateError?.message ?? 'Catalog revision conflict'}. ` +
        'Có thể revision vừa đổi; chạy lại script.',
    );

  return {
    doctorId,
    catalogId: doctorCatalogId,
    revision: catalog.revision + 1,
    changed: true,
  };
}

try {
  const results = [];
  for (const account of accounts) results.push(await upsertAccount(account));

  const doctor = results.find((account) => account.key === 'doctor');
  const doctorLink = await linkDoctor(doctor.id);

  console.log(
    JSON.stringify(
      {
        ok: true,
        project: url,
        accounts: results.map(({ key, email, role, id }) => ({ key, email, role, id })),
        doctorLink,
        password: 'KHÔNG in ra; dùng đúng QA_SEED_PASSWORD đã đặt.',
        next: 'Chạy npm run verify:cloud, sau đó đăng nhập UI bằng các tài khoản trên.',
      },
      null,
      2,
    ),
  );
} catch (error) {
  console.error(`\nLỖI: ${error.message}\n`);
  process.exit(1);
}
