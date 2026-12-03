// Usage: pnpm day <year> <day> [part] [inputFile]
//   pnpm day 2026 1        -> runs both parts on 2026/day01/input.txt
//   pnpm day 2026 1 2      -> runs only part 2
//   pnpm day 2026 1 2 example.txt
import { existsSync, readFileSync } from "node:fs";

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

// pnpm passes a literal "--" through (`pnpm run day -- 2026 1`), so drop it.
const [year, day, partArg, file = "input.txt"] = process.argv.slice(2).filter((a) => a !== "--");
if (!year || !day || !/^\d+$/.test(year) || !/^\d+$/.test(day)) {
  fail("Usage: pnpm day <year> <day> [part] [inputFile]   e.g. pnpm day 2026 2 1");
}
if (partArg && partArg !== "1" && partArg !== "2") {
  fail(`Part must be 1 or 2, got "${partArg}".`);
}

const folder = `${year}/day${day.padStart(2, "0")}`;
const dir = new URL(`../${folder}/`, import.meta.url);
if (!existsSync(dir)) {
  fail(`${folder} doesn't exist. Create it first with: pnpm new ${year} ${day}`);
}
const inputUrl = new URL(file, dir);
if (!existsSync(inputUrl)) {
  fail(`${folder}/${file} doesn't exist. Paste your puzzle input into it first.`);
}
const input = readFileSync(inputUrl, "utf-8");
if (!input.trim()) {
  fail(`${folder}/${file} is empty. Paste your puzzle input into it first.`);
}
const parts = partArg ? [partArg] : ["1", "2"];

for (const part of parts) {
  if (!existsSync(new URL(`part${part}.ts`, dir))) {
    fail(`${folder}/part${part}.ts doesn't exist.`);
  }
  const { solve } = (await import(new URL(`part${part}.ts`, dir).href)) as {
    solve: (input: string) => unknown;
  };
  const start = performance.now();
  const answer = solve(input);
  const ms = (performance.now() - start).toFixed(1);
  console.log(`Day ${day} part ${part}: ${answer}  (${ms}ms)`);
}
