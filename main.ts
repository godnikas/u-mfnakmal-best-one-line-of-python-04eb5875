// Best One Line of Python — a Sierpinski triangle from a single bitwise test.
//
// A cell (x, y) is filled exactly when x & y == 0. By Lucas's theorem that is
// when the binomial coefficient C(x+y, x) is odd, i.e. Pascal's triangle mod 2
// — the Sierpinski triangle. No imports, no data, no tricks with exec: one
// bitwise test, nested joins, and 64x32 characters of fractal fall out.
// Best One Line of Python — a Sierpinski triangle from a single bitwise test.
// Entry gate: one line, 84 characters, runs as written under python3.
import { mkdirSync, writeFileSync } from "node:fs";

const oneLiner =
  "print('\\n'.join(''.join('#'if not x&y else' 'for x in range(64))for y in range(32)))";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", oneLiner, "utf8");
