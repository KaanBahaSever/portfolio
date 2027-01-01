/**
 * The products that are live link their public sites (liveUrl in the project frontmatter), which
 * the project page, the project cards and the console all show. Karecik is closed-source (no
 * public repositoryUrl).
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const field = (id: string, key: string) => {
  const source = readFileSync(new URL(`../src/content/projects/${id}.md`, import.meta.url), 'utf8');
  return new RegExp(`^${key}:\\s*(\\S+)\\s*$`, 'm').exec(source)?.[1];
};

test('live products link their public sites', () => {
  assert.equal(field('karecik', 'liveUrl'), 'https://karecik.com');
  assert.equal(field('karecik', 'isOpenSource'), 'false');
  assert.equal(field('karecik', 'repositoryUrl'), undefined);
  assert.equal(field('novacast', 'liveUrl'), 'https://novacast.app');
  assert.equal(field('acik-matematik', 'liveUrl'), 'https://acik-matematik.com');
  assert.equal(field('asion', 'liveUrl'), 'https://asion.app');
  assert.equal(field('evre', 'liveUrl'), 'https://evre.chat');
  assert.equal(field('panda', 'liveUrl'), 'https://kaanbahasever.github.io/panda/');
  assert.equal(field('poppy', 'liveUrl'), 'https://kaanbahasever.github.io/Poppy/');
  assert.equal(field('pangolin', 'liveUrl'), 'https://kaanbahasever.github.io/pangolin/');
  assert.equal(field('bleen', 'liveUrl'), 'https://kaanbahasever.github.io/bleen/');
});
