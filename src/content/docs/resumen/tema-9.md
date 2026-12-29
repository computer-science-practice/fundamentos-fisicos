---
title: 'Tema 9. Superposición, Thévenin y Norton'
description: Resumen del tema 9 de Fundamentos Físicos de la Informática para repasar.
sidebar:
  label: '9. Superposición, Thévenin y Norton'
  order: 9
---

## Una fuente cada vez

- [[superposicion-de-fuentes|Superposición]]: se calcula con cada fuente sola y se suman corrientes o tensiones, con su signo. Las potencias, no.
- [[apagar-una-fuente|Apagar]]: la pila, un cable; la fuente de corriente, un hueco.

## Los dos equivalentes

| | [[equivalente-de-thevenin\|Thévenin]] | [[equivalente-de-norton\|Norton]] |
|---|---|---|
| Qué es | pila y resistencia en serie | fuente de corriente y resistencia en paralelo |
| La fuente | $V_{th}$: tensión en vacío | $I_N$: corriente con A y B unidos |
| La resistencia | $R_{th}$, con las fuentes apagadas | la misma |

- [[cambio-de-fuente|De uno a otro]]: $V_{th} = I_N\,R_{th}$.
- Con una carga: $I = \dfrac{V_{th}}{R_{th} + R_L}$.
- [[medir-el-equivalente|Midiendo]]: $V = V_{th} - I\,R_{th}$.
- [[maxima-transferencia-de-potencia|Máxima potencia]]: $R_L = R_{th}$ y $P_{\text{máx}} = \dfrac{V_{th}^2}{4\,R_{th}}$, con un rendimiento del $50\ \%$.

## Errores típicos

- Apagar una fuente de corriente poniendo un cable.
- Sumar las potencias de cada fuente.
- Calcular $R_{th}$ con la carga puesta.
- Poner la resistencia de Norton en serie.
