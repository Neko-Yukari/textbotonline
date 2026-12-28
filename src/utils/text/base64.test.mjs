import assert from "node:assert/strict";
import test from "node:test";
import { decodeBase64, encodeBase64 } from "./base64.mjs";

for (const [name, text, encoded] of [
  ["Arabic", "سلام", "2LPZhNin2YU="],
  ["Chinese", "中文", "5Lit5paH"],
  ["emoji", "🌍", "8J+MjQ=="],
  ["English", "Hello", "SGVsbG8="],
  ["accented and multiline text", "café\n第二行", "Y2Fmw6kK56ys5LqM6KGM"],
  ["empty text", "", ""],
]) {
  test(`Base64 round trip for ${name}`, () => {
    assert.equal(encodeBase64(text), encoded);
    assert.equal(decodeBase64(encoded), text);
  });
}

test("preserves long mixed text and a leading byte order mark", () => {
  const text = "\uFEFF" + "你好 سلام 🌍".repeat(15000);
  assert.equal(decodeBase64(encodeBase64(text)), text);
});

test("accepts Base64 wrapped across lines", () => {
  assert.equal(decodeBase64("SGVs\nbG8="), "Hello");
});

test("rejects malformed Base64", () => {
  for (const input of ["%%%", "A", "SG=VsbG8", "SGVsbG8==="]) {
    assert.throws(() => decodeBase64(input), { name: "InvalidCharacterError" });
  }
});

test("rejects valid Base64 containing invalid UTF-8", () => {
  assert.throws(() => decodeBase64("/w=="), TypeError);
});
