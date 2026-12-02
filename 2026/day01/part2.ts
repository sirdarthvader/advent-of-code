// Product of the 3 least frequent IDs.
export function solve(input: string): number {
  const nums = input.split("\n").filter(Boolean).map(Number);

  const freq = new Map<number, number>();
  for (const num of nums) {
    freq.set(num, (freq.get(num) ?? 0) + 1);
  }

  const bottom3 = [...freq.entries()]
    .sort((a, b) => a[1] - b[1])
    .slice(0, 3)
    .map(([num]) => num);

  return bottom3.reduce((acc, curr) => acc * curr, 1);
}
