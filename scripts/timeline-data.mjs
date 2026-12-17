// Evaluate only the same dataset the standalone HTML page uses.
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const data = html.match(/<script id="timeline-data">([\s\S]*?)<\/script>/)?.[1];
if (!data) throw new Error('Missing timeline data');

export const { entries, sourceUrl, sourceType, sourceRef, readingSources, additionalSources, dashboardProject } = runInNewContext(
  data + '\n({ entries, sourceUrl, sourceType, sourceRef, readingSources, additionalSources, dashboardProject })',
  {},
  { timeout: 2000 },
);
