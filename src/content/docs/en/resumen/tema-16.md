---
title: 'Topic 16. Alternating current and impedance'
description: Summary of Physics for Computing topic 16 for revision.
sidebar:
  label: '16. Alternating current and impedance'
  order: 16
---

## Alternating current

- [[tension-alterna|Alternating voltage]]: $v(t) = V \cos(ω t + φ)$. The one with the larger phase leads.
- [[fasor|Phasor]]: $V \angle φ$. Differentiating is multiplying by $jω$.
- [[complejo-polar|Complex numbers]]: to add, $a + bj$; to multiply and divide, $r \angle θ$.

| Component | [[impedancia\|Impedance]] | The current |
|---|---|---|
| resistor | $R$ | goes with the voltage |
| coil | $jω L$ | lags by $90^\circ $ |
| capacitor | $-\dfrac{j}{ω C}$ | leads by $90^\circ $ |

- [[reactancia|Reactance]]: $X_L = ω L$ grows with frequency and $X_C = \dfrac{1}{ω C}$ falls.
- [[asociar-impedancias|In series]]: $Z = R + j\,(X_L - X_C)$.
- [[circuito-en-alterna|To solve]]: impedances, phasor of the source, the rules of direct current, and back.

## Typical mistakes

- Adding amplitudes of voltages that are out of phase.
- Using $f$ instead of $ω$ in the reactances.
- Forgetting the minus sign of the capacitor.
- Forgetting to add $180^\circ $ when the real part is negative.
