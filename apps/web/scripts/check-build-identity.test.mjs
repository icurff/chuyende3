import { describe, expect, it } from 'vitest';
import { checkBuildIdentity } from './check-build-identity.mjs';

const sha = 'a'.repeat(40);
const metadata = { schemaVersion: 1, commit: sha, commitSource: 'vercel', workingTree: 'clean' };
const fetcher =
  (data = metadata) =>
  async () =>
    new Response(JSON.stringify(data), {
      headers: { 'content-type': 'application/json' },
    });
describe('deployed build identity checks', () => {
  it('accepts matching clean build metadata', async () => {
    expect((await checkBuildIdentity('https://example.invalid', sha, fetcher())).status).toBe(
      'PASS',
    );
  });
  it('fails a mismatched version', async () => {
    expect(
      (await checkBuildIdentity('https://example.invalid', 'b'.repeat(40), fetcher())).status,
    ).toBe('FAIL');
  });
  it('blocks dirty builds rather than reporting a matching SHA as sufficient', async () => {
    expect(
      (
        await checkBuildIdentity(
          'https://example.invalid',
          sha,
          fetcher({ ...metadata, workingTree: 'dirty' }),
        )
      ).status,
    ).toBe('BLOCKED');
  });
  it('does not mistake an HTTP 200 SPA fallback for metadata', async () => {
    const html = async () =>
      new Response('<html>app</html>', { headers: { 'content-type': 'text/html' } });
    expect((await checkBuildIdentity('https://example.invalid', sha, html)).status).toBe('BLOCKED');
  });
  it('rejects origins containing credentials or token query parameters before fetching', async () => {
    let called = false;
    const never = async () => {
      called = true;
      throw new Error('not expected');
    };
    await expect(
      checkBuildIdentity('https://example.invalid/?token=PRIVATE', sha, never),
    ).rejects.toThrow();
    await expect(
      checkBuildIdentity('https://name:secret@example.invalid', sha, never),
    ).rejects.toThrow();
    expect(called).toBe(false);
  });
  it('blocks incomplete and invalid metadata without manufacturing a version', async () => {
    expect((await checkBuildIdentity('https://example.invalid', sha, fetcher({}))).status).toBe(
      'BLOCKED',
    );
  });
});
