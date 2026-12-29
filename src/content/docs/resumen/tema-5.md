---
title: 'Tema 5. Conductores, dieléctricos y condensadores'
description: Resumen del tema 5 de Fundamentos Físicos de la Informática para repasar.
sidebar:
  label: '5. Conductores, dieléctricos y condensadores'
  order: 5
---

## Conductores en equilibrio

- [[conductor-en-equilibrio|Dentro]], $E = 0$; la carga, en la superficie; todo al mismo potencial.
- Justo fuera, $E = σ/ε_0$, perpendicular a la superficie.
- [[jaula-de-faraday|Jaula de Faraday]]: en un hueco sin cargas no hay campo.

## Condensadores

| | Fórmula |
|---|---|
| [[capacidad\|Capacidad]] | $C = Q/V$ |
| [[condensador-de-placas\|De placas]] | $C = ε_0\,S/d$ |
| Con [[dielectrico\|dieléctrico]] | $C = ε_r\,ε_0\,S/d$ |
| [[energia-de-un-condensador\|Energía]] | $U = \frac{1}{2} Q V = \frac{1}{2}\ \text{C} V^2 = \dfrac{Q^2}{2\ \text{C}}$ |

| | [[condensadores-en-serie\|En serie]] | [[condensadores-en-paralelo\|En paralelo]] |
|---|---|---|
| Es igual en todos | la carga | la tensión |
| Se suma | la tensión | la carga |
| Total | $\dfrac{1}{C} = \dfrac{1}{C_1} + \dfrac{1}{C_2}$ | $C = C_1 + C_2$ |

- Si cambia $C$ ([[condensador-conectado-o-aislado|conectado o aislado]]): con la pila puesta no cambia $V$; sin ella, no cambia $Q$.

## Errores típicos

- Sumar capacidades en serie, o invertir en paralelo.
- Olvidar dar la vuelta a $1/C$ al final.
- Pasar los `cm²` con $10^{-2}$ en vez de $10^{-4}$.
- Creer que un condensador con más tensión tiene más capacidad.
