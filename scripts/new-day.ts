// Usage: pnpm new <year> <day>
//   -> scaffolds <year>/dayNN/ with part1/part2 in TS and C, plus input.txt
import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const [year, day] = process.argv.slice(2);
if (!year || !day) {
  console.error("Usage: pnpm new <year> <day>");
  process.exit(1);
}

const dir = new URL(`../${year}/day${day.padStart(2, "0")}/`, import.meta.url);
if (existsSync(dir)) {
  console.error(`${dir.pathname} already exists`);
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
console.log(`Created ${dir.pathname}`);
