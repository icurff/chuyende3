import { execFileSync } from 'node:child_process';
import type { Plugin } from 'vite';

type GitState = { commit: string | null; dirty: boolean | null };
const validSha = (value: string | undefined | null) =>
  value && /^[a-f0-9]{40}$/i.test(value) ? value.toLowerCase() : null;

export function readGitState(cwd = process.cwd()): GitState {
  try {
    const commit = execFileSync('git', ['rev-parse', 'HEAD'], {
      encoding: 'utf8',
      cwd,
      stdio: ['ignore', 'pipe', 'pipe'],
    }).trim();
    const status = execFileSync('git', ['status', '--porcelain'], {
      encoding: 'utf8',
      cwd,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    return { commit: validSha(commit), dirty: status.trim().length > 0 };
  } catch {
    return { commit: null, dirty: null };
  }
}

export function createBuildInfo(
  env: Record<string, string | undefined>,
  git: GitState,
  builtAt = new Date().toISOString(),
) {
  const providerCommit = env.VERCEL === '1' ? validSha(env.VERCEL_GIT_COMMIT_SHA) : null;
  return {
    schemaVersion: 1,
    commit: providerCommit ?? validSha(git.commit),
    commitSource: providerCommit ? 'vercel' : validSha(git.commit) ? 'git' : 'unknown',
    workingTree: git.dirty === null ? 'unknown' : git.dirty ? 'dirty' : 'clean',
    builtAt,
  };
}

export function buildInfoPlugin(): Plugin {
  return {
    name: 'healthcare-build-info',
    apply: 'build',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'build-info.json',
        source: JSON.stringify(createBuildInfo(process.env, readGitState()), null, 2) + '\n',
      });
    },
  };
}
