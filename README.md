# day-three-status-line

A small deterministic program that validates and emits a deadpan one-line status update about a five-minute task that is still 90% complete on day three. It checks the day, the estimate, and that the percentages add up, then writes the line to `entry.txt` and verifies the file round-trips byte for byte.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
