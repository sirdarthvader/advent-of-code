// Shared helpers for C solutions. Each partN.c defines solve() and calls aoc_run().
#ifndef AOC_H
#define AOC_H

#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>

// Reads a whole file into a NUL-terminated, heap-allocated string.
static char *aoc_read_file(const char *path) {
  FILE *f = fopen(path, "rb");
  if (!f) {
    perror(path);
    exit(1);
  }
  fseek(f, 0, SEEK_END);
  long size = ftell(f);
  rewind(f);
  char *buf = malloc(size + 1);
  if (fread(buf, 1, size, f) != (size_t)size) {
    perror(path);
    exit(1);
  }
  buf[size] = '\0';
  fclose(f);
  return buf;
}

// Reads the input file (argv[1], default "input.txt"), runs solve, prints answer + time.
static int aoc_run(int argc, char **argv, long long (*solve)(char *input)) {
  char *input = aoc_read_file(argc > 1 ? argv[1] : "input.txt");
  clock_t start = clock();
  long long answer = solve(input);
  double ms = (double)(clock() - start) * 1000.0 / CLOCKS_PER_SEC;
  printf("%lld  (%.1fms)\n", answer, ms);
  free(input);
  return 0;
}

#endif
