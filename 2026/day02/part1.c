#include "aoc.h"

long long solve(char *input) {
  long long lines = 0;
  for (char *line = strtok(input, "\n"); line; line = strtok(NULL, "\n")) {
    lines++;
  }
  return lines;
}

int main(int argc, char **argv) { return aoc_run(argc, argv, solve); }
