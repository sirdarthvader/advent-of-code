// Product of the 3 most frequent IDs.
export function solve(input: string): number {
  const nums = input.split("\n").filter(Boolean).map(Number);

  const freq = new Map<number, number>();
  for (const num of nums) {
    freq.set(num, (freq.get(num) ?? 0) + 1);
  }

  const top3 = [...freq.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([num]) => num);

  return top3.reduce((acc, curr) => acc * curr, 1);
}
