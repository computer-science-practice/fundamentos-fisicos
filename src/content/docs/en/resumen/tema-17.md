---
title: 'Topic 17. Power, resonance and filters'
description: Summary of Physics for Computing topic 17 for revision.
sidebar:
  label: '17. Power, resonance and filters'
  order: 17
---

## Power

- [[valor-eficaz|RMS value]]: the amplitude over $\sqrt{2}$. It is what multimeters and sockets show.
- [[potencia-media|Average power]]: $P = V_{ef}\,I_{ef} \cos φ = R\,I_{ef}^2$. Coils and capacitors use nothing up.
- [[factor-de-potencia|Power factor]]: $\cos φ = \dfrac{P}{S}$, with $S = V_{ef}\,I_{ef}$. It is corrected with a capacitor in parallel.

## Resonance

- [[resonancia|Resonance]]: $X_L = X_C$ at $f_0 = \dfrac{1}{2\pi\sqrt{L\,C}}$. The impedance is $R$ and the current, largest.
- [[factor-de-calidad|Quality factor]]: $Q = \dfrac{ω_0\,L}{R}$. Bandwidth, $\dfrac{f_0}{Q}$; voltage across the capacitor, $Q$ times that of the source.

## Filters

| RC [[filtro\|filter]] | Output across | Goes through |
|---|---|---|
| low-pass | the capacitor | frequencies below $f_c$ |
| high-pass | the resistor | those above $f_c$ |

- [[frecuencia-de-corte|Cutoff frequency]]: $f_c = \dfrac{1}{2\pi\,R\,C}$, where the gain is $0{,}707$.
- [[decibelio|Decibels]]: $20 \log_{10} G$. At the cutoff, $-3$ dB; a tenth, $-20$ dB.

## Typical mistakes

- Mixing amplitudes with RMS values.
- Working out $P = V_{ef}\,I_{ef}$ and forgetting $\cos φ$.
- Believing that no component can have more voltage than the source.
- Thinking that a filter cuts all at once: it falls little by little.
