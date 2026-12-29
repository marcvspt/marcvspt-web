import assert from 'node:assert/strict';
import test from 'node:test';
import { canPreview, selectPosts, statusAt } from '../../src/lib/blog/publication.ts';

const cutoff = Date.parse('2026-12-25T00:00:00Z');
const entry = (day, draft = false) => ({ data: { publishedAt: new Date(Date.UTC(2026, 11, day)), draft } });
const entries = [entry(24), entry(31), entry(25), entry(26, true), entry(28), entry(20, true)];

test('El día de publicación comienza a medianoche UTC', () => {
  const { data } = entry(25);
  assert.equal(statusAt(data, cutoff - 1), 'scheduled');
  assert.equal(statusAt(data, cutoff), 'published');
  assert.equal(statusAt(entry(26, true).data, cutoff), 'draft');
});

test('La vista editorial requiere desarrollo explícito y DEV_BLOG_PREVIEW activo', () => {
  for (const dev of [true, false]) {
    for (const mode of ['development', 'production', 'test']) {
      for (const env of ['', 'production', 'dev', 'development']) {
        for (const explicit of [false, true]) {
          assert.equal(canPreview(dev, mode, env, explicit, false), false);
          assert.equal(canPreview(dev, mode, env, explicit, true),
            dev && mode === 'development' && env === 'development' && explicit);
        }
      }
    }
  }
});

test('El sitio público y el RSS excluyen inéditos y respetan el orden y el recuento', () => {
  const original = [...entries];
  for (const [editorial, preview] of [[true, false], [false, true], [false, false]]) {
    assert.deepEqual(selectPosts(entries, cutoff, editorial, preview), {
      posts: [original[2], original[0]], scheduled: 2, drafts: 2, nextDate: '2026-12-28',
    });
  }
  assert.equal(selectPosts(entries, cutoff, true, true).posts.length, 6);
  assert.deepEqual(entries, original);
  assert.equal(selectPosts(entries, Date.UTC(2027, 0), false, false).nextDate, undefined);
});
