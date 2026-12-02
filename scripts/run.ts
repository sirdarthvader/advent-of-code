// Usage: pnpm day <year> <day> [part] [inputFile]
//   pnpm day 2026 1        -> runs both parts on 2026/day01/input.txt
//   pnpm day 2026 1 2      -> runs only part 2
//   pnpm day 2026 1 2 example.txt
import { readFileSync } from "node:fs";

const [year, day, partArg, file = "input.txt"] = process.argv.slice(2);
if (!year || !day) {
  console.error("Usage: pnpm day <year> <day> [part] [inputFile]");
  process.exit(1);
}

const dir = new URL(`../${year}/day${day.padStart(2, "0")}/`, import.meta.url);
const input = readFileSync(new URL(file, dir), "utf-8");
const parts = partArg ? [partArg] : ["1", "2"];

for (const part of parts) {
  const { solve } = (await import(new URL(`part${part}.ts`, dir).href)) as {
    solve: (input: string) => unknown;
  };
  const start = performance.now();
  const answer = solve(input);
  const ms = (performance.now() - start).toFixed(1);
  console.log(`Day ${day} part ${part}: ${answer}  (${ms}ms)`);
}
