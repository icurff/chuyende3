import { describe, expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createBuildInfo, buildInfoPlugin, readGitState } from './buildInfo.ts';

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

describe('Git provenance with deployment output', () => {
  function fixture(run: (root: string, app: string) => void) {
    const prefix = join(tmpdir(), 'healthcare-build-info-');
    const root = mkdtempSync(prefix);
    const app = join(root, 'apps/web');
    const git = (...args: string[]) =>
      execFileSync('git', args, { cwd: root, stdio: ['ignore', 'pipe', 'pipe'] });
    try {
      mkdirSync(app, { recursive: true });
      writeFileSync(
        join(root, '.gitignore'),
        readFileSync(new URL('../../.gitignore', import.meta.url)),
      );
      writeFileSync(join(app, 'source.txt'), 'committed source\n');
      git('init');
      git('add', '.');
      git(
        '-c',
        'user.name=QA fixture',
        '-c',
        'user.email=fixture@example.invalid',
        '-c',
        'commit.gpgsign=false',
        'commit',
        '-m',
        'fixture',
      );
      run(root, app);
    } finally {
      if (!root.startsWith(prefix)) throw new Error('Unexpected fixture cleanup path');
      rmSync(root, { recursive: true, force: true });
    }
  }

  it('keeps root and nested Vercel generated output out of source dirtiness', () => {
    fixture((root, app) => {
      expect(readGitState(app).dirty).toBe(false);
      for (const parent of [root, app]) {
        const output = join(parent, '.vercel/output');
        mkdirSync(output, { recursive: true });
        writeFileSync(join(output, 'config.json'), '{}');
      }
      expect(readGitState(app).dirty).toBe(false);
    });
  });

  it('still detects modified and untracked application source', () => {
    fixture((_root, app) => {
      writeFileSync(join(app, 'source.txt'), 'changed source\n');
      expect(readGitState(app).dirty).toBe(true);
      writeFileSync(join(app, 'source.txt'), 'committed source\n');
      expect(readGitState(app).dirty).toBe(false);
      writeFileSync(join(app, 'new-source.ts'), 'export const uncommitted = true;');
      expect(readGitState(app).dirty).toBe(true);
    });
  });

  it('keeps missing Git provenance unknown', () => {
    const prefix = join(tmpdir(), 'healthcare-build-info-');
    const root = mkdtempSync(prefix);
    try {
      expect(readGitState(root)).toEqual({ commit: null, dirty: null });
    } finally {
      if (!root.startsWith(prefix)) throw new Error('Unexpected fixture cleanup path');
      rmSync(root, { recursive: true, force: true });
    }
  });
});
