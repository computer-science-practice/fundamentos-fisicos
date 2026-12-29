---
title: 'Tema 3. Flujo y ley de Gauss'
description: Resumen del tema 3 de Fundamentos Físicos de la Informática para repasar.
sidebar:
  label: '3. Flujo y ley de Gauss'
  order: 3
---

## Flujo

- [[flujo-electrico|Flujo]]: $Φ = E\,S \cos θ$, con $θ$ entre $\vec E$ y el [[vector-superficie|vector superficie]] (perpendicular a ella). Unidad, `N·m²/C`.
- En una [[flujo-en-una-superficie-cerrada|superficie cerrada]]: positivo si salen líneas, negativo si entran.

## Ley de Gauss

$$
Φ = \oint \vec E \cdot d\vec S = \frac{Q_{\text{dentro}}}{ε_0}
$$

- Solo cuenta la carga de **dentro**, con su signo ([[ley-de-gauss|ley de Gauss]]).
- Dan igual la forma, el tamaño y dónde esté la carga.
- Para hallar $E$ hace falta simetría y elegir bien la [[superficie-gaussiana|superficie gaussiana]].

## Campos que hay que saber

| Carga | Campo |
|---|---|
| [[campo-de-una-esfera\|Esfera]], por fuera | $E = K Q / r^2$ |
| Esfera hueca, por dentro | $E = 0$ |
| Esfera maciza, por dentro | $E = K Q\,r / R^3$ |
| [[campo-de-un-hilo\|Hilo largo]] | $E = 2\ \text{K} λ / r$ |
| [[campo-de-un-plano\|Plano grande]] | $E = σ / (2 ε_0)$ |
| [[campo-entre-placas\|Entre dos placas]] con $+σ$ y $-σ$ | $E = σ / ε_0$; fuera, cero |

## Errores típicos

- Tomar $θ$ con la superficie en vez de con su vector perpendicular.
- Creer que flujo cero quiere decir campo cero.
- Contar la carga de fuera, u olvidar los signos de las de dentro.
- Usar $σ/ε_0$ para una sola lámina.
