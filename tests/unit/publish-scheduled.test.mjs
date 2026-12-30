import assert from 'node:assert/strict';
import test from 'node:test';
import publishScheduled, { config } from '../../netlify/functions/publish-scheduled.mjs';

const hook = 'https://api.netlify.com/build_hooks/ejemplo-ficticio';

function simulateFunction(t, respond) {
  const original = process.env;
  t.after(() => { process.env = original; });
  process.env = {};
  return t.mock.method(globalThis, 'fetch', respond);
}

test('La función diaria omite el envío sin hook y rechaza destinos inválidos', async t => {
  const request = simulateFunction(t, async () => assert.fail('Solicitud inesperada'));
  assert.equal(config.schedule, '10 0 * * *');
  await publishScheduled();
  for (const value of ['invalido', 'https://otro.example/build_hooks/id',
    'https://api.netlify.com/otra-ruta', 'https://usuario@api.netlify.com/build_hooks/id']) {
    process.env.BLOG_DAILY_BUILD_HOOK = value;
    await assert.rejects(publishScheduled(), {
      message: 'BLOG_DAILY_BUILD_HOOK debe apuntar a un build hook de Netlify.',
    });
  }
  assert.equal(request.mock.callCount(), 0);
});

test('La reconstrucción hace un solo POST sin seguir redirecciones', async t => {
  const request = simulateFunction(t, async () => new Response(null, { status: 202 }));
  process.env.BLOG_DAILY_BUILD_HOOK = hook;
  await publishScheduled();
  assert.equal(request.mock.callCount(), 1);
  const [url, options] = request.mock.calls[0].arguments;
  assert.equal(url.href, hook);
  assert.deepEqual(options, { method: 'POST', redirect: 'error', body: '{}' });
});

test('Los fallos de red y HTTP no exponen el hook en el error', async t => {
  const request = simulateFunction(t, async () => { throw new Error(hook); });
  process.env.BLOG_DAILY_BUILD_HOOK = hook;
  await assert.rejects(publishScheduled(), { message: 'No se pudo contactar con el build hook de Netlify.' });
  request.mock.mockImplementation(async () => new Response(hook, { status: 503 }));
  await assert.rejects(publishScheduled(), { message: 'Netlify rechazó la reconstrucción (503).' });
});
