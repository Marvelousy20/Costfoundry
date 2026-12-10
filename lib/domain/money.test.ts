import assert from "node:assert/strict";
import test from "node:test";
import { formatKobo, formatMillions, formatSignedMillions, nairaToKobo } from "./money.ts";

test("formats naira with the naira glyph and grouped digits", () => {
  assert.equal(formatKobo(nairaToKobo(38_600_000n)), "\u20A638,600,000");
  assert.equal(formatKobo(-nairaToKobo(1200n)), "\u2212\u20A61,200");
  assert.equal(formatKobo(150n), "\u20A61.50");
});

test("formats exact millions and refuses to round", () => {
  assert.equal(formatMillions(nairaToKobo(38_600_000n)), "\u20A638.6m");
  assert.equal(formatMillions(nairaToKobo(40_000_000n)), "\u20A640.0m");
  assert.equal(formatSignedMillions(nairaToKobo(1_200_000n)), "+\u20A61.2m");
  assert.throws(() => formatMillions(nairaToKobo(38_650_000n)));
});
