import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import test from 'node:test';

test('La precarga distingue NODE_ENV explícito del valor que Astro asigna después', () => {
  for (const value of [undefined, 'production', 'development']) {
    const env = value === undefined ? {} : { NODE_ENV: value };
    const marker = execFileSync(process.execPath, [
      '--import', './scripts/dev/astro-dev.mjs',
      '--eval', 'process.env.NODE_ENV ??= "development"; console.log(process.env.ASTRO_EXPLICIT_DEVELOPMENT)',
    ], { env, encoding: 'utf8' });
    assert.equal(marker.trim(), String(value === 'development'));
  }
});
