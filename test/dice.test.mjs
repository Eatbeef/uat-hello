// Run with: node --test test/dice.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import { rollDie } from "../dice.mjs";

test("rollDie returns integers from 1 to 6 and eventually all values", () => {
  const results = new Set();
  for (let i = 0; i < 6000; i++) {
    const die = rollDie();
    assert.ok(Number.isInteger(die), "Result must be an integer");
    assert.ok(die >= 1 && die <= 6, `Result ${die} out of range [1, 6]`);
    results.add(die);
  }
  assert.ok(results.has(1), "Missing 1");
  assert.ok(results.has(2), "Missing 2");
  assert.ok(results.has(3), "Missing 3");
  assert.ok(results.has(4), "Missing 4");
  assert.ok(results.has(5), "Missing 5");
  assert.ok(results.has(6), "Missing 6");
});
