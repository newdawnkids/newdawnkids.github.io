const assert = require("assert");
const { generateQuestion } = require("../site/gen.js");

const q = generateQuestion("add", 1);
assert.strictEqual(typeof q.prompt, "string");
assert.strictEqual(typeof q.answer, "number");
console.log("gen.test.js passed");
