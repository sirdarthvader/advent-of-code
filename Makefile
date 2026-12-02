# Usage: make run YEAR=2026 DAY=1 [PART=1] [INPUT=example.txt]
YEAR  ?= 2026
DAY   ?= 1
PART  ?= 1 2
INPUT ?= input.txt

DIR    := $(YEAR)/day$(shell printf %02d $(DAY))
BUILD  := build/$(DIR)
CFLAGS ?= -std=c17 -O2 -Wall -Wextra
CFLAGS += -Iinclude

run:
	@mkdir -p $(BUILD)
	@for p in $(PART); do \
		$(CC) $(CFLAGS) -o $(BUILD)/part$$p $(DIR)/part$$p.c || exit 1; \
		printf "Day $(DAY) part $$p: "; \
		./$(BUILD)/part$$p $(DIR)/$(INPUT) || exit 1; \
	done

clean:
	rm -rf build

.PHONY: run clean
