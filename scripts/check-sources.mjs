// Run the same data definitions as the offline page. This checks coverage,
// not the availability or the factual content of third-party reports.
import assert from 'node:assert/strict';
import { entries, sourceUrl, sourceRef, readingSources, additionalSources } from './timeline-data.mjs';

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
const threadLinks = new Set();
for (const entry of entries) {
  const { id, ref, stats } = entry;
  assert.ok(id && !points.has(id), 'Missing or duplicate ID ' + id);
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
console.log(`${outputRates} single-stream output rates. ${threadLinks.size} distinct GitHub issue, PR or comment links for benchmarks.`);
