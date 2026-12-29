---
title: 'Topic 7. Kirchhoff''s laws and combining resistors'
description: Summary of Physics for Computing topic 7 for revision.
sidebar:
  label: '7. Kirchhoff''s laws and combining resistors'
  order: 7
---

## Kirchhoff's laws

- [[ley-de-nudos|Nodes]]: the current coming in is the one going out (conservation of charge).
- [[ley-de-mallas|Loops]]: in a closed path, what the potential rises is what it falls (conservation of energy).
- Along the current, a resistor falls by $I\,R$; a battery from $-$ to $+$ rises by $V$.

## Combining resistors

| | [[resistencias-en-serie\|In series]] | [[resistencias-en-paralelo\|In parallel]] |
|---|---|---|
| Same in all | the current | the voltage |
| Adds up | the voltage | the current |
| Total | $R = R_1 + R_2$ | $\dfrac{1}{R} = \dfrac{1}{R_1} + \dfrac{1}{R_2}$ |
| Result | larger than the largest | smaller than the smallest |
| With $n$ equal ones | $n\,R$ | $R/n$ |

- [[divisor-de-tension|Voltage divider]]: $V_2 = V\,\dfrac{R_2}{R_1 + R_2}$, if no current is taken from the middle.
- [[divisor-de-corriente|Current divider]]: $I_1 = I\,\dfrac{R_2}{R_1 + R_2}$ (the other one on top).
- [[reducir-un-circuito|Reducing]]: combine down to one, work out the battery current and retrace the steps.

## Typical mistakes

- Calling two resistors series or parallel because of how they are drawn, without checking the [[nudo-rama-malla|nodes]].
- Forgetting to turn $1/R$ over at the end.
- Using the battery voltage on a resistor that only has part of it.
- Putting the same resistance on top in the current divider.
