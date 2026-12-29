---
title: 'Topic 13. Inductors, transformers and magnetic materials'
description: Summary of Physics for Computing topic 13 for revision.
sidebar:
  label: '13. Inductors, transformers and magnetic materials'
  order: 13
---

## Coils

- [[autoinduccion|Self-induction]]: $V_L = L\,\dfrac{dI}{dt}$, against the change. With a constant current, a wire. The current does not jump.
- [[inductancia-de-un-solenoide|Solenoid]]: $L = \dfrac{μ_0\,N^2\,A}{l}$, in henries.
- [[energia-de-una-bobina|Energy]]: $U = \dfrac{1}{2}\,L\,I^2$, in the magnetic field.
- [[inductancia-mutua|Mutual inductance]]: $|ε_2| = M\,\dfrac{|ΔI_1|}{Δt}$.

## Transformer

| | Relation |
|---|---|
| [[transformador\|Voltages]] | $\dfrac{V_1}{V_2} = \dfrac{N_1}{N_2}$ |
| [[corrientes-de-un-transformador\|Currents]] | $\dfrac{I_1}{I_2} = \dfrac{N_2}{N_1}$ |
| Power, if ideal | $V_1\,I_1 = V_2\,I_2$ |

Only with voltages that change. More voltage is less current and less loss in the line.

## Materials

- [[materiales-magneticos|Relative permeability]]: it multiplies the field and the inductance. Diamagnetic, slightly less than $1$; paramagnetic, slightly more; ferromagnetic, thousands.
- [[histeresis|Hysteresis]]: iron remembers. Soft for transformers, hard for magnets and data.

## Typical mistakes

- Believing that a coil with a lot of current has a lot of voltage: what counts is how it **changes**.
- Forgetting the square of the turns in the inductance.
- Connecting a transformer to a direct voltage.
- Believing that raising the voltage gives more power: the current falls by the same factor.
