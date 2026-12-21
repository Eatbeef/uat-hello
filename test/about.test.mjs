import { test } from 'node:test';
import assert from 'node:assert/strict';
import { aboutText } from '../about.mjs';

test('aboutText properties and output', async (t) => {
  await t.test('is a function with length 0', () => {
    assert.strictEqual(typeof aboutText, 'function');
    assert.strictEqual(aboutText.length, 0);
  });

  await t.test('returns a valid sentence string', () => {
    const result = aboutText();
    assert.strictEqual(typeof result, 'string');
    assert.ok(result.length > 0);
    assert.match(result, /^[A-Z][^\n\r]*\.$/);
    assert.ok(!result.includes('. '));
    assert.ok(result.includes('uat-hello'));
  });

  await t.test('returns identical strings on consecutive calls', () => {
    const call1 = aboutText();
    const call2 = aboutText();
    assert.strictEqual(call1, call2);
  });
});
