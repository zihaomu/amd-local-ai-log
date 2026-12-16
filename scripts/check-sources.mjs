// Run the same data definitions as the offline page. This checks coverage,
// not the availability or the factual content of third-party reports.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const data = html.match(/<script id="timeline-data">([\s\S]*?)<\/script>/)?.[1];
assert.ok(data, 'Missing timeline data');
const { entries, sourceUrl, readingSources, additionalSources } = runInNewContext(
  data + '\n({ entries, sourceUrl, readingSources, additionalSources })',
  {},
  { timeout: 2000 },
);

function checkLink(id, href) {
  const url = new URL(href);
  assert.equal(url.protocol, 'https:', id);
  assert.ok(url.pathname !== '/', id + ' links to a home page');
  if (['github.com', 'codeberg.org'].includes(url.hostname)) {
    assert.ok(url.pathname.split('/').filter(Boolean).length > 2, id + ' needs a specific report or release');
  }
}

const points = new Map();
let readings = 0;
for (const entry of entries) {
  const { id, ref, stats } = entry;
  assert.ok(id && !points.has(id), 'Missing or duplicate ID ' + id);
  points.set(id, entry);
  assert.ok(ref?.trim(), id + ' has no attribution');
  checkLink(id, entry.url);
  for (const index of stats?.keys() ?? []) {
    checkLink(id + '[' + index + ']', sourceUrl(entry, index));
    readings++;
  }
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
console.log('Checked sources for ' + points.size + ' events and ' + readings + ' readings.');
