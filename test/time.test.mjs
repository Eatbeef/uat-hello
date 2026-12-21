import { test } from 'node:test';
import assert from 'node:assert/strict';
import { timeText } from '../time.mjs';

test('timeText functionality', async (t) => {
  await t.test('is a function', () => {
    assert.strictEqual(typeof timeText, 'function');
  });

  await t.test('returns correct ISO string for specific UTC date', () => {
    const date = new Date('2024-03-05T06:07:08.009Z');
    assert.strictEqual(timeText(date), '2024-03-05T06:07:08.009Z');
  });

  await t.test('handles offset dates by converting to UTC', () => {
    const date = new Date('2024-03-05T14:07:08+08:00');
    assert.strictEqual(timeText(date), '2024-03-05T06:07:08.000Z');
  });

  await t.test('output matches required regex', () => {
    const r = timeText(new Date());
    assert.match(r, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/);
  });

  await t.test('handles no argument correctly with timestamp bounds', () => {
    const before = Date.now();
    const r = timeText();
    const after = Date.now();
    const parsed = Date.parse(r);
    
    assert.ok(parsed >= before && parsed <= after, `Expected ${parsed} to be between ${before} and ${after}`);
    assert.match(r, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/);
  });

  await t.test('throws RangeError for invalid date', () => {
    assert.throws(() => timeText(new Date('invalid')), RangeError);
  });
});
