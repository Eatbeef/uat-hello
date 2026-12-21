import { test } from 'node:test';
import assert from 'node:assert';
import { formatPerthDate, formatUptime } from '../src/format.js';

test('formatPerthDate', async (t) => {
  await t.test('formats 2026-12-20T17:30:00Z as Monday 21 December 2026', () => {
    const date = new Date('2026-12-20T17:30:00Z');
    assert.strictEqual(formatPerthDate(date), 'Monday 21 December 2026');
  });

  await t.test('handles boundary transitions (2026-12-21T15:59:00Z and 2026-12-21T16:00:00Z)', () => {
    const date1 = new Date('2026-12-21T15:59:00Z');
    const date2 = new Date('2026-12-21T16:00:00Z');
    assert.strictEqual(formatPerthDate(date1), 'Monday 21 December 2026');
    assert.strictEqual(formatPerthDate(date2), 'Tuesday 22 December 2026');
  });
});

test('formatUptime', async (t) => {
  await t.test('formats 59 seconds as 0 days, 0 hours, 0 minutes', () => {
    assert.strictEqual(formatUptime(59), '0 days, 0 hours, 0 minutes');
  });

  await t.test('formats 274320 seconds as 3 days, 4 hours, 12 minutes', () => {
    assert.strictEqual(formatUptime(274320), '3 days, 4 hours, 12 minutes');
  });

  await t.test('formats 90061 seconds as 1 day, 1 hour, 1 minute', () => {
    assert.strictEqual(formatUptime(90061), '1 day, 1 hour, 1 minute');
  });

  await t.test('returns null for invalid inputs (-1, NaN, Infinity, undefined)', () => {
    assert.strictEqual(formatUptime(-1), null);
    assert.strictEqual(formatUptime(NaN), null);
    assert.strictEqual(formatUptime(Infinity), null);
    assert.strictEqual(formatUptime(undefined), null);
  });
});
