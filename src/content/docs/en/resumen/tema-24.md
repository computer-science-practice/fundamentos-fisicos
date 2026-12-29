---
title: 'Topic 24. The MOSFET transistor'
description: Summary of Physics for Computing topic 24 for revision.
sidebar:
  label: '24. The MOSFET transistor'
  order: 24
---

## The transistor

- [[mosfet|MOSFET]]: source, drain and gate. The gate is insulated: it is a capacitor.
- [[tension-umbral|Threshold voltage]]: with $V_{GS} > V_T$ the channel forms and it conducts.
- [[mosfet-de-canal-p|P-channel]]: the other way round; it conducts with the gate low.

## The current

- [[corriente-de-un-mosfet|Ohmic region]]: $I = k \left((V_{GS} - V_T)\,V_{DS} - \dfrac{V_{DS}^2}{2}\right)$.
- [[corriente-de-un-mosfet|Saturation]], with $V_{DS} \geq V_{GS} - V_T$: $I = \dfrac{k}{2}\,(V_{GS} - V_T)^2$.
- [[transistor-como-interruptor|Switch]]: off, open; closed, $R_{on} \approx \dfrac{1}{k\,(V_{GS} - V_T)}$.
- [[potencia-de-conmutacion|Switching]]: $P = C\,V^2\,f$.

## Typical mistakes

- Believing that direct current flows through the gate.
- Using the saturation formula without checking $V_{DS} \geq V_{GS} - V_T$.
- Forgetting to subtract $V_T$.
- Mixing up "saturation", where the current no longer rises, with the closed switch, which is the ohmic region.
