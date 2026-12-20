const calls = [];
const scenario = process.env.QA_TEST_SCENARIO || 'healthy';
const ids = {
  patientA: '11111111-1111-4111-8111-111111111111',
  patientB: '22222222-2222-4222-8222-222222222222',
  reception: '33333333-3333-4333-8333-333333333333',
  doctor: '44444444-4444-4444-8444-444444444444',
  admin: '55555555-5555-4555-8555-555555555555',
};
const account = (email) =>
  email.includes('patient.a')
    ? 'patientA'
    : email.includes('patient.b')
      ? 'patientB'
      : email.split('@')[0].split('.').at(-1);
const role = (k) => (k.startsWith('patient') ? 'patient' : k);
const jwt = (k) =>
  'eyJhbGciOiJIUzI1NiJ9.' +
  Buffer.from(
    JSON.stringify({
      sub: ids[k],
      role: 'authenticated',
      exp: Math.floor(Date.now() / 1000) + 3600,
    }),
  ).toString('base64url') +
  '.qa';
process.on('exit', () => console.log('QA_HTTP:' + JSON.stringify(calls)));
globalThis.fetch = async (input, init = {}) => {
  const url = new URL(typeof input === 'string' ? input : input.url);
  if (url.hostname !== 'qa.invalid') throw Error('Unexpected network target');
  const method = init.method || 'GET';
  const headers = new Headers(init.headers);
  let body = {};
  try {
    body = JSON.parse(init.body);
  } catch {}
  const auth = headers.get('authorization') || '';
  let actor = 'anon';
  try {
    const sub = JSON.parse(Buffer.from(auth.split('.')[1], 'base64url')).sub;
    actor = Object.keys(ids).find((k) => ids[k] === sub) || 'anon';
  } catch {}
  calls.push({
    path: url.pathname,
    method,
    actor,
    command: body.command?.type,
    scope: url.searchParams.get('scope'),
  });
  const send = (data, status = 200) =>
    new Response(status === 204 ? null : JSON.stringify(data), {
      status,
      headers: { 'content-type': 'application/json' },
    });
  const denied = () => send({ code: '42501', message: 'Permission denied' }, 403);
  if (scenario === 'gateway526')
    return new Response('<html>Invalid SSL certificate</html>', {
      status: 526,
      headers: { 'content-type': 'text/html' },
    });
  if (scenario === 'network-outage') throw new TypeError('fetch failed');
  if (scenario === 'catalog404' && url.pathname.endsWith('/portal_catalog'))
    return send({ code: 'PGRST205', message: 'Could not find the table in the schema cache' }, 404);
  if (url.pathname === '/auth/v1/settings') return send({});
  if (url.pathname === '/auth/v1/token') {
    const k = account(body.email);
    if (scenario === 'auth-fail' || (scenario === 'admin-missing' && k === 'admin'))
      return send({ message: 'Invalid login credentials' }, 400);
    return send({
      access_token: jwt(k),
      refresh_token: 'qa-refresh',
      token_type: 'bearer',
      expires_in: 3600,
      user: { id: ids[k], email: body.email, aud: 'authenticated', role: 'authenticated' },
    });
  }
  if (url.pathname === '/auth/v1/logout') return send(null, 204);
  if (url.pathname === '/auth/v1/admin/users')
    return send({ user: { id: ids[account(body.email)] } });
  if (url.pathname.startsWith('/storage/v1/bucket/'))
    return scenario === 'bucket500'
      ? send({ message: 'Storage server unavailable' }, 500)
      : scenario === 'bucket404'
        ? send({ message: 'Bucket not found' }, 404)
        : scenario === 'bucket403'
          ? denied()
          : send({ id: 'medical-documents' });
  if (url.pathname.startsWith('/storage/v1/object/sign/'))
    return actor === 'patientB'
      ? scenario === 'hidden-private-object'
        ? send({ statusCode: '404', message: 'Object not found', error: 'not_found' }, 400)
        : denied()
      : send({ signedURL: '/object/sign/qa' });
  if (url.pathname.startsWith('/storage/v1/object/')) {
    if (method === 'DELETE')
      return scenario === 'cleanup-fail' ? send({ message: 'Cleanup failed' }, 400) : send([]);
    if (actor !== 'doctor' && scenario !== 'leak-upload') return denied();
    return send({ Key: 'qa-file' });
  }
  if (url.pathname.endsWith('/rpc/portal_admin_users'))
    return scenario === 'rpc-server-error'
      ? send({ message: 'Database unavailable', code: 'XX000' }, 400)
      : denied();
  if (url.pathname.endsWith('/rpc/portal_command')) {
    if (actor === 'patientB') return denied();
    return send({
      id: 'YC-QA',
      doctorId: 'bs-lan',
      revision: 1,
      status: body.command.type === 'cancel' ? 'cancelled' : 'pending',
    });
  }
  if (url.pathname.endsWith('/portal_profiles')) {
    if (method !== 'GET') return send(null, 201);
    const data = { id: ids[actor], role: role(actor) };
    return send(headers.get('accept')?.includes('object') ? data : [data]);
  }
  if (url.pathname.endsWith('/portal_catalog')) {
    const data = {
      id: 'bs-lan',
      kind: 'doctor',
      revision: 1,
      data: { userId: scenario === 'cas-conflict' ? 'old-doctor' : ids.doctor },
    };
    if (method === 'PATCH')
      return send(scenario === 'cas-conflict' ? [] : [{ id: 'bs-lan', revision: 2 }]);
    return send(headers.get('accept')?.includes('object') ? data : [data]);
  }
  if (url.pathname.endsWith('/portal_requests')) {
    if (scenario === 'anon-server-error' && actor === 'anon')
      return send({ message: 'Server failure', code: 'XX000' }, 400);
    if (actor === 'anon' || actor === 'patientB') return send([]);
    const data =
      url.searchParams.get('select') === 'data'
        ? { data: { status: 'pending', revision: 1 } }
        : { id: 'YC-QA', doctor_id: 'bs-lan', revision: 1 };
    return send(headers.get('accept')?.includes('object') ? data : [data]);
  }
  if (url.pathname.endsWith('/portal_entries')) return send([]);
  throw Error('Unhandled mock route: ' + url.pathname);
};
