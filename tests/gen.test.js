const assert = require("assert");
const { generateQuestion, generateWorksheet } = require("../site/gen.js");

const q = generateQuestion("add", 1);
assert.strictEqual(typeof q.prompt, "string");
assert.strictEqual(typeof q.answer, "number");

const ws = generateWorksheet("mul", 2, 12);
assert.strictEqual(ws.length, 12);
assert.strictEqual(typeof ws[0].answer, "number");

console.log("All v4 generator tests passed!");
