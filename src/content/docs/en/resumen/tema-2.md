---
title: 'Topic 2. Charge, force and electric field'
description: Summary of Physics for Computing topic 2 for revision.
sidebar:
  label: '2. Charge, force and electric field'
  order: 2
---

## Charge

- [[carga-electrica|Charge]]: positive or negative. Equal ones repel; opposite ones attract.
- [[carga-elemental|Elementary charge]]: $e = 1{,}6 \cdot 10^{-19}\ \text{C}$; $q = n\,e$.
- [[conservacion-de-la-carga|It is conserved]]: it moves from one body to another, and what moves are the electrons.
- [[conductor-y-aislante|Conductor]]: it has free electrons. Insulator: it does not.

## Force and field

| | Force between two charges | Field of a charge |
|---|---|---|
| Formula | $F = K\,\dfrac{\lvert q_1 q_2 \rvert}{r^2}$ | $E = K\,\dfrac{\lvert Q \rvert}{r^2}$ |
| Unit | `N` | `N/C` |
| Which way | they attract or repel | out of `+`, towards `-` |

- $K = 9 \cdot 10^9\ \text{N}\cdot \text{m}^2/\text{C}^2$ ([[ley-de-coulomb|Coulomb's law]]).
- [[campo-electrico|Field]]: $\vec F = q\,\vec E$. A negative charge goes against the field.
- [[principio-de-superposicion|Superposition]]: with several charges, add the **vectors**.
- [[lineas-de-campo|Field lines]]: from `+` to `-`, closer together where the field is larger, and they never cross.
- [[dipolo-electrico|Dipole]]: two equal and opposite charges, very close. A charge attracts neutral bodies because it polarises them.

## Uniform field

- Between two plates with opposite charges ([[campo-uniforme|uniform field]]).
- [[carga-en-un-campo-uniforme|A charge inside]]: $a = \dfrac{\lvert q \rvert E}{m}$; if it starts at rest, $v = a\,t$, $d = \frac{1}{2} a\,t^2$ and $v = \sqrt{2\,a\,d}$.

## Spread-out charge

- [[densidad-de-carga|Density]]: $λ = Q/L$, $σ = Q/S$, $ρ = Q/V$.
- [[campo-de-una-carga-repartida|Field]]: cut into pieces, $dq = λ\,dx$, and integrate.

## Typical mistakes

- Forgetting the square of the distance, or converting `cm` to `m` after squaring.
- Putting the signs into Coulomb's formula and getting lost: the way it points is decided with the drawing.
- Adding the magnitudes of two fields that do not point the same way.
