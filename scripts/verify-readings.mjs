// Optional online check. A numeric match alone cannot verify units, hardware or the chosen column.
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { entries, sourceUrl } from './timeline-data.mjs';

const run = promisify(execFile);
const sources = new Map();
let checked = 0;
let skipped = 0;
let failed = 0;

function githubTarget(url) {
  if (url.hostname !== 'github.com') return;
  const [, owner, repo, kind, id, ...file] = url.pathname.split('/');
  const base = 'repos/' + owner + '/' + repo;
  const lines = url.hash.match(/^#L(\d+)(?:-L(\d+))?$/);
  if (kind === 'blob' && /^[a-f0-9]{40}$/.test(id) && lines) {
    const path = base + '/contents/' + file.join('/') + '?ref=' + id;
    return { path, start: +lines[1], end: +(lines[2] ?? lines[1]) };
  }
  if (!['pull', 'issues'].includes(kind) || !/^\d+$/.test(id)) return;
  const comment = url.hash.match(/^#issuecomment-(\d+)$/);
  if (url.hash && !comment) return;
  // GitHub exposes the PR description and conversation through the issues API.
  return { path: base + '/issues/' + (comment ? 'comments/' + comment[1] : id) };
}

for (const e of entries) {
  for (const [i, [, value]] of (e.stats ?? []).entries()) {
    const href = sourceUrl(e, i);
    const target = githubTarget(new URL(href));
    if (!target) {
      skipped++;
      continue;
    }
    if (!sources.has(target.path)) sources.set(target.path, []);
    sources.get(target.path).push({ ...target, href, value, key: e.id + '[' + i + ']' });
  }
}

async function verify(path, rows) {
  const file = Boolean(rows[0].start);
  const args = file ? ['-H', 'Accept: application/vnd.github.raw+json'] : ['--jq', '.body'];
  let body;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const { stdout } = await run('gh', ['api', path, ...args], { maxBuffer: 16 * 1024 * 1024, timeout: 30000 });
      body = stdout;
      break;
    } catch (error) {
      if (attempt === 1) {
        console.error('Could not read', path, error.message);
        failed += rows.length;
        return;
      }
    }
  }
  const lines = file ? body.split(/\r?\n/) : null;
  for (const { key, value, start, end, href } of rows) {
    const text = file ? lines.slice(start - 1, end).join('\n') : body;
    const numbers = text.match(/\d+(?:\.\d+)?/g) ?? [];
    if ((!file || (start >= 1 && end <= lines.length)) && numbers.some((n) => Number(n) === Number(value))) {
      checked++;
    } else {
      console.error('Review', key, value, href);
      failed++;
    }
  }
}

const queue = sources.entries();
async function worker() {
  for (const [path, rows] of queue) await verify(path, rows);
}
await Promise.all([worker(), worker(), worker()]);
console.log(checked + ' readings matched across ' + sources.size + ' GitHub files and posts. ' +
  failed + ' to review. ' + skipped + ' without supported line or post links need separate review.');
if (failed || !checked) process.exitCode = 1;
