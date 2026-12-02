# Advent of Code (TypeScript + C)

Every puzzle is solved twice, once in TypeScript and once in C.

```
<year>/dayNN/
  input.txt          # shared by both languages (git-ignored)
  part1.ts part2.ts
  part1.c  part2.c
```

## Setup

```sh
pnpm install          # TS tooling; C just needs cc + make
```

## Commands

```sh
pnpm new 2026 2                       # scaffold 2026/day02/ (TS + C + input.txt)

pnpm day 2026 2                       # TS: both parts
pnpm day 2026 2 1                     # TS: part 1 only
pnpm day 2026 2 1 example.txt         # TS: another input file in that folder

make run YEAR=2026 DAY=2              # C: both parts
make run YEAR=2026 DAY=2 PART=1       # C: part 1 only
make run YEAR=2026 DAY=2 INPUT=example.txt
make clean                            # remove build/

pnpm typecheck
```

- TS: each `partN.ts` exports `solve(input: string)`.
- C: each `partN.c` defines `long long solve(char *input)` and calls `aoc_run` from `include/aoc.h`.

## 2024

2024 predates this setup: TypeScript only, each solution is a standalone script.

```sh
pnpm tsx 2024/day01/solution1.ts
```
