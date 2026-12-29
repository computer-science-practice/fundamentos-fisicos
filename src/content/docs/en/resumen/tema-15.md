---
title: 'Topic 15. Oscillations: LC and RLC'
description: Summary of Physics for Computing topic 15 for revision.
sidebar:
  label: '15. Oscillations: LC and RLC'
  order: 15
---

## Oscillations

- [[oscilacion|Oscillation]]: amplitude, period $T$, frequency $f = \dfrac{1}{T}$ and $ω = 2\pi\,f$.
- [[circuito-lc|LC circuit]]: $V = V_0 \cos ω_0 t$. The current is largest when the voltage is zero.
- [[frecuencia-propia|Natural frequency]]: $ω_0 = \dfrac{1}{\sqrt{L\,C}}$. It does not depend on the initial charge.
- [[energia-en-un-lc|Energy]]: $\dfrac{1}{2}\,C\,V^2 + \dfrac{1}{2}\,L\,I^2$ does not change.

## With resistance

- [[amortiguamiento|Damping]]: $α = \dfrac{R}{2\,L}$; the amplitude falls as $e^{-α t}$, and $ω_d = \sqrt{ω_0^2 - α^2}$.
- [[tres-regimenes|Critical resistance]]: $R_c = 2\,\sqrt{\dfrac{L}{C}}$. With less, it oscillates; with more, it gets there slowly.

## Typical mistakes

- Mixing up $f_0$ and $ω_0$: there is a $2\pi$ between them.
- Believing that $f_0$ doubles when $C$ is halved: there is a square root.
- Believing that the voltage and the current are largest at the same time.
- Using $\dfrac{R}{L}$ instead of $\dfrac{R}{2\,L}$ for the amplitude.
