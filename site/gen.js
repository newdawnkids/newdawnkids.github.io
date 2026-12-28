function generateQuestion(op, level) {
  const max = level === 1 ? 10 : level === 2 ? 20 : 50;
  const a = Math.floor(Math.random() * max) + 1;
  const b = Math.floor(Math.random() * max) + 1;
  if (op === "sub") {
    const hi = Math.max(a, b);
    const lo = Math.min(a, b);
    return { prompt: `${hi} − ${lo}`, answer: hi - lo, op: "sub" };
  }
  if (op === "mul") {
    const m = level === 1 ? 5 : level === 2 ? 10 : 12;
    const x = Math.floor(Math.random() * m) + 1;
    const y = Math.floor(Math.random() * m) + 1;
    return { prompt: `${x} × ${y}`, answer: x * y, op: "mul" };
  }
  if (op === "div") {
    const m = level === 1 ? 5 : level === 2 ? 9 : 12;
    const y = Math.floor(Math.random() * m) + 1;
    const ans = Math.floor(Math.random() * m) + 1;
    return { prompt: `${y * ans} ÷ ${y}`, answer: ans, op: "div" };
  }
  return { prompt: `${a} + ${b}`, answer: a + b, op: "add" };
}

function generateWorksheet(op, level, count = 12) {
  const items = [];
  for (let i = 0; i < count; i++) {
    items.push(generateQuestion(op, level));
  }
  return items;
}

if (typeof module !== "undefined") {
  module.exports = { generateQuestion, generateWorksheet };
}
