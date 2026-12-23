import assert from "node:assert/strict";
import test from "node:test";
import { formatMoney } from "../src/lib/format.ts";

test("balances keep their sign when spending takes them below zero", () => {
  assert.equal(formatMoney(1250 - 2000), "-$7.50");
  assert.equal(formatMoney(-1), "-$0.01");
  assert.equal(formatMoney(0), "$0.00");
  assert.equal(formatMoney(1250), "$12.50");
});

test("transaction amounts use the sign of the entry type", () => {
  assert.equal(formatMoney(2000, { signed: true, type: "spend" }), "-$20.00");
  assert.equal(formatMoney(1250, { signed: true, type: "save" }), "+$12.50");
  assert.equal(formatMoney(10, { signed: true, type: "interest" }), "+$0.10");
});
