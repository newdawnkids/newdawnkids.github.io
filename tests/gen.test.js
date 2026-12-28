import test from "node:test";
import assert from "node:assert/strict";
import { makeSheet, MAX, COUNT } from "../site/gen.js";

test("every answer is correct and in range", () => {
  for (const grade of Object.keys(MAX))
    for (const op of ["add", "sub"])
      for (const layout of Object.keys(COUNT))
        for (let i = 0; i < 200; i++) {
          const qs = makeSheet({ grade, op, layout });
          assert.equal(qs.length, COUNT[layout]);
          for (const { text, answer } of qs) {
            const [a, , b] = text.split(" ");
            assert.equal(answer, op === "add" ? +a + +b : +a - +b);
            assert.ok(answer >= 0 && answer <= MAX[grade]);
          }
        }
});
