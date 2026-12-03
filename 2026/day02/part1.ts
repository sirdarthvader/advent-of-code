// Walk the robot along the endless "roygbv" pattern, one waypoint at a time.
export function solve(input: string) {
  const program = input.trim();
  const pattern = "roygbv";

  let position = 0; // where the robot stands within one "roygbv" block; 0 = red
  let distance = 0;

  for (const color of program) {
    if (!pattern.includes(color)) {
      throw new Error(`Unknown color "${color}" in the program`);
    }

    // Always take at least one step, then keep walking until the color matches.
    do {
      position = (position + 1) % pattern.length; // after violet (5), wrap back to red (0)
      distance++;
    } while (pattern[position] !== color);
  }

  return distance;
}
