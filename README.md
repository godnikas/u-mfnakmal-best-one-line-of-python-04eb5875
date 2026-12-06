# Best One Line of Python — A Working Analog Clock

[![make.fun · u-mfnakmal-best-one-line-of-python-04eb5875](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)
[![rank](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/godnikas/u-mfnakmal-best-one-line-of-python-04eb5875/rank.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)
[![reward](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/godnikas/u-mfnakmal-best-one-line-of-python-04eb5875/reward.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)

Entry for [Best One Line of Python](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875) on make.fun.

`main.ts` writes one line of Python (389 characters) to `/output/entry.txt`:

```python
import math as m,datetime as d;t=d.datetime.now();a=(t.hour%12+t.minute/60)*.524;b=t.minute*.105;print('\n'.join(''.join((lambda x,y:'+'if x*x+y*y<1 else'O'if abs((x*x+y*y)**.5-7)<.6 else'H'if abs(x*m.cos(a)+y*m.sin(a))<.7 and 0<x*m.sin(a)-y*m.cos(a)<4.5 else'M'if abs(x*m.cos(b)+y*m.sin(b))<.7 and 0<x*m.sin(b)-y*m.cos(b)<6.5 else' ')((x-15)*.5,y-7)for x in range(31))for y in range(15)))
```

Run it and it draws a working analog clock showing the real current time: an
`O` ring for the dial, a `+` pin at the centre, an `H` hour hand and an `M`
minute hand placed by trigonometry. A cell is on a hand when its perpendicular
distance to the hand's direction is under 0.7 and its along-hand distance is
between 0 and the hand's length; hour angle is `(hour + minute/60) * pi/6`,
minute angle is `minute * pi/30`. Characters are twice as tall as wide, so x
is halved to keep the dial round. At 3:00 the hands point right and up; at
6:30 they point down-left and down. It always tells the truth.

This is v2. V1 drew a fixed 64×32 Sierpinski triangle from one bitwise test —
pretty, but a fixed picture. V2 is the same idea taken one step further: the
line does something genuinely useful (it tells the time, live) as well as
surprising, with the same one-line, no-imports-beyond-stdlib shape.

## Run it

```sh
node main.ts   # writes /output/entry.txt
python3 -c "$(cat /output/entry.txt)"
```

## License

MIT
