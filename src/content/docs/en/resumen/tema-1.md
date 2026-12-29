---
title: 'Topic 1. Quantities, units and vectors'
description: Summary of Physics for Computing topic 1 for revision.
sidebar:
  label: '1. Quantities, units and vectors'
  order: 1
---

## Units

- A result is a number **and** a unit ([[magnitud-fisica|physical quantity]]).
- [[sistema-internacional|SI]]: m, kg, s, A. Derived: $1\ \text{N} = 1\ \text{kg}\cdot \text{m}/\text{s}^2$, $1\ \text{J} = 1\ \text{N}\cdot \text{m}$, $1\ \text{W} = 1\ \text{J}/\text{s}$, $1\ \text{C} = 1\ \text{A}\cdot \text{s}$.
- [[prefijos|Prefixes]]: k $10^3$, M $10^6$, G $10^9$, T $10^{12}$; m $10^{-3}$, µ $10^{-6}$, n $10^{-9}$, p $10^{-12}$.
- [[cambio-de-unidades|Unit conversion]]: multiply by fractions equal to 1. Squares and cubes raise the factor too: $1\ \text{cm}^2 = 10^{-4}\ \text{m}^2$.
- [[notacion-cientifica|Scientific notation]]: when multiplying, add the exponents; when dividing, subtract them.
- [[cifras-significativas|Three significant figures]] at the end, with no rounding on the way.
- [[analisis-dimensional|Dimensional analysis]]: both sides of a formula have the same units.

## Vectors

- [[vector|Vector]]: magnitude, direction and sense.
- [[componentes-de-un-vector|Components]]: $F_x = F \cos θ$, $F_y = F \operatorname{sen} θ$; $F = \sqrt{F_x^2 + F_y^2}$, $\operatorname{tg} θ = F_y / F_x$ (if $F_x < 0$, add $180^\circ $).
- [[vector-unitario|Unit vector]]: $\vec u = \vec F / F$.
- [[suma-de-vectores|Sum]]: component by component. From $A$ to $B$: $B - A$.

## Products

| | [[producto-escalar\|Dot]] | [[producto-vectorial\|Cross]] |
|---|---|---|
| Result | a number | a vector perpendicular to both |
| Value | $a\,b \cos θ$ | $a\,b \operatorname{sen} θ$ |
| Zero if they are | perpendicular | parallel |
| Changing the order | gives the same | changes the sign |

- Work of a constant force: $W = \vec F \cdot \vec d$.
- [[regla-de-la-mano-derecha|Right hand]]: fingers from $\vec a$ to $\vec b$; the thumb is $\vec a \times \vec b$. $\odot$ comes out of the page, $\otimes$ goes in.

## Typical mistakes

- Substituting without converting to SI, especially `cm` and prefixes.
- Forgetting to raise the factor in areas and volumes.
- Adding the magnitudes of two vectors that do not point the same way.
- Trusting the calculator's angle when $F_x$ is negative.
