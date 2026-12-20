import { describe, expect, it } from 'vitest';
import { createBuildInfo, buildInfoPlugin } from './buildInfo.ts';

const sha = 'a'.repeat(40);
const other = 'b'.repeat(40);
const time = '2026-01-01T00:00:00.000Z';

describe('public build identity', () => {
  it('uses a valid Vercel commit only in the provider context', () => {
    expect(
      createBuildInfo(
        { VERCEL: '1', VERCEL_GIT_COMMIT_SHA: sha },
        { commit: other, dirty: false },
        time,
      ),
    ).toMatchObject({ commit: sha, commitSource: 'vercel', workingTree: 'clean' });
    expect(
      createBuildInfo({ VERCEL_GIT_COMMIT_SHA: sha }, { commit: other, dirty: false }, time).commit,
    ).toBe(other);
  });
  it('rejects malformed provider metadata and falls back to Git', () => {
    expect(
      createBuildInfo(
        { VERCEL: '1', VERCEL_GIT_COMMIT_SHA: 'secret-or-short' },
        { commit: other, dirty: true },
        time,
      ),
    ).toMatchObject({ commit: other, commitSource: 'git', workingTree: 'dirty' });
  });
  it('does not invent a version when provider and Git metadata are missing', () => {
    expect(createBuildInfo({}, { commit: null, dirty: null }, time)).toEqual({
      schemaVersion: 1,
      commit: null,
      commitSource: 'unknown',
      workingTree: 'unknown',
      builtAt: time,
    });
  });
  it('publishes an explicit whitelist and excludes credentials', () => {
    const result = JSON.stringify(
      createBuildInfo(
        { VERCEL: '1', VERCEL_GIT_COMMIT_SHA: sha, SERVICE_ROLE_KEY: 'NEVER-PUBLISH' },
        { commit: sha, dirty: false },
        time,
      ),
    );
    expect(result).not.toContain('NEVER-PUBLISH');
    expect(result).not.toContain('SERVICE_ROLE_KEY');
  });
  it('only emits the identity during production builds', () => {
    expect(buildInfoPlugin().apply).toBe('build');
  });
});
