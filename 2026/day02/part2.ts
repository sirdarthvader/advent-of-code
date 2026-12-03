// Greedy: before each move, pick the color still left in the program that is furthest away.
export function solve(input: string) {
  const program = input.trim();
  const pattern = "roygbv";

  // How many instructions of each color are left to use.
  const counts: Record<string, number> = { r: 0, o: 0, y: 0, g: 0, b: 0, v: 0 };
  for (const color of program) {
    if (!pattern.includes(color)) {
      throw new Error(`Unknown color "${color}" in the program`);
    }
    counts[color]!++;
  }

  let position = 0; // index in "roygbv" where the robot stands; 0 = red
  let distance = 0;

  for (let i = 0; i < program.length; i++) {
    // Try the furthest jump first (6 = same color, a full loop), then 5, 4, ... down to 1.
    for (let step = 6; step >= 1; step--) {
      const next = (position + step) % pattern.length;
      const color = pattern[next]!;
      if (counts[color]! > 0) {
        counts[color]!--;
        position = next;
        distance += step;
        break;
      }
    }
  }

  return distance;
}
