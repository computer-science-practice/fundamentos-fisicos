---
title: 'Tema 1. Magnitudes, unidades y vectores'
description: Resumen del tema 1 de Fundamentos Físicos de la Informática para repasar.
sidebar:
  label: '1. Magnitudes, unidades y vectores'
  order: 1
---

## Unidades

- Un resultado es un número **y** una unidad ([[magnitud-fisica|magnitud física]]).
- [[sistema-internacional|SI]]: m, kg, s, A. Derivadas: $1\ \text{N} = 1\ \text{kg}\cdot \text{m}/\text{s}^2$, $1\ \text{J} = 1\ \text{N}\cdot \text{m}$, $1\ \text{W} = 1\ \text{J}/\text{s}$, $1\ \text{C} = 1\ \text{A}\cdot \text{s}$.
- [[prefijos|Prefijos]]: k $10^3$, M $10^6$, G $10^9$, T $10^{12}$; m $10^{-3}$, µ $10^{-6}$, n $10^{-9}$, p $10^{-12}$.
- [[cambio-de-unidades|Cambio de unidades]]: multiplicar por fracciones que valen 1. Los cuadrados y los cubos también elevan el factor: $1\ \text{cm}^2 = 10^{-4}\ \text{m}^2$.
- [[notacion-cientifica|Notación científica]]: al multiplicar se suman los exponentes; al dividir se restan.
- [[cifras-significativas|Tres cifras significativas]] al final, y sin redondear por el camino.
- [[analisis-dimensional|Análisis dimensional]]: los dos lados de una fórmula tienen las mismas unidades.

## Vectores

- [[vector|Vector]]: módulo, dirección y sentido.
- [[componentes-de-un-vector|Componentes]]: $F_x = F \cos θ$, $F_y = F \operatorname{sen} θ$; $F = \sqrt{F_x^2 + F_y^2}$, $\operatorname{tg} θ = F_y / F_x$ (si $F_x < 0$, suma $180^\circ $).
- [[vector-unitario|Unitario]]: $\vec u = \vec F / F$.
- [[suma-de-vectores|Suma]]: componente a componente. De $A$ a $B$: $B - A$.

## Productos

| | [[producto-escalar\|Escalar]] | [[producto-vectorial\|Vectorial]] |
|---|---|---|
| Resultado | un número | un vector perpendicular a los dos |
| Valor | $a\,b \cos θ$ | $a\,b \operatorname{sen} θ$ |
| Es cero si son | perpendiculares | paralelos |
| Al cambiar el orden | sale lo mismo | cambia el signo |

- Trabajo de una fuerza constante: $W = \vec F \cdot \vec d$.
- [[regla-de-la-mano-derecha|Mano derecha]]: dedos de $\vec a$ hacia $\vec b$; el pulgar es $\vec a \times \vec b$. $\odot$ sale del papel, $\otimes$ entra.

## Errores típicos

- Sustituir sin pasar al SI, sobre todo los `cm` y los prefijos.
- Olvidar elevar el factor en áreas y volúmenes.
- Sumar los módulos de dos vectores que no van en la misma dirección.
- Creerse el ángulo de la calculadora cuando $F_x$ es negativa.
