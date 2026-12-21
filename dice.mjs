// dice.mjs: a simple dice rolling utility.
import { randomInt } from "node:crypto";

export function rollDie() {
  return randomInt(1, 7);
}
