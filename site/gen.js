export const MAX = { 1: 10, 2: 100, 3: 1000 };
export const COUNT = { standard: 20, large: 12, few: 6 };

export function makeSheet({ grade, op, layout }, rand = Math.random) {
  const max = MAX[grade];
  const int = (n) => Math.floor(rand() * (n + 1)); // 0..n
  return Array.from({ length: COUNT[layout] }, () => {
    if (op === "add") {
      const a = int(max), b = int(max - a); // sum never exceeds max
      return { text: `${a} + ${b} =`, answer: a + b };
    }
    const a = int(max), b = int(a); // result never negative
    return { text: `${a} − ${b} =`, answer: a - b };
  });
}
