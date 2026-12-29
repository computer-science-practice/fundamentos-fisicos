---
title: 'Tema 16. Corriente alterna e impedancia'
description: Resumen del tema 16 de Fundamentos Físicos de la Informática para repasar.
sidebar:
  label: '16. Corriente alterna e impedancia'
  order: 16
---

## Alterna

- [[tension-alterna|Tensión alterna]]: $v(t) = V \cos(ω t + φ)$. Con la fase mayor se va adelantado.
- [[fasor|Fasor]]: $V \angle φ$. Derivar es multiplicar por $jω$.
- [[complejo-polar|Complejos]]: para sumar, $a + bj$; para multiplicar y dividir, $r \angle θ$.

| Pieza | [[impedancia\|Impedancia]] | La corriente va |
|---|---|---|
| resistencia | $R$ | a la vez que la tensión |
| bobina | $jω L$ | $90^\circ $ atrasada |
| condensador | $-\dfrac{j}{ω C}$ | $90^\circ $ adelantada |

- [[reactancia|Reactancia]]: $X_L = ω L$ crece con la frecuencia y $X_C = \dfrac{1}{ω C}$ baja.
- [[asociar-impedancias|En serie]]: $Z = R + j\,(X_L - X_C)$.
- [[circuito-en-alterna|Para resolver]]: impedancias, fasor de la fuente, reglas de continua, y volver.

## Errores típicos

- Sumar amplitudes de tensiones desfasadas.
- Usar $f$ en lugar de $ω$ en las reactancias.
- Olvidar el signo menos del condensador.
- Olvidar sumar $180^\circ $ cuando la parte real es negativa.
