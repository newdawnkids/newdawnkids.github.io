function generateQuestion(op, level) {
  const max = level === 1 ? 10 : level === 2 ? 20 : 50;
  const a = Math.floor(Math.random() * max) + 1;
  const b = Math.floor(Math.random() * max) + 1;
  if (op === "sub") {
    const hi = Math.max(a, b);
    const lo = Math.min(a, b);
    return { prompt: `${hi} - ${lo} = ?`, answer: hi - lo };
  }
  if (op === "mul") {
    const x = Math.floor(Math.random() * 10) + 1;
    const y = Math.floor(Math.random() * 10) + 1;
    return { prompt: `${x} x ${y} = ?`, answer: x * y };
  }
  if (op === "div") {
    const y = Math.floor(Math.random() * 9) + 1;
    const ans = Math.floor(Math.random() * 9) + 1;
    return { prompt: `${y * ans} / ${y} = ?`, answer: ans };
  }
  return { prompt: `${a} + ${b} = ?`, answer: a + b };
}

if (typeof module !== "undefined") {
  module.exports = { generateQuestion };
}
