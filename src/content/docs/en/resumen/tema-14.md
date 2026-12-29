---
title: 'Topic 14. Charging and discharging: RC and RL'
description: Summary of Physics for Computing topic 14 for revision.
sidebar:
  label: '14. Charging and discharging: RC and RL'
  order: 14
---

## RC and RL circuits

The [[ecuacion-diferencial|equation]] of both: the change is proportional to what is left. Its solution, with the [[tres-valores|three values]]:

$$
x(t) = x_f + (x_0 - x_f)\,e^{-t/τ}
$$

| | Capacitor | Coil |
|---|---|---|
| Does not jump | $V_C$ | $I$ |
| [[constante-de-tiempo\|Time constant]] | $R\,C$ | $\dfrac{L}{R}$ |
| Just when connected, with nothing stored | a wire | a gap |
| After a long time | a gap | a wire |
| On connecting to $V$ | $V_C = V\,(1 - e^{-t/τ})$ | $I = \dfrac{V}{R}\,(1 - e^{-t/τ})$ |

- In $τ$ it covers $63 \%$ of what was left; in $5\,τ$, $99 \%$.
- [[tiempo-hasta-un-valor|When]]: $t = τ \ln \dfrac{x_f - x_0}{x_f - x}$.
- [[energia-al-cargar|Charging]] costs $C\,V^2$: half is lost.

## Typical mistakes

- Using $τ = \dfrac{R}{L}$ or $τ = R\,L$ with a coil.
- Believing that in $2\,τ$ it covers twice as much as in $τ$.
- Forgetting that the capacitor already had a voltage at the start.
- Using any resistor, and not the one seen from the capacitor.
