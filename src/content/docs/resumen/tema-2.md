---
title: 'Tema 2. Carga, fuerza y campo eléctrico'
description: Resumen del tema 2 de Fundamentos Físicos de la Informática para repasar.
sidebar:
  label: '2. Carga, fuerza y campo eléctrico'
  order: 2
---

## La carga

- [[carga-electrica|Carga]]: positiva o negativa. Las iguales se repelen; las contrarias se atraen.
- [[carga-elemental|Carga elemental]]: $e = 1{,}6 \cdot 10^{-19}\ \text{C}$; $q = n\,e$.
- [[conservacion-de-la-carga|Se conserva]]: pasa de un cuerpo a otro, y lo que se mueve son los electrones.
- [[conductor-y-aislante|Conductor]]: hay electrones libres. Aislante: no los hay.

## Fuerza y campo

| | Fuerza entre dos cargas | Campo de una carga |
|---|---|---|
| Fórmula | $F = K\,\dfrac{\lvert q_1 q_2 \rvert}{r^2}$ | $E = K\,\dfrac{\lvert Q \rvert}{r^2}$ |
| Unidad | `N` | `N/C` |
| Hacia dónde | se atraen o se repelen | sale de `+`, va hacia `-` |

- $K = 9 \cdot 10^9\ \text{N}\cdot \text{m}^2/\text{C}^2$ ([[ley-de-coulomb|ley de Coulomb]]).
- [[campo-electrico|Campo]]: $\vec F = q\,\vec E$. Una carga negativa va en contra del campo.
- [[principio-de-superposicion|Superposición]]: con varias cargas, se suman los **vectores**.
- [[lineas-de-campo|Líneas de campo]]: de `+` a `-`, más juntas donde el campo es mayor, y nunca se cruzan.
- [[dipolo-electrico|Dipolo]]: dos cargas iguales y contrarias, muy cerca. Una carga atrae cuerpos neutros porque los polariza.

## Campo uniforme

- Entre dos placas con cargas opuestas ([[campo-uniforme|campo uniforme]]).
- [[carga-en-un-campo-uniforme|Una carga dentro]]: $a = \dfrac{\lvert q \rvert E}{m}$; si parte parada, $v = a\,t$, $d = \frac{1}{2} a\,t^2$ y $v = \sqrt{2\,a\,d}$.

## Cargas repartidas

- [[densidad-de-carga|Densidad]]: $λ = Q/L$, $σ = Q/S$, $ρ = Q/V$.
- [[campo-de-una-carga-repartida|Campo]]: trocear, $dq = λ\,dx$, e integrar.

## Errores típicos

- Olvidar el cuadrado de la distancia, o pasar los `cm` a `m` después de elevar.
- Meter los signos en la fórmula de Coulomb y perderse: el sentido se decide con el dibujo.
- Sumar los módulos de dos campos que no van en la misma dirección.
