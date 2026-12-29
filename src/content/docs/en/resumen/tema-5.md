---
title: 'Topic 5. Conductors, dielectrics and capacitors'
description: Summary of Physics for Computing topic 5 for revision.
sidebar:
  label: '5. Conductors, dielectrics and capacitors'
  order: 5
---

## Conductors in equilibrium

- [[conductor-en-equilibrio|Inside]], $E = 0$; the charge, on the surface; everything at the same potential.
- Just outside, $E = σ/ε_0$, perpendicular to the surface.
- [[jaula-de-faraday|Faraday cage]]: in a hollow with no charges there is no field.

## Capacitors

| | Formula |
|---|---|
| [[capacidad\|Capacitance]] | $C = Q/V$ |
| [[condensador-de-placas\|Parallel plates]] | $C = ε_0\,S/d$ |
| With a [[dielectrico\|dielectric]] | $C = ε_r\,ε_0\,S/d$ |
| [[energia-de-un-condensador\|Energy]] | $U = \frac{1}{2} Q V = \frac{1}{2}\ \text{C} V^2 = \dfrac{Q^2}{2\ \text{C}}$ |

| | [[condensadores-en-serie\|In series]] | [[condensadores-en-paralelo\|In parallel]] |
|---|---|---|
| Same in all | the charge | the voltage |
| Adds up | the voltage | the charge |
| Total | $\dfrac{1}{C} = \dfrac{1}{C_1} + \dfrac{1}{C_2}$ | $C = C_1 + C_2$ |

- If $C$ changes ([[condensador-conectado-o-aislado|connected or isolated]]): with the battery on, $V$ does not change; without it, $Q$ does not change.

## Typical mistakes

- Adding capacitances in series, or inverting in parallel.
- Forgetting to turn $1/C$ over at the end.
- Converting `cm²` with $10^{-2}$ instead of $10^{-4}$.
- Believing that a capacitor with more voltage has more capacitance.
