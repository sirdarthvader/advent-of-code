// Product of the 3 least frequent IDs.
#include "aoc.h"

#define MAX_ID 100000

long long solve(char *input) {
  static int count[MAX_ID];
  static int order[MAX_ID]; // unique IDs in first-seen order
  int n = 0;

  for (char *line = strtok(input, "\n"); line; line = strtok(NULL, "\n")) {
    int id = atoi(line);
    if (count[id]++ == 0) order[n++] = id;
  }

  // Stable insertion sort, least frequent first. Ties keep first-seen order (same as the TS sort).
  for (int i = 1; i < n; i++) {
    int id = order[i], j = i;
    while (j > 0 && count[order[j - 1]] > count[id]) {
      order[j] = order[j - 1];
      j--;
    }
    order[j] = id;
  }

  return (long long)order[0] * order[1] * order[2];
}

int main(int argc, char **argv) { return aoc_run(argc, argv, solve); }
