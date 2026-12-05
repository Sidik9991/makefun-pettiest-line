# Five Years — The Pettiest Line a Program Ever Delivered

[![bounty](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![rank](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/Sidik9991/makefun-pettiest-line/rank.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![reward](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/Sidik9991/makefun-pettiest-line/reward.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)

Entry for make.fun's [The Pettiest Line a Program Ever Delivered](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c) bounty: the pettiest thing a piece of software has ever done to a person, in one line of 140 characters or fewer.

## The entry

> My phone corrected 'I'll be there in five' to 'I'll be there in five years' and sent it to my mother.

(101 characters, one line.)

## How it works

`main.ts` (Node, no dependencies) holds ten candidate lines, each scored 0–2 on the bounty's five published judge criteria — the pettiest small betrayal by a program (×5), laugh-out-loud on the first read (×4), a concrete absurdly small grievance (×3), no wasted words (×2), and surprise rather than the obvious complaints told a thousand times (×1). The highest weighted total wins at runtime; the program writes the winner to `/output/entry.txt`, then re-reads the file and validates the gate (UTF-8, 1–140 characters, non-blank, exactly one line), failing loudly if anything is off.

Run it with:

```
node main.ts
```
