---
title: 'Tema 17. Potencia, resonancia y filtros'
description: Resumen del tema 17 de Fundamentos Físicos de la Informática para repasar.
sidebar:
  label: '17. Potencia, resonancia y filtros'
  order: 17
---

## Potencia

- [[valor-eficaz|Valor eficaz]]: la amplitud entre $\sqrt{2}$. Es lo que marcan los polímetros y los enchufes.
- [[potencia-media|Potencia media]]: $P = V_{ef}\,I_{ef} \cos φ = R\,I_{ef}^2$. Bobinas y condensadores no gastan.
- [[factor-de-potencia|Factor de potencia]]: $\cos φ = \dfrac{P}{S}$, con $S = V_{ef}\,I_{ef}$. Se corrige con un condensador en paralelo.

## Resonancia

- [[resonancia|Resonancia]]: $X_L = X_C$ en $f_0 = \dfrac{1}{2\pi\sqrt{L\,C}}$. La impedancia es $R$ y la corriente, máxima.
- [[factor-de-calidad|Factor de calidad]]: $Q = \dfrac{ω_0\,L}{R}$. Ancho de banda, $\dfrac{f_0}{Q}$; tensión en el condensador, $Q$ veces la de la fuente.

## Filtros

| [[filtro\|Filtro]] RC | Salida en | Pasan |
|---|---|---|
| paso bajo | el condensador | las frecuencias menores que $f_c$ |
| paso alto | la resistencia | las mayores que $f_c$ |

- [[frecuencia-de-corte|Frecuencia de corte]]: $f_c = \dfrac{1}{2\pi\,R\,C}$, donde la ganancia es $0{,}707$.
- [[decibelio|Decibelios]]: $20 \log_{10} G$. En el corte, $-3$ dB; una décima parte, $-20$ dB.

## Errores típicos

- Mezclar amplitudes con valores eficaces.
- Calcular $P = V_{ef}\,I_{ef}$ olvidando el $\cos φ$.
- Creer que ninguna pieza puede tener más tensión que la fuente.
- Pensar que un filtro corta de golpe: baja poco a poco.
