import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import test from 'node:test';

test('La precarga distingue NODE_ENV explícito del valor que Astro asigna después', () => {
  for (const value of [undefined, 'production', 'dev', 'development']) {
    const env = value === undefined ? {} : { NODE_ENV: value };
    const output = execFileSync(process.execPath, [
      '--env-file-if-exists=tests/fixtures/missing.env',
      '--import', './scripts/dev/astro-dev.mjs',
      '--eval', `
        process.env.NODE_ENV ??= "development";
        console.log(JSON.stringify([process.env.ASTRO_EXPLICIT_DEVELOPMENT, ...process.argv.slice(1)]));
      `,
      '--', '--port', '4322',
    ], { env, encoding: 'utf8', stdio: 'pipe' });
    assert.deepEqual(JSON.parse(output), [String(value === 'development'), '--port', '4322']);
  }
});
