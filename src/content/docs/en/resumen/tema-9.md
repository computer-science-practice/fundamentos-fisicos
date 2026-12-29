---
title: 'Topic 9. Superposition, Thévenin and Norton'
description: Summary of Physics for Computing topic 9 for revision.
sidebar:
  label: '9. Superposition, Thévenin and Norton'
  order: 9
---

## One source at a time

- [[superposicion-de-fuentes|Superposition]]: work with each source on its own and add currents or voltages, with their sign. Not powers.
- [[apagar-una-fuente|Turning off]]: the battery, a wire; the current source, a gap.

## The two equivalents

| | [[equivalente-de-thevenin\|Thévenin]] | [[equivalente-de-norton\|Norton]] |
|---|---|---|
| What it is | battery and resistor in series | current source and resistor in parallel |
| The source | $V_{th}$: open-circuit voltage | $I_N$: current with A and B joined |
| The resistance | $R_{th}$, with the sources off | the same |

- [[cambio-de-fuente|From one to the other]]: $V_{th} = I_N\,R_{th}$.
- With a load: $I = \dfrac{V_{th}}{R_{th} + R_L}$.
- [[medir-el-equivalente|By measuring]]: $V = V_{th} - I\,R_{th}$.
- [[maxima-transferencia-de-potencia|Maximum power]]: $R_L = R_{th}$ and $P_{\text{max}} = \dfrac{V_{th}^2}{4\,R_{th}}$, with an efficiency of $50\ \%$.

## Typical mistakes

- Turning off a current source by putting in a wire.
- Adding the powers of each source.
- Working out $R_{th}$ with the load connected.
- Putting the Norton resistor in series.
