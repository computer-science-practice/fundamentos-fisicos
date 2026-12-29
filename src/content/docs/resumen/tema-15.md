---
title: 'Tema 15. Oscilaciones: LC y RLC'
description: Resumen del tema 15 de Fundamentos Físicos de la Informática para repasar.
sidebar:
  label: '15. Oscilaciones: LC y RLC'
  order: 15
---

## Oscilaciones

- [[oscilacion|Oscilación]]: amplitud, periodo $T$, frecuencia $f = \dfrac{1}{T}$ y $ω = 2\pi\,f$.
- [[circuito-lc|Circuito LC]]: $V = V_0 \cos ω_0 t$. La corriente es máxima cuando la tensión es cero.
- [[frecuencia-propia|Frecuencia propia]]: $ω_0 = \dfrac{1}{\sqrt{L\,C}}$. No depende de la carga inicial.
- [[energia-en-un-lc|Energía]]: $\dfrac{1}{2}\,C\,V^2 + \dfrac{1}{2}\,L\,I^2$ no cambia.

## Con resistencia

- [[amortiguamiento|Amortiguamiento]]: $α = \dfrac{R}{2\,L}$; la amplitud baja con $e^{-α t}$, y $ω_d = \sqrt{ω_0^2 - α^2}$.
- [[tres-regimenes|Resistencia crítica]]: $R_c = 2\,\sqrt{\dfrac{L}{C}}$. Con menos, oscila; con más, llega despacio.

## Errores típicos

- Confundir $f_0$ con $ω_0$: hay un $2\pi$ entre las dos.
- Creer que $f_0$ se dobla al dividir $C$ entre dos: hay una raíz.
- Creer que la tensión y la corriente son máximas a la vez.
- Usar $\dfrac{R}{L}$ en vez de $\dfrac{R}{2\,L}$ para la amplitud.
