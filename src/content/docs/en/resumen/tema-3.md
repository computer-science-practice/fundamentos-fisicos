---
title: 'Topic 3. Flux and Gauss''s law'
description: Summary of Physics for Computing topic 3 for revision.
sidebar:
  label: '3. Flux and Gauss''s law'
  order: 3
---

## Flux

- [[flujo-electrico|Flux]]: $Φ = E\,S \cos θ$, with $θ$ between $\vec E$ and the [[vector-superficie|surface vector]] (perpendicular to it). Unit, `N·m²/C`.
- On a [[flujo-en-una-superficie-cerrada|closed surface]]: positive if lines leave, negative if they enter.

## Gauss's law

$$
Φ = \oint \vec E \cdot d\vec S = \frac{Q_{\text{inside}}}{ε_0}
$$

- Only the charge **inside** counts, with its sign ([[ley-de-gauss|Gauss's law]]).
- The shape, the size and where the charge is do not matter.
- To find $E$ you need symmetry and a well-chosen [[superficie-gaussiana|Gaussian surface]].

## Fields to remember

| Charge | Field |
|---|---|
| [[campo-de-una-esfera\|Sphere]], outside | $E = K Q / r^2$ |
| Hollow sphere, inside | $E = 0$ |
| Solid sphere, inside | $E = K Q\,r / R^3$ |
| [[campo-de-un-hilo\|Long wire]] | $E = 2\ \text{K} λ / r$ |
| [[campo-de-un-plano\|Large plane]] | $E = σ / (2 ε_0)$ |
| [[campo-entre-placas\|Between two plates]] with $+σ$ and $-σ$ | $E = σ / ε_0$; outside, zero |

## Typical mistakes

- Measuring $θ$ from the surface instead of from its perpendicular vector.
- Believing that zero flux means zero field.
- Counting the charge outside, or forgetting the signs of those inside.
- Using $σ/ε_0$ for a single sheet.
