---
title: 'Tema 14. Carga y descarga: RC y RL'
description: Resumen del tema 14 de Fundamentos Físicos de la Informática para repasar.
sidebar:
  label: '14. Carga y descarga: RC y RL'
  order: 14
---

## Circuitos RC y RL

La [[ecuacion-diferencial|ecuación]] de los dos: lo que cambia es proporcional a lo que falta. Su solución, con los [[tres-valores|tres valores]]:

$$
x(t) = x_f + (x_0 - x_f)\,e^{-t/τ}
$$

| | Condensador | Bobina |
|---|---|---|
| No da saltos | $V_C$ | $I$ |
| [[constante-de-tiempo\|Constante de tiempo]] | $R\,C$ | $\dfrac{L}{R}$ |
| Justo al conectar, sin nada guardado | un cable | un hueco |
| Después de mucho rato | un hueco | un cable |
| Al conectar a $V$ | $V_C = V\,(1 - e^{-t/τ})$ | $I = \dfrac{V}{R}\,(1 - e^{-t/τ})$ |

- En $τ$ se recorre el $63 \%$ de lo que faltaba; en $5\,τ$, el $99 \%$.
- [[tiempo-hasta-un-valor|Cuándo]]: $t = τ \ln \dfrac{x_f - x_0}{x_f - x}$.
- [[energia-al-cargar|Cargar]] cuesta $C\,V^2$: la mitad se pierde.

## Errores típicos

- Usar $τ = \dfrac{R}{L}$ o $τ = R\,L$ con una bobina.
- Creer que en $2\,τ$ se recorre el doble que en $τ$.
- Olvidar que el condensador ya tenía tensión al empezar.
- Usar una resistencia cualquiera, y no la que se ve desde el condensador.
