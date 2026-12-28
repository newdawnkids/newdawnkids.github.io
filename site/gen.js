export const MAX = { 1: 10, 2: 100, 3: 1000 };
export const FACTOR = { 1: 5, 2: 5, 3: 10 };
export const COUNT = { standard: 20, large: 12, few: 6 };

export function makeSheet({ grade, op, layout }, rand = Math.random) {
  const max = MAX[grade], f = FACTOR[grade];
  const int = (n) => Math.floor(rand() * (n + 1)); // 0..n
  const make = {
    add: () => { const a = int(max), b = int(max - a); return [a, "+", b, a + b]; },
    sub: () => { const a = int(max), b = int(a); return [a, "−", b, a - b]; },
    mul: () => { const a = int(f), b = int(f); return [a, "×", b, a * b]; },
    div: () => { const b = 1 + int(f - 1), q = int(f); return [b * q, "÷", b, q]; }, // whole answers, never ÷ 0
  }[op];
  return Array.from({ length: COUNT[layout] }, () => {
    const [a, sign, b, answer] = make();
    return { text: `${a} ${sign} ${b} =`, answer };
  });
}
