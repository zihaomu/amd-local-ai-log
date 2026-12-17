// Read-only discovery. Print candidate links for human review, never import numbers.
// node scripts/find-reports.mjs YYYY-MM-DD [owner/repo ...]
import { execFileSync } from 'node:child_process';
import { entries, sourceUrl } from './timeline-data.mjs';

const [since, ...selected] = process.argv.slice(2);
if (!/^\d{4}-\d{2}-\d{2}$/.test(since) || !Number.isFinite(Date.parse(since))
    || new Date(since).toISOString().slice(0, 10) !== since) {
  throw new Error('Usage: node scripts/find-reports.mjs YYYY-MM-DD [owner/repo ...]');
}
const repos = selected.length ? selected : [
  'vllm-project/vllm', 'sgl-project/sglang', 'FlashML-org/FreeToken',
  'mw00/project-maya', 'vincalkr/Almond', 'ggml-org/llama.cpp',
];
if (!repos.every((r) => /^[\w.-]+\/[\w.-]+$/.test(r))) throw new Error('Expected owner/repo');
const scope = repos.map((repo) => 'repo:' + repo).join(' ');
const known = new Set(entries.flatMap((e) => e.stats?.map((_, i) => sourceUrl(e, i)) ?? []));
const hardware = ['gfx1151', '8060S', 'Strix Halo', 'Max+ 395', '7900 XTX', '7900XTX', '9070 XT', 'R9700', 'gfx1201', 'gfx1100'];
const speed = /(?:t|toks?|tokens?)\s*(?:\/|per\s+)\s*s(?:ec(?:ond)?s?)?\b|\b(?:tg\d+|tps|decode|output throughput)\b/i;
const measurement = /\d+\.\d+|\d+\s*(?:t(?:oks?|okens?)?\s*(?:\/|per\s+)\s*s|tps)\b/i;
const threads = new Map();
function get(endpoint, ...args) {
  const body = execFileSync('gh', ['api', endpoint, '-X', 'GET', '-F', 'per_page=100', ...args],
    { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
  return JSON.parse(body);
}
function report(post, thread) {
  if (post.updated_at.slice(0, 10) < since || post.user?.type === 'Bot') return;
  const text = post.body ?? '';
  if (!speed.test(text) || !measurement.test(text)) return;
  const fields = [post.updated_at.slice(0, 10), known.has(post.html_url) ? 'indexed' : 'check',
    post.html_url, post.user?.login, thread.title.replace(/\s+/g, ' ')];
  console.log(fields.join('\t'));
}

for (const term of hardware) {
  const query = `${scope} "${term}" in:title,body,comments updated:>=${since}`;
  for (let page = 1; ; page++) {
    const result = get('search/issues', '-f', 'q=' + query, '-f', 'sort=updated', '-F', 'page=' + page);
    if (result.incomplete_results || result.total_count > 1000) {
      console.error('Partial GitHub search for ' + term + '. Narrow the date or repository range.');
    }
    for (const item of result.items) threads.set(item.html_url, item);
    if (page >= 10 || page * 100 >= result.total_count || result.items.length < 100) break;
  }
}
console.error('Checking ' + threads.size + ' threads and their conversation comments.');
for (const thread of threads.values()) {
  report(thread, thread);
  if (!thread.comments) continue;
  const endpoint = thread.comments_url.replace('https://api.github.com/', '');
  for (let page = 1; ; page++) {
    const comments = get(endpoint, '-f', 'since=' + since + 'T00:00:00Z', '-F', 'page=' + page);
    for (const comment of comments) report(comment, thread);
    if (comments.length < 100) break;
  }
}
