// Run the same data definitions as the offline page. This checks coverage,
// not the availability or the factual content of third-party reports.
import assert from 'node:assert/strict';
import { entries, sourceUrl, sourceType, sourceRef, readingSources, additionalSources, dashboardProject } from './timeline-data.mjs';

function checkLink(id, href) {
  const url = new URL(href);
  assert.equal(url.protocol, 'https:', id);
  if (url.hostname === 'github.com' && /\.md$/i.test(url.pathname) && /^#L\d/.test(url.hash)) {
    assert.equal(url.searchParams.get('plain'), '1', id + ' needs source view for Markdown line anchors');
  }
  assert.ok(url.pathname !== '/', id + ' links to a home page');
  if (['github.com', 'codeberg.org'].includes(url.hostname)) {
    assert.ok(url.pathname.split('/').filter(Boolean).length > 2, id + ' needs a specific report or release');
  }
}

const points = new Map();
let readings = 0;
let runs = 0;
let outputRates = 0;
let withRepo = 0;
const repositories = new Set();
const threadLinks = new Set();
const coverage = new Map();
for (const entry of entries) {
  const { id, ref, stats } = entry;
  assert.ok(id && !points.has(id), 'Missing or duplicate ID ' + id);
  assert.equal(new Date(entry.date).toISOString().slice(0, 10), entry.date, id + ' invalid date');
  points.set(id, entry);
  assert.ok(ref?.trim(), id + ' has no attribution');
  checkLink(id, entry.url);
  if (entry.group === 'run') {
    assert.ok(stats?.length && stats[entry.featured]?.[1] === entry.label, id + ' needs a representative reading');
    assert.equal(entry.row === 'm', Boolean(entry.rig), id + ' has inconsistent device grouping');
    assert.equal(entry.config.split('\n').length, 2, id + ' needs setup and conditions');
    if (entry.outputRate) outputRates += stats.length;
    runs++;
  }
  for (const index of stats?.keys() ?? []) {
    const link = sourceUrl(entry, index);
    const key = id + '[' + index + ']';
    checkLink(key, link);
    const project = dashboardProject(entry, index);
    if (project.href) {
      assert.ok(project.name.trim(), key + ' has an unnamed project');
      assert.match(project.href, /^https:\/\/(?:github\.com|codeberg\.org|huggingface\.co)\/[\w.-]+\/[\w.-]+$/, key + ' needs a repository root');
      repositories.add(project.href);
      withRepo++;
    }
    const url = new URL(link);
    const kind = sourceType(url);
    if (kind === 'x') assert.match(url.pathname, /^\/\w+\/status\/\d+$/, key);
    if (kind === 'reddit') assert.match(url.pathname, /^\/r\/[^/]+\/comments\/\w+\//, key);
    if (url.hostname === 'qiita.com') assert.match(url.pathname, /^\/[^/]+\/items\/[a-f0-9]{20}$/, key);
    if (kind === 'huggingface') {
      assert.match(url.pathname, /\/blob\/[a-f0-9]{40}\//, key);
      assert.match(url.hash, /^#L\d+(-L\d+)?$/, key);
    }
    if (!coverage.has(kind)) coverage.set(kind, { count: 0, urls: new Set() });
    const group = coverage.get(kind);
    group.count++;
    group.urls.add(link);
    const [label, value] = stats[index];
    assert.ok(label && Number.isFinite(+value) && +value > 0, key + ' invalid reading');
    const thread = link.match(/github\.com\/[^/]+\/[^/]+\/(?:pull|issues)\/(\d+)/);
    if (thread) {
      threadLinks.add(link);
      const number = sourceRef(entry, index).match(/#(\d+)$/);
      if (number) assert.equal(number[1], thread[1], key + ' incorrect issue or PR number');
    }
    if (entry.category === '原帖评论') assert.match(link, /#issuecomment-\d+$/, key);
    readings++;
  }
}
// Cross-engine reports, baseline rows and third-party tests need their own project mapping.
for (const [id, index, href] of [
  ['six', 0, 'https://github.com/Eliovp-BV/paiton-vllm-plugin'],
  ['six', 4, 'https://codeberg.org/StillDeadcode/radiance'],
  ['whirlHs0', 0, 'https://github.com/tsaipifong/whirl-llm'],
  ['whirlHs3', 0, 'https://github.com/ggml-org/llama.cpp'],
  ['fwGufo', 0, 'https://github.com/gufo-org/gufo'],
  ['fwGufo', 6, 'https://github.com/ggml-org/llama.cpp'],
  ['libServe63', 0, 'https://github.com/asf0/libstrix'],
  ['xBoxGlm', 0, ''],
]) {
  assert.equal(dashboardProject(points.get(id), index).href, href, id + '[' + index + '] incorrect project');
}
for (const { id, related } of entries) {
  for (const other of related) assert.ok(points.has(other), id + ' points to missing event ' + other);
}
for (const [id, links] of Object.entries(readingSources)) {
  assert.equal(links.length, points.get(id)?.stats?.length, id + ' has mismatched row links');
  for (const url of links) checkLink(id, url);
}
for (const [id, links] of Object.entries(additionalSources)) {
  assert.ok(points.has(id), id + ' is missing');
  for (const [label, url] of links) {
    assert.ok(label.trim(), id + ' has an unlabeled source');
    checkLink(id, url);
  }
}
assert.ok(points.size && readings, 'Empty dataset');
console.log(`Checked ${points.size} events, ${runs} benchmark groups and ${readings} readings.`);
console.log(`Dashboard: ${withRepo} readings with links to ${repositories.size} repositories, ${readings - withRepo} without repositories.`);
console.log(`${outputRates} single-stream output rates. ${threadLinks.size} distinct GitHub issue, PR or comment links for benchmarks.`);
for (const [kind, group] of [...coverage].sort(([a], [b]) => a.localeCompare(b))) {
  console.log(kind, group.count, 'readings,', group.urls.size, 'distinct links');
}
