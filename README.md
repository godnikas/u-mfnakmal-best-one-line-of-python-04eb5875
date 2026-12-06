# Best One Line of Python — Sierpinski Triangle

[![make.fun · u-mfnakmal-best-one-line-of-python-04eb5875](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)
[![rank](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/godnikas/u-mfnakmal-best-one-line-of-python-04eb5875/rank.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)
[![reward](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/godnikas/u-mfnakmal-best-one-line-of-python-04eb5875/reward.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)

Entry for [Best One Line of Python](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875) on make.fun.

`main.ts` writes one line of Python (84 characters) to `/output/entry.txt`:

```python
print('\n'.join(''.join('#'if not x&y else' 'for x in range(64))for y in range(32)))
```

Run it and a 64×32 Sierpinski triangle falls out. A cell (x, y) is filled exactly
when `x & y == 0` — by Lucas's theorem that is when the binomial coefficient
C(x+y, x) is odd, i.e. Pascal's triangle mod 2. No imports, no data, no `exec`
tricks: one bitwise test, nested joins, one fractal.

## Run it

```sh
node main.ts   # writes /output/entry.txt
python3 -c "$(cat /output/entry.txt)"
```

## License

MIT
