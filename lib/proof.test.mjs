import assert from "node:assert/strict";
import test from "node:test";
import { addWatch, proofOf } from "./proof.ts";

test("นับเวลาไม่เกินเวลาที่ผ่านไปจริง", () => {
  const t = 1_000_000;
  assert.deepEqual(addWatch(undefined, 20, t), { secs: 20, at: t });
  assert.equal(addWatch({ secs: 20, at: t }, 20, t + 20_000).secs, 40);
  assert.equal(addWatch({ secs: 20, at: t }, 100, t + 1_000).secs, 27); // ยิงรัว ๆ ได้แค่ 1 วิ x2 + 5
  assert.equal(addWatch({ secs: 20, at: t }, 99_999, t + 86_400_000).secs, 140); // ครั้งละไม่เกิน 120
  assert.equal(addWatch({ secs: 20, at: t }, -50, t + 20_000).secs, 20);
});

test("ตัดสินจากเวลาดูและลิงก์", () => {
  const x = { isClip: true, goal: 30, secs: 0, opened: 0, done: true, tracked: true };
  assert.equal(proofOf(x).tone, "warn");
  assert.equal(proofOf({ ...x, secs: 5 * 60 }).text, "กดจบ แต่ดูแค่ 5 จาก 30 นาที");
  assert.equal(proofOf({ ...x, secs: 21 * 60 }).tone, "ok");
  assert.equal(proofOf({ ...x, tracked: false }).tone, "none");
  assert.equal(proofOf({ ...x, done: false, secs: 5 * 60 }).tone, "none");
  assert.equal(proofOf({ ...x, goal: undefined, secs: 11 * 60 }).tone, "ok");
  assert.equal(proofOf({ ...x, isClip: false, opened: 1 }).tone, "ok");
  assert.equal(proofOf({ ...x, isClip: false }).tone, "warn");
});
