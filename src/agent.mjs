import fs from 'node:fs';
import path from 'node:path';

export function scoreReadme(markdown) {
  let score = 0;
  const missing = [];
  if (markdown.length >= 300) score += 25; else missing.push('Expand README content (>=300 chars)');
  if (/^#\s+/m.test(markdown)) score += 20; else missing.push('Add H1 heading');
  if (/install|setup/i.test(markdown)) score += 20; else missing.push('Add Installation section');
  if (/usage|example|api/i.test(markdown)) score += 20; else missing.push('Add Usage / API examples');
  if (/test|license/i.test(markdown)) score += 15; else missing.push('Document Tests & License');
  return { score, missing };
}

export async function runAgent(input = {}) {
  const readmePath = path.resolve(input.readmePath || 'README.md');
  if (!fs.existsSync(readmePath)) return { status: 'failed', error: 'README.md not found' };
  const md = fs.readFileSync(readmePath, 'utf8');
  return { status: 'completed', ...scoreReadme(md) };
}