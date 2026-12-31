import assert from 'node:assert/strict';
import test from 'node:test';
import { pageSignal } from '../../src/lib/ui/page-signal.ts';

test('El documento restaurado conserva sus eventos hasta el descarte definitivo', () => {
  const target = new EventTarget();
  const signal = pageSignal(target);
  let calls = 0;
  target.addEventListener('click', () => calls++, { signal });
  const hide = persisted => target.dispatchEvent(Object.assign(new Event('pagehide'), { persisted }));
  hide(true);
  assert.equal(signal.aborted, false);
  target.dispatchEvent(new Event('click'));
  assert.equal(calls, 1);
  hide(false);
  assert.equal(signal.aborted, true);
  target.dispatchEvent(new Event('click'));
  assert.equal(calls, 1);
});
