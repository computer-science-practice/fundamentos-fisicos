---
title: 'Topic 6. Current, resistance, Ohm''s law and power'
description: Summary of Physics for Computing topic 6 for revision.
sidebar:
  label: '6. Current, resistance, Ohm''s law and power'
  order: 6
---

## Current and resistance

| | Formula | Unit |
|---|---|---|
| [[corriente-electrica\|Current]] | $I = \dfrac{ΔQ}{Δt}$ | $1\ \text{A} = 1\ \text{C}/\text{s}$ |
| [[velocidad-de-deriva\|Drift]] | $I = n\,e\,v\,S$ | |
| [[resistencia\|Resistance]] | $R = \dfrac{V}{I}$ | $1\ \Omega  = 1\ \text{V}/\text{A}$ |
| [[resistividad\|Of a wire]] | $R = ρ\,\dfrac{L}{S}$ | $ρ$ in `Ω·m` |
| [[resistividad\|With temperature]] | $R = R_0\,(1 + α\,ΔT)$ | |

- [[ley-de-ohm|Ohm's law]]: $V = I\,R$, if $R$ does not change.
- Current goes from $+$ to $-$ outside the battery; electrons, the other way.
- [[cortocircuito-y-circuito-abierto|Open]]: $I = 0$. [[cortocircuito-y-circuito-abierto|Short circuit]]: $V = 0$.
- [[simbolos-de-un-circuito|Ammeter]], in the middle of the path; voltmeter, between two points.

## Power and energy

- [[potencia-electrica|Power]]: $P = V\,I$. In a resistor, [[efecto-joule|as heat]]: $P = I^2 R = \dfrac{V^2}{R}$.
- [[energia-electrica-consumida|Energy]]: $E = P\,t$; $1\ \text{kWh} = 3{,}6 \cdot 10^6\ \text{J}$.
- [[resistencia-interna|Real battery]]: $V = ε - I\,r$.

## Typical mistakes

- Believing that current is used up along the way.
- Using the diameter instead of the cross-section, or converting `mm²` wrongly: $1\ \text{mm}^2 = 10^{-6}\ \text{m}^2$.
- Saying "more resistance, more heat" without checking whether it is the current or the voltage that does not change.
- Taking `mAh` for energy.
