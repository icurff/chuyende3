import { pathToFileURL } from 'node:url';

export async function checkBuildIdentity(origin, expectedSha, fetcher = fetch) {
  const target = new URL(origin);
  const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(target.hostname);
  if (
    !/^[a-f0-9]{40}$/i.test(expectedSha || '') ||
    !(['https:'].includes(target.protocol) || (target.protocol === 'http:' && loopback)) ||
    target.username ||
    target.password ||
    target.pathname !== '/' ||
    target.search ||
    target.hash
  )
    throw new Error(
      'Provide a public HTTPS origin (or loopback HTTP) and an exact 40-character Git SHA.',
    );
  const report = {
    origin: target.origin,
    expectedSha: expectedSha.toLowerCase(),
    checkedAt: new Date().toISOString(),
    status: 'BLOCKED',
  };
  const endpoint = new URL('/build-info.json', target);
  endpoint.searchParams.set('check', String(Date.now()));
  try {
    const response = await fetcher(endpoint, {
      cache: 'no-store',
      redirect: 'manual',
      signal: AbortSignal.timeout(15000),
    });
    report.httpStatus = response.status;
    if (
      !response.ok ||
      !(response.headers.get('content-type') || '').includes('application/json')
    ) {
      report.reason = 'Build metadata is unavailable, redirected, protected, or not JSON.';
      return report;
    }
    const data = await response.json();
    if (
      data?.schemaVersion !== 1 ||
      !/^[a-f0-9]{40}$/i.test(data?.commit || '') ||
      !['git', 'vercel'].includes(data?.commitSource) ||
      !['clean', 'dirty', 'unknown'].includes(data?.workingTree) ||
      typeof data?.builtAt !== 'string' ||
      !Number.isFinite(Date.parse(data.builtAt)) ||
      new Date(data.builtAt).toISOString() !== data.builtAt
    ) {
      report.reason = 'Build metadata is missing required identity fields.';
      return report;
    }
    report.observedSha = data.commit.toLowerCase();
    report.workingTree = data.workingTree;
    if (report.observedSha !== report.expectedSha) {
      report.status = 'FAIL';
      report.reason = 'The observed build commit differs from the selected commit.';
    } else if (data.workingTree !== 'clean') {
      report.reason = 'Working-tree provenance is dirty or unknown.';
    } else {
      report.status = 'PASS';
      report.reason =
        'Build metadata matches the selected commit; deployment source and release approval remain separate checks.';
    }
    return report;
  } catch {
    report.reason = 'The metadata request or JSON parsing did not complete.';
    return report;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const result = await checkBuildIdentity(process.argv[2], process.argv[3]);
    console.log(JSON.stringify(result, null, 2));
    if (result.status !== 'PASS') process.exitCode = 2;
  } catch (error) {
    console.error(error.message);
    process.exitCode = 2;
  }
}
