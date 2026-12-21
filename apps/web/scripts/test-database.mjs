import { PGlite } from '@electric-sql/pglite';
import { readFile, readdir } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
const db = new PGlite();
let checks = 0;
const ok = (condition, label) => {
  assert.ok(condition, label);
  checks++;
  console.log('PASS ' + label);
};
// Deterministic clock only for this isolated PGlite harness, including SQL function bodies.
// Production migrations retain their real now() calls.
const testClock = (sql) => sql.replace(/\bnow\(\)/g, "('2026-12-04T02:00:00Z'::timestamptz)");
const query = (sql, params = []) => db.query(testClock(sql), params);
const fail = async (fn, label) => {
  await assert.rejects(fn);
  checks++;
  console.log('PASS ' + label);
};
const ids = {
  a: '10000000-0000-0000-0000-000000000001',
  b: '10000000-0000-0000-0000-000000000002',
  doctor: '10000000-0000-0000-0000-000000000003',
  otherDoctor: '10000000-0000-0000-0000-000000000004',
  admin: '10000000-0000-0000-0000-000000000005',
  staff: '10000000-0000-0000-0000-000000000006',
};
const as = async (id) => {
  await db.exec('reset role');
  await query("select set_config('request.jwt.claim.sub',$1,false)", [id]);
  await db.exec('set role authenticated');
};
const rpc = async (name, value) => {
  const r = await query('select public.' + name + '($1::jsonb) as result', [JSON.stringify(value)]);
  return r.rows[0].result;
};
const cmd = async (value) => rpc('portal_command', { operationId: randomUUID(), ...value });
const entity = async (kind, data, existing, peerId) =>
  rpc('portal_save_entry', {
    id: existing?.id ?? randomUUID(),
    kind,
    data,
    revision: existing?.revision ?? 0,
    peerId: peerId ?? null,
  });
try {
  await db.exec(
    "create role anon nologin;create role authenticated nologin;create schema auth;create table auth.users(id uuid primary key,raw_user_meta_data jsonb not null default '{}');create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;grant usage on schema auth,public to anon,authenticated;create schema storage;create table storage.buckets(id text primary key,name text,public boolean,file_size_limit bigint,allowed_mime_types text[]);create table storage.objects(id uuid default gen_random_uuid(),bucket_id text,name text);alter table storage.objects enable row level security;grant usage on schema storage to authenticated;grant select,insert,delete on storage.objects to authenticated;create function storage.foldername(name text) returns text[] language sql immutable as $$select string_to_array(regexp_replace(name,'/[^/]+$',''),'/')$$;",
  );
  const folder = new URL('../../../supabase/migrations/', import.meta.url);
  for (const name of (await readdir(folder)).filter((n) => n.endsWith('.sql')).sort()) {
    if (name.includes('0007_')) {
      await query(
        'insert into auth.users(id,raw_user_meta_data) values(\'10000000-0000-0000-0000-000000000008\',\'{"display_name":"QA duplicate favorite owner"}\')',
      );
      await query(
        'insert into public.portal_entries(kind,owner_id,data) values(\'preference\',\'10000000-0000-0000-0000-000000000008\',\'{"favoriteDoctorId":"bs-lan","saved":true}\'),(\'preference\',\'10000000-0000-0000-0000-000000000008\',\'{"favoriteDoctorId":"bs-lan","saved":false}\')',
      );
    }
    if (name.includes('0008_')) {
      const owner = '10000000-0000-0000-0000-000000000009';
      await query('insert into auth.users(id,raw_user_meta_data) values($1,$2::jsonb)', [
        owner,
        JSON.stringify({ display_name: 'QA legacy date preflight' }),
      ]);
      const legacyFamily = '90000000-0000-0000-0000-000000000011';
      await query(
        'insert into public.portal_entries(id,kind,owner_id,data) values($1,\'family\',$2,\'{"name":"QA missing legacy birthday"}\')',
        [legacyFamily, owner],
      );
      const migration = testClock(await readFile(new URL(name, folder), 'utf8'));
      await assert.rejects(() => db.exec(migration), /Existing family birth dates require review/);
      await db.exec('rollback');
      ok(
        (await query('select id from public.portal_entries where id=$1', [legacyFamily])).rows
          .length === 1,
        'date migration preflight preserves invalid legacy family for review',
      );
      ok(
        (await query("select to_regprocedure('public.portal_valid_patient_day(jsonb)') as fn"))
          .rows[0].fn === null,
        'failed date migration rolls back schema changes',
      );
      await query('delete from public.portal_entries where id=$1', [legacyFamily]);
      const legacyMedicine = '90000000-0000-0000-0000-000000000012',
        legacyDose = '90000000-0000-0000-0000-000000000013';
      await query(
        "insert into public.portal_entries(id,kind,owner_id,data) values($1,'medicine',$2,$3::jsonb)",
        [
          legacyMedicine,
          owner,
          JSON.stringify({
            name: 'QA preflight medicine',
            patientName: 'QA',
            quantity: 'Synthetic only',
            instruction: 'Synthetic only',
            time: '08:00',
            stock: 1,
          }),
        ],
      );
      for (const payload of [
        { medicineId: legacyMedicine, taken: true },
        { medicineId: legacyMedicine, date: '2026-12-4', taken: true },
      ]) {
        await query(
          "insert into public.portal_entries(id,kind,owner_id,data) values($1,'dose',$2,$3::jsonb)",
          [legacyDose, owner, JSON.stringify(payload)],
        );
        await assert.rejects(() => db.exec(migration), /Existing dose dates require review/);
        await db.exec('rollback');
        ok(
          (await query('select id from public.portal_entries where id=$1', [legacyDose])).rows
            .length === 1,
          'date preflight preserves invalid legacy dose for review',
        );
        await query('delete from public.portal_entries where id=$1', [legacyDose]);
      }
      await query('delete from public.portal_entries where id=$1', [legacyMedicine]);
    }
    await db.exec(testClock(await readFile(new URL(name, folder), 'utf8')));
    console.log('APPLIED ' + name);
  }
  await db.exec(await readFile(new URL('../../../supabase/seed.sql', import.meta.url), 'utf8'));
  for (const [name, id] of Object.entries(ids))
    await query('insert into auth.users(id,raw_user_meta_data) values($1,$2::jsonb)', [
      id,
      JSON.stringify({ display_name: 'QA ' + name, role: 'admin' }),
    ]);
  ok(
    (await query('select role from public.portal_profiles where id=$1', [ids.a])).rows[0].role ===
      'patient',
    'signup cannot self-assign admin',
  );
  await query(
    "update public.portal_profiles set role=case when id=$1 then 'doctor' when id=$2 then 'doctor' when id=$3 then 'admin' when id=$4 then 'reception' else role end",
    [ids.doctor, ids.otherDoctor, ids.admin, ids.staff],
  );
  await query(
    "update public.portal_catalog set data=data||jsonb_build_object('userId',$1::text,'workingDays','0,1,2,3,4,5,6') where id='bs-lan'",
    [ids.doctor],
  );
  const date = (await query("select timezone('Asia/Ho_Chi_Minh',now())::date::text as day")).rows[0]
    .day;
  ok(
    (
      await query(
        "select count(*)::int as n from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='public' and p.prosecdef and (has_function_privilege('anon',p.oid,'EXECUTE') or has_function_privilege('authenticated',p.oid,'EXECUTE'))",
      )
    ).rows[0].n === 0,
    'Data API exposes no callable SECURITY DEFINER implementation',
  );
  ok(
    !(
      await query(
        "select has_schema_privilege('authenticated','portal_private','CREATE') as allowed",
      )
    ).rows[0].allowed,
    'client role cannot create private implementations',
  );
  await db.exec('reset role');
  await query("select set_config('request.jwt.claim.sub','',false)");
  await db.exec('set role anon');
  ok(
    (await query('select public.portal_role() as role')).rows[0].role === 'guest',
    'anonymous public role lookup remains guest',
  );
  ok(
    (await query('select id from public.portal_catalog')).rows.length > 0,
    'anonymous public catalog still works through private policy dependency',
  );
  await fail(
    () => query("select public.portal_can_read_request('not-an-appointment')"),
    'anonymous callers cannot invoke request authorization helper',
  );
  await fail(
    () => query("select public.portal_command('{}'::jsonb)"),
    'anonymous callers cannot invoke command facade',
  );
  await as(ids.a);
  await fail(
    () => query('select id from public.portal_operations'),
    'audit rows remain unavailable to direct client SELECT',
  );
  await fail(
    () => query("select portal_private.portal_set_role($1,'admin','patient')", [ids.a]),
    'private implementation retains trusted role guard',
  );
  const profilePlan = await query('explain select id from public.portal_profiles');
  ok(
    profilePlan.rows.some((row) => String(row['QUERY PLAN']).includes('InitPlan')),
    'profile RLS evaluates caller identity through an initplan',
  );
  const input = {
    doctorId: 'bs-lan',
    date,
    requestedTime: '09:30',
    contactName: 'QA A',
    phone: 'QA-NOT-A-REAL-NUMBER',
    patientName: 'QA patient',
    note: '',
  };
  await as(ids.a);
  const createCommand = {
    type: 'create',
    operationId: randomUUID(),
    submissionId: randomUUID(),
    input,
  };
  const a = await rpc('portal_command', createCommand);
  ok(a.status === 'pending' && !a.confirmedTime, 'submission remains pending');
  const again = await rpc('portal_command', createCommand);
  ok(again.id === a.id && again.events.length === 1, 'operation retry is idempotent');
  const againSubmission = await cmd({ ...createCommand, operationId: randomUUID() });
  ok(againSubmission.id === a.id, 'submission retry returns same request');
  await fail(
    () => rpc('portal_command', { ...createCommand, input: { ...input, patientName: 'changed' } }),
    'conflicting idempotency content rejected',
  );
  await fail(
    () => cmd({ type: 'confirm', id: a.id, revision: 1 }),
    'patient cannot confirm own booking',
  );
  await fail(
    () => query("update public.portal_profiles set role='admin' where id=$1", [ids.a]),
    'direct role escalation denied',
  );
  await rpc('portal_update_profile', {
    displayName: 'QA A',
    phone: 'QA',
    metadata: { role: 'admin' },
    role: 'admin',
  });
  ok(
    (await query('select role from public.portal_profiles')).rows[0].role === 'patient',
    'profile RPC does not change trusted role',
  );
  await as(ids.b);
  const b = await cmd({
    type: 'create',
    submissionId: randomUUID(),
    input: { ...input, patientName: 'QA B' },
  });
  ok(
    (await query('select id from public.portal_requests')).rows.length === 1,
    'RLS hides another patient booking',
  );
  await fail(
    () => cmd({ type: 'respond', id: a.id, revision: 1, proposalId: 'wrong', accept: true }),
    'other patient cannot operate on booking',
  );
  await as(ids.staff);
  const confirmedA = await cmd({ type: 'confirm', id: a.id, revision: 1 });
  ok(
    confirmedA.status === 'confirmed' && confirmedA.confirmedTime === '09:30',
    'staff confirms correct original slot',
  );
  await fail(
    () => cmd({ type: 'confirm', id: b.id, revision: 1 }),
    'database prevents a second confirmation for same slot',
  );
  const proposedB = await cmd({
    type: 'propose',
    id: b.id,
    revision: 1,
    time: '10:00',
    reason: 'QA reschedule',
  });
  await fail(
    () =>
      cmd({
        type: 'propose',
        id: b.id,
        revision: proposedB.revision,
        time: '10:30',
        reason: 'overwrite',
      }),
    'waiting proposal cannot be overwritten',
  );
  await as(ids.b);
  const acceptedB = await cmd({
    type: 'respond',
    id: b.id,
    revision: proposedB.revision,
    proposalId: proposedB.proposal.id,
    accept: true,
  });
  ok(
    acceptedB.status === 'reschedule_accepted' && !acceptedB.confirmedTime,
    'acceptance does not auto-confirm',
  );
  await fail(
    () =>
      cmd({
        type: 'respond',
        id: b.id,
        revision: acceptedB.revision,
        proposalId: 'old',
        accept: false,
      }),
    'stale proposal response rejected',
  );
  await as(ids.staff);
  const finalB = await cmd({ type: 'confirm', id: b.id, revision: acceptedB.revision });
  ok(
    finalB.confirmedTime === '10:00' && finalB.requestedTime === '09:30',
    'proposal confirmation preserves original time',
  );
  await fail(() => cmd({ type: 'confirm', id: b.id, revision: 1 }), 'stale revision rejected');
  await as(ids.b);
  const cancelled = await cmd({
    type: 'cancel',
    id: b.id,
    revision: finalB.revision,
    reason: 'QA cancellation',
  });
  ok(
    cancelled.status === 'cancelled' && !cancelled.confirmedTime,
    'cancellation clears current reservation',
  );
  await as(ids.a);
  const c = await cmd({
    type: 'create',
    submissionId: randomUUID(),
    input: { ...input, requestedTime: '10:00' },
  });
  await as(ids.staff);
  const finalC = await cmd({ type: 'confirm', id: c.id, revision: c.revision });
  ok(finalC.status === 'confirmed', 'cancelled slot can be confirmed for another request');
  await as(ids.doctor);
  await fail(
    () =>
      entity('record', {
        requestId: a.id,
        title: 'QA',
        complaint: 'QA',
        assessment: 'QA',
        plan: 'QA',
      }),
    'record cannot be saved before check-in/examination',
  );
  await as(ids.staff);
  const checkin = await entity('checkin', {
    requestId: a.id,
    date,
    queueNumber: 999,
    status: 'completed',
  });
  ok(
    checkin.data.queueNumber === 1 && checkin.data.status === 'waiting',
    'queue number and state are generated by server',
  );
  await fail(() => entity('checkin', { requestId: a.id }), 'duplicate check-in rejected');
  const examining = await entity('checkin', { ...checkin.data, status: 'examining' }, checkin);
  ok(examining.data.status === 'examining', 'staff can call patient into examination');
  await as(ids.otherDoctor);
  ok(
    (await query('select id from public.portal_requests')).rows.length === 0,
    'unassigned doctor cannot read appointments',
  );
  await fail(
    () =>
      entity('record', {
        requestId: a.id,
        title: 'QA',
        complaint: 'QA',
        assessment: 'QA',
        plan: 'QA',
      }),
    'unassigned doctor cannot write clinical record',
  );
  await as(ids.doctor);
  await fail(
    () =>
      entity('record', {
        requestId: a.id,
        title: 'QA',
        complaint: 'QA',
        assessment: ' ',
        plan: 'QA',
      }),
    'clinical record rejects a blank mandatory assessment after examination starts',
  );
  const record = await entity('record', {
    requestId: a.id,
    title: 'QA record',
    complaint: 'QA fixture',
    assessment: 'QA fixture only',
    plan: 'QA plan',
    prescription: 'No real medication',
  });
  ok(record.ownerId === ids.a, 'server derives clinical record owner from appointment');
  await fail(
    () => entity('record', { ...record.data, requestId: c.id }, record),
    'existing clinical records cannot be reassigned',
  );
  ok(
    (await query("select data from public.portal_entries where kind='checkin'")).rows[0].data
      .status === 'completed',
    'record and queue complete in one transaction',
  );
  await as(ids.staff);
  ok(
    (await query("select id from public.portal_entries where kind='record'")).rows.length === 0,
    'reception cannot read clinical notes',
  );
  await as(ids.a);
  ok(
    (await query("select id from public.portal_entries where kind='record'")).rows.length === 1,
    'patient can read own clinical record',
  );
  await fail(
    () => entity('record', { ...record.data, assessment: 'patient overwrite' }, record),
    'patient cannot modify clinical record',
  );
  await fail(
    () => cmd({ type: 'cancel', id: a.id, revision: confirmedA.revision, reason: 'QA' }),
    'checked-in/completed appointment cannot be cancelled',
  );
  await as(ids.b);
  const family = await entity('family', { name: 'QA private family', birthDate: '2000-01-01' });
  await as(ids.a);
  ok(
    (await query('select id from public.portal_entries where id=$1', [family.id])).rows.length ===
      0,
    'family data hidden from other patient',
  );
  const sent = await entity('message', { body: 'QA private chat' }, undefined, ids.doctor);
  ok(sent.ownerId === ids.a && sent.peerId === ids.doctor, 'message ownership assigned by server');
  await as(ids.otherDoctor);
  ok(
    (await query("select id from public.portal_entries where kind='message'")).rows.length === 0,
    'private chat hidden from unrelated doctor',
  );
  await as(ids.doctor);
  ok(
    (await query("select id from public.portal_entries where kind='message'")).rows.length === 1,
    'recipient can read own conversation',
  );
  const file = ids.doctor + '/qa.pdf';
  await query("insert into storage.objects(bucket_id,name) values('medical-documents',$1)", [file]);
  await entity('lab', { requestId: a.id, title: 'QA lab', type: 'PDF', filePath: file });
  await as(ids.a);
  ok(
    (await query('select name from storage.objects where name=$1', [file])).rows.length === 1,
    'patient can read authorized result attachment',
  );
  await as(ids.staff);
  ok(
    (await query('select name from storage.objects where name=$1', [file])).rows.length === 0,
    'reception cannot read private clinical attachments',
  );
  await as(ids.b);
  ok(
    (await query('select name from storage.objects where name=$1', [file])).rows.length === 0,
    'result file hidden from unrelated patient',
  );
  await fail(
    () =>
      query("insert into storage.objects(bucket_id,name) values('medical-documents',$1)", [
        ids.b + '/bad.pdf',
      ]),
    'patient cannot upload clinician result files',
  );
  await as(ids.a);
  const review = await entity('review', {
    doctorId: 'bs-lan',
    body: 'QA review',
    rating: 5,
    approved: true,
  });
  ok(review.data.approved === false, 'patient cannot self-publish review');
  await as(ids.admin);
  const approved = await entity('review', { ...review.data, approved: true }, review);
  ok(approved.data.approved === true, 'admin can approve review');
  await as(ids.b);
  ok(
    (await query('select id from public.portal_entries where id=$1', [review.id])).rows.length ===
      1,
    'approved review visible without exposing medical data',
  );
  await as(ids.admin);
  const catalog = (await query("select * from public.portal_catalog where id='bs-lan'")).rows[0];
  await rpc('portal_save_catalog', {
    ...catalog,
    data: { ...catalog.data, blockedTimes: '16:00' },
  });
  await fail(
    () => rpc('portal_save_catalog', { ...catalog, data: { ...catalog.data, name: 'stale' } }),
    'stale catalog edit rejected',
  );
  await as(ids.a);
  await fail(
    () =>
      cmd({
        type: 'create',
        submissionId: randomUUID(),
        input: { ...input, requestedTime: '16:00' },
      }),
    'catalog blocked slot enforced by server',
  );
  await as(ids.a);
  await fail(
    () => query('select public.portal_admin_users()'),
    'patient cannot list administrative users',
  );
  await as(ids.admin);
  await fail(
    () => query('select public.portal_set_role($1,$2,$3)', [ids.admin, 'patient', 'admin']),
    'last administrator cannot be demoted',
  );
  await query('select public.portal_set_role($1,$2,$3)', [ids.b, 'reception', 'patient']);
  ok(
    (await query('select public.portal_admin_users() as list')).rows[0].list.some(
      (p) => p.id === ids.b && p.role === 'reception',
    ),
    'admin can grant role through trusted RPC',
  );
  await db.exec('reset role');
  const messenger = '10000000-0000-0000-0000-000000000007';
  await query('insert into auth.users(id,raw_user_meta_data) values($1,$2::jsonb)', [
    messenger,
    JSON.stringify({ display_name: 'QA initial chat' }),
  ]);
  await as(messenger);
  await entity('message', { body: 'QA first contact without booking' }, undefined, ids.doctor);
  await as(ids.doctor);
  ok(
    (await query('select public.portal_contacts() as list')).rows[0].list.some(
      (p) => p.id === messenger,
    ),
    'first-time sender appears in clinician contacts',
  );

  await as(ids.a);
  const self = await entity('family', {
    name: 'QA self',
    relation: 'Bản thân',
    birthDate: '2000-01-01',
  });
  ok(!!self.id, 'first self profile allowed');
  await fail(
    () => entity('family', { name: 'QA duplicate', relation: 'Bản thân', birthDate: '2000-01-01' }),
    'duplicate self denied',
  );
  const revisedSelf = await entity('family', { ...self.data, name: 'QA self edited' }, self);
  ok(revisedSelf.revision === 2, 'editing own self profile allowed');
  const relative = await entity('family', {
    name: 'QA relative',
    relation: 'Con',
    birthDate: '2010-01-01',
  });
  await fail(
    () => entity('family', { ...relative.data, relation: 'Bản thân' }, relative),
    'converting another family member to duplicate self denied',
  );
  await as(messenger);
  ok(
    !!(
      await entity('family', {
        name: 'QA independent self',
        relation: 'Bản thân',
        birthDate: '2000-01-01',
      })
    ).id,
    'different owner can have own self',
  );
  await as(ids.a);
  const medicine = await entity('medicine', {
    name: 'QA item',
    patientName: 'QA patient',
    quantity: 'Synthetic only',
    time: '08:00',
    instruction: 'QA only',
    stock: 1,
  });
  const dose = await entity('dose', { medicineId: medicine.id, date, taken: true });
  await fail(
    () => query('select public.portal_delete_entry($1,$2)', [medicine.id, medicine.revision]),
    'cannot delete medicine with dose history',
  );
  ok(
    (await query('select id from public.portal_entries where id=$1', [medicine.id])).rows.length ===
      1,
    'blocked deletion preserves medicine',
  );
  const secondMedicine = await entity('medicine', {
    name: 'QA item 2',
    patientName: 'QA patient',
    quantity: 'Synthetic only',
    time: '08:00',
    instruction: 'QA only',
    stock: 1,
  });
  await fail(
    () => entity('dose', { ...dose.data, medicineId: secondMedicine.id }, dose),
    'cannot reassign dose to another medicine',
  );
  await fail(
    () => entity('dose', { ...dose.data, date: '2026-12-03' }, dose),
    'cannot change dose history date',
  );
  await query('select public.portal_delete_entry($1,$2)', [
    secondMedicine.id,
    secondMedicine.revision,
  ]);
  ok(
    (await query('select id from public.portal_entries where id=$1', [secondMedicine.id])).rows
      .length === 0,
    'unused medicine can be deleted',
  );
  await fail(
    () =>
      cmd({
        type: 'create',
        submissionId: randomUUID(),
        input: { ...input, requestedTime: '08:00' },
      }),
    'past slot rejected at server',
  );
  await fail(
    () =>
      cmd({
        type: 'create',
        submissionId: randomUUID(),
        input: { ...input, requestedTime: '09:00' },
      }),
    'current slot rejected at server',
  );
  ok(
    !!(
      await cmd({
        type: 'create',
        submissionId: randomUUID(),
        input: { ...input, date: '2026-12-05', requestedTime: '08:00' },
      })
    ).id,
    'future-day slot allowed',
  );
  await db.exec('reset role');
  await query(
    "update public.portal_catalog set data=jsonb_set(data,'{active}','false') where id='an-tam-center'",
  );
  await as(ids.a);
  await fail(
    () =>
      cmd({
        type: 'create',
        submissionId: randomUUID(),
        input: { ...input, requestedTime: '14:00' },
      }),
    'inactive facility rejected at server',
  );
  await db.exec('reset role');
  await query(
    "update public.portal_catalog set data=jsonb_set(data,'{active}','true') where id='an-tam-center'",
  );

  await as(ids.a);
  const profileBefore = (await query('select * from public.portal_profiles where id=$1', [ids.a]))
    .rows[0];
  await rpc('portal_update_profile', {
    metadata: { notifications: false, address: 'QA preserved' },
  });
  const partial = (await query('select * from public.portal_profiles where id=$1', [ids.a]))
    .rows[0];
  ok(
    partial.display_name === profileBefore.display_name &&
      partial.phone === profileBefore.phone &&
      partial.metadata.notifications === false,
    'metadata-only profile update preserves name and phone',
  );
  await rpc('portal_update_profile', { metadata: { notifications: true } });
  ok(
    (await query('select metadata from public.portal_profiles where id=$1', [ids.a])).rows[0]
      .metadata.address === 'QA preserved',
    'partial metadata merge preserves other keys',
  );
  for (const birthDate of ['2030-01-01', '2026-02-30', 'not-a-date', null]) {
    await fail(
      () => rpc('portal_update_profile', { metadata: { birthDate } }),
      'invalid or future birth date rejected: ' + birthDate,
    );
  }
  for (const displayName of ['', '   ', null])
    await fail(
      () => rpc('portal_update_profile', { displayName }),
      'blank/null display name rejected',
    );
  await rpc('portal_update_profile', { metadata: { birthDate: '2000-02-29' } });
  ok(
    (await query('select metadata from public.portal_profiles where id=$1', [ids.a])).rows[0]
      .metadata.birthDate === '2000-02-29',
    'valid leap-day profile birthday accepted',
  );
  const validMedicine = {
    name: 'QA validation item',
    patientName: 'QA patient',
    quantity: 'Synthetic only',
    time: '08:00',
    instruction: 'QA software test',
    stock: 2,
    expiry: '2027-01-01',
  };
  for (const patch of [
    { patientName: '' },
    { quantity: ' ' },
    { time: '99:99' },
    { expiry: '2026-02-30' },
    { expiry: 'not-a-date' },
    { stock: 0.5 },
    { stock: -1 },
  ])
    await fail(
      () => entity('medicine', { ...validMedicine, ...patch }),
      'invalid medicine rejected: ' + JSON.stringify(patch),
    );
  const favorite = await entity('preference', { favoriteDoctorId: 'bs-lan', saved: true });
  await fail(
    () => entity('preference', { favoriteDoctorId: 'bs-lan', saved: true }),
    'duplicate favorite denied across different entity IDs',
  );
  const unstarred = await entity(
    'preference',
    { favoriteDoctorId: 'bs-lan', saved: false },
    favorite,
  );
  ok(unstarred.data.saved === false, 'existing favorite can be unsaved with revision');
  await fail(
    () => entity('preference', { favoriteDoctorId: 'missing-doctor', saved: true }),
    'favorite of unknown doctor rejected',
  );
  await db.exec('reset role');
  const archived = (
    await query(
      "select data from public.portal_entries where owner_id='10000000-0000-0000-0000-000000000008'",
    )
  ).rows;
  ok(
    archived.length === 2 &&
      archived.filter((e) => e.data.favoriteDoctorId).length === 1 &&
      archived.filter((e) => e.data.supersededFavorite?.originalData).length === 1,
    'migration preserves duplicate original payloads and retains one canonical favorite',
  );

  await as(ids.a);
  for (const invalid of [
    undefined,
    null,
    '',
    ' ',
    '2026-12-4',
    '2026-02-30',
    'not-a-date',
    '2030-01-01',
    42,
    [],
    {},
  ]) {
    const familyData = { name: 'QA rejected birthday', birthDate: invalid };
    const doseData = { medicineId: medicine.id, date: invalid, taken: true };
    await fail(
      () => entity('family', familyData),
      'family rejects absent/noncanonical/invalid date: ' + JSON.stringify(invalid),
    );
    await fail(
      () => entity('dose', doseData),
      'dose rejects absent/noncanonical/invalid date: ' + JSON.stringify(invalid),
    );
  }
  await fail(
    () => entity('family', { ...relative.data, birthDate: '' }, relative),
    'family update cannot remove required birthday',
  );
  const leap = await entity('family', { name: 'QA leap date', birthDate: '2000-02-29' });
  ok(leap.data.birthDate === '2000-02-29', 'canonical valid leap birthday accepted');
  const pastDose = await entity('dose', {
    medicineId: medicine.id,
    date: '2026-12-03',
    taken: false,
  });
  ok(pastDose.data.date === '2026-12-03', 'canonical past dose date accepted');
  await fail(
    () => entity('dose', { medicineId: medicine.id, date: '2026-12-03', taken: true }),
    'canonical daily dose remains unique',
  );
  await as(ids.b);
  await fail(
    () => entity('dose', { medicineId: medicine.id, date: '2026-12-03', taken: true }),
    'date validation does not bypass dose ownership',
  );

  // Remaining AC negative cases. Isolated PGlite fixtures only.
  await as(ids.admin);
  await fail(
    () => query('select public.portal_set_role($1,$2,$3)', [ids.b, 'doctor', 'patient']),
    'stale expected role is rejected without changing the current role',
  );
  ok(
    (await query('select public.portal_admin_users() as list')).rows[0].list.find(
      (p) => p.id === ids.b,
    ).role === 'reception',
    'stale role update preserves the current role',
  );
  await entity('review', { ...approved.data, approved: false }, approved);
  await as(messenger);
  ok(
    (await query('select id from public.portal_entries where id=$1', [review.id])).rows.length ===
      0,
    'unpublished review is hidden again from unrelated accounts',
  );
  await fail(
    () => entity('review', { doctorId: 'bs-lan', body: 'QA no consultation', rating: 4 }),
    'patient without a completed consultation cannot submit a review',
  );
  ok(
    (await query('select id from public.portal_entries where id=$1', [medicine.id])).rows.length ===
      0,
    'medicine is hidden from another owner',
  );
  await fail(
    () => entity('medicine', { ...medicine.data, name: 'QA cross-owner edit' }, medicine),
    'another owner cannot edit medicine',
  );
  await as(ids.a);
  const removable = await entity('family', {
    name: 'QA removable relative',
    birthDate: '2001-01-01',
  });
  await query('select public.portal_delete_entry($1,$2)', [removable.id, removable.revision]);
  ok(
    (await query('select id from public.portal_entries where id=$1', [removable.id])).rows
      .length === 0,
    'owner can delete an unlinked family member',
  );
  await db.exec('reset role');
  await query(
    "update public.portal_requests set data=jsonb_set(data,'{date}','\"2026-12-03\"') where id=$1",
    [c.id],
  );
  await as(ids.a);
  await fail(
    () => cmd({ type: 'cancel', id: c.id, revision: finalC.revision, reason: 'QA past date' }),
    'past-date confirmed appointment cannot be cancelled',
  );
  await as(ids.staff);
  await fail(
    () => entity('checkin', { requestId: c.id }),
    'confirmed appointment on another date cannot be checked in',
  );
  await db.exec('reset role');
  await query(
    "update public.portal_requests set data=jsonb_set(data,'{date}',to_jsonb($2::text)) where id=$1",
    [c.id, date],
  );

  console.log(
    JSON.stringify({
      passed: checks,
      failed: 0,
      engine: 'PGlite PostgreSQL',
      scope: 'SQL migrations and policies locally; not hosted Supabase Auth/Realtime',
    }),
  );
} catch (error) {
  console.error(
    JSON.stringify({
      message: error.message,
      code: error.code,
      position: error.position,
      where: error.where,
    }),
  );
  process.exitCode = 1;
} finally {
  await db.close();
}
