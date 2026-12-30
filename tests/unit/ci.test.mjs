import assert from 'node:assert/strict';
import test from 'node:test';
import { validate } from '../../scripts/ci/ci.mjs';
import { checkDocker, redact } from '../../scripts/ci/scanners.mjs';

test('CI conserva el orden y comprueba el mismo origen en build y sitio', () => {
  const steps = [];
  validate([], (args, env) => {
    steps.push(args.join(' '));
    assert.equal(env.SITE_URL, 'https://marcvspt.example/');
    if (steps.length > 2) assert.equal(env.NODE_ENV, 'production');
  });
  assert.deepEqual(steps, ['install --frozen-lockfile', 'run test', 'run build', 'run test:site']);
});

test('CI rechaza argumentos y no prueba un build anterior si falla la compilación', () => {
  assert.throws(() => validate(['extra'], assert.fail), /Uso/);
  const steps = [];
  assert.throws(() => validate([], args => {
    steps.push(args[1]);
    if (args[1] === 'build') throw new Error('fallo simulado');
  }), /fallo simulado/);
  assert.deepEqual(steps, ['--frozen-lockfile', 'test', 'build']);
});

test('Docker distingue instalación, servicio y tipo de contenedor', () => {
  assert.throws(() => checkDocker(() => {
    throw new Error('ausente', { cause: { code: 'ENOENT' } });
  }), /Instala Docker/);
  assert.throws(() => checkDocker(() => { throw new Error(); }), /Inicia Docker/);
  assert.throws(() => checkDocker(() => 'windows'), /Linux/);
  checkDocker(() => 'linux\n');
});

test('TruffleHog solo muestra metadatos y oculta respuestas inválidas', () => {
  const Git = { file: 'ejemplo.txt', commit: 'abc', author: 'omitido' };
  const line = JSON.stringify({ DetectorName: 'Ejemplo', Raw: 'omitido', SourceMetadata: { Data: { Git } } });
  assert.deepEqual(JSON.parse(redact(line)), { detector: 'Ejemplo', file: Git.file, commit: Git.commit });
  assert.throws(() => redact('omitido'), error => !error.message.includes('omitido'));
});
