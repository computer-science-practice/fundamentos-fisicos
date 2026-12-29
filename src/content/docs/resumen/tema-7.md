---
title: 'Tema 7. Leyes de Kirchhoff y asociación de resistencias'
description: Resumen del tema 7 de Fundamentos Físicos de la Informática para repasar.
sidebar:
  label: '7. Leyes de Kirchhoff y asociación de resistencias'
  order: 7
---

## Leyes de Kirchhoff

- [[ley-de-nudos|Nudos]]: la corriente que entra es la que sale (conservación de la carga).
- [[ley-de-mallas|Mallas]]: en un camino cerrado, lo que sube el potencial es lo que baja (conservación de la energía).
- A favor de la corriente, una resistencia baja $I\,R$; una pila de $-$ a $+$ sube $V$.

## Juntar resistencias

| | [[resistencias-en-serie\|En serie]] | [[resistencias-en-paralelo\|En paralelo]] |
|---|---|---|
| Es igual en todas | la corriente | la tensión |
| Se suma | la tensión | la corriente |
| Total | $R = R_1 + R_2$ | $\dfrac{1}{R} = \dfrac{1}{R_1} + \dfrac{1}{R_2}$ |
| Sale | mayor que la mayor | menor que la menor |
| Con $n$ iguales | $n\,R$ | $R/n$ |

- [[divisor-de-tension|Divisor de tensión]]: $V_2 = V\,\dfrac{R_2}{R_1 + R_2}$, si no se saca corriente de en medio.
- [[divisor-de-corriente|Divisor de corriente]]: $I_1 = I\,\dfrac{R_2}{R_1 + R_2}$ (arriba, la otra).
- [[reducir-un-circuito|Reducir]]: juntar hasta una sola, calcular la corriente de la pila y deshacer el camino.

## Errores típicos

- Llamar serie o paralelo a dos resistencias por cómo están dibujadas, sin mirar los [[nudo-rama-malla|nudos]].
- Olvidar dar la vuelta a $1/R$ al final.
- Usar la tensión de la pila en una resistencia que solo tiene una parte.
- Poner la misma resistencia arriba en el divisor de corriente.
