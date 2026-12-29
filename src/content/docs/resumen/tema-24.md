---
title: 'Tema 24. El transistor MOSFET'
description: Resumen del tema 24 de Fundamentos Físicos de la Informática para repasar.
sidebar:
  label: '24. El transistor MOSFET'
  order: 24
---

## El transistor

- [[mosfet|MOSFET]]: fuente, drenador y puerta. La puerta está aislada: es un condensador.
- [[tension-umbral|Tensión umbral]]: con $V_{GS} > V_T$ se forma el canal y conduce.
- [[mosfet-de-canal-p|Canal p]]: al revés; conduce con la puerta baja.

## La corriente

- [[corriente-de-un-mosfet|Zona óhmica]]: $I = k \left((V_{GS} - V_T)\,V_{DS} - \dfrac{V_{DS}^2}{2}\right)$.
- [[corriente-de-un-mosfet|Saturación]], con $V_{DS} \geq V_{GS} - V_T$: $I = \dfrac{k}{2}\,(V_{GS} - V_T)^2$.
- [[transistor-como-interruptor|Interruptor]]: cortado, abierto; cerrado, $R_{on} \approx \dfrac{1}{k\,(V_{GS} - V_T)}$.
- [[potencia-de-conmutacion|Conmutación]]: $P = C\,V^2\,f$.

## Errores típicos

- Creer que por la puerta pasa corriente continua.
- Usar la fórmula de saturación sin comprobar $V_{DS} \geq V_{GS} - V_T$.
- Olvidar restar $V_T$.
- Confundir la "saturación", en la que la corriente no sube, con el interruptor cerrado, que es la zona óhmica.
