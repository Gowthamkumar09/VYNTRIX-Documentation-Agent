import test from 'node:test';
import assert from 'node:assert/strict';
import { scoreReadme } from '../src/agent.mjs';

test('scores README completeness accurately', () => {
  const low = scoreReadme('# Hi');
  assert.equal(low.score < 50, true);
  const full = scoreReadme('# App\n## Installation\nnpm i\n## Usage\nexample\n## Tests & License\nMIT\n' + 'x'.repeat(300));
  assert.equal(full.score, 100);
});