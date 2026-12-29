---
title: 'Topic 23. The p-n junction: diodes, LEDs and photodiodes'
description: Summary of Physics for Computing topic 23 for revision.
sidebar:
  label: '23. The p-n junction: diodes, LEDs and photodiodes'
  order: 23
---

## The junction

- [[zona-de-carga|Depletion region]]: no carriers; negative ions on the p side and positive ones on the n side. Field, from n to p. $N_A\,x_p = N_D\,x_n$.
- [[barrera-de-potencial|Barrier]]: $V_{bi} = \dfrac{k_B T}{e} \ln \dfrac{N_A\,N_D}{n_i^2}$, with $\dfrac{k_B T}{e} = 25{,}9\ \text{mV}$.
- [[diodo|Diode]]: forward biased (positive on p) it conducts; reverse biased, it does not.
- [[ecuacion-del-diodo|Equation]]: $I = I_S\,(e^{V/V_T} - 1)$. Ten times more current every $60\ \text{mV}$.

## Circuits

- [[modelo-del-diodo|Model]]: $0{,}7\ \text{V}$ if it conducts; open circuit if not. Assume, solve and check.
- [[rectificador|Rectifier]]: half-wave, $V_0 - 0{,}7\ \text{V}$; bridge, $V_0 - 1{,}4\ \text{V}$.

## Light

- [[led|LED]]: $λ \approx \dfrac{1240}{E_g}$ and $V \approx \dfrac{E_g}{e}$.
- [[fotodiodo|Photodiode]]: $I_L = η\,e\,\dfrac{P}{h\,f}$, in reverse.
- [[celula-solar|Solar cell]]: $I = I_L - I_S\,(e^{V/V_T} - 1)$. Power is largest between short circuit and open circuit.

## Typical mistakes

- Putting positive ions on the p side.
- Forgetting the resistor that limits the current of an LED.
- Accepting a negative current in a diode assumed to be forward biased.
- Subtracting just one diode in a bridge.
