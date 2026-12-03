// Usage: pnpm new <year> <day>
//   -> scaffolds <year>/dayNN/ with part1/part2 in TS and C, plus input.txt
import { existsSync, mkdirSync, writeFileSync } from "node:fs";

// pnpm passes a literal "--" through (`pnpm run new -- 2026 2`), so drop it.
const [year, day] = process.argv.slice(2).filter((a) => a !== "--");
if (!year || !day || !/^\d+$/.test(year) || !/^\d+$/.test(day)) {
  console.error("Usage: pnpm new <year> <day>   e.g. pnpm new 2026 2");
  process.exit(1);
}

const folder = `${year}/day${day.padStart(2, "0")}`;
const dir = new URL(`../${folder}/`, import.meta.url);
if (existsSync(dir)) {
  console.error(`${folder} already exists. Run it with: pnpm day ${year} ${day}`);
  process.exit(1);
}

const tsTemplate = `export function solve(input: string) {
  const lines = input.trim().split("\\n");
  return lines.length;
}
`;

const cTemplate = `#include "aoc.h"

long long solve(char *input) {
  long long lines = 0;
  for (char *line = strtok(input, "\\n"); line; line = strtok(NULL, "\\n")) {
    lines++;
  }
  return lines;
}

int main(int argc, char **argv) { return aoc_run(argc, argv, solve); }
`;

mkdirSync(dir, { recursive: true });
for (const part of ["part1", "part2"]) {
  writeFileSync(new URL(`${part}.ts`, dir), tsTemplate);
  writeFileSync(new URL(`${part}.c`, dir), cTemplate);
}
writeFileSync(new URL("input.txt", dir), "");
console.log(`Created ${folder}/. Paste your input into ${folder}/input.txt, then run: pnpm day ${year} ${day}`);
