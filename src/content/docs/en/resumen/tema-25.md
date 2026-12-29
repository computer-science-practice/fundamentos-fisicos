---
title: 'Topic 25. From transistors to logic gates and memories'
description: Summary of Physics for Computing topic 25 for revision.
sidebar:
  label: '25. From transistors to logic gates and memories'
  order: 25
---

## Gates

- [[niveles-logicos|Logic levels]]: close to $0\ \text{V}$, a 0; close to $V_{DD}$, a 1. Each gate cleans up noise.
- [[inversor-cmos|Inverter]]: p-channel on top and n-channel at the bottom. Still, it uses nothing.
- [[puertas-cmos|NAND]]: series at the bottom, parallel on top. NOR, the other way round. They all invert.
- [[retardo-de-una-puerta|Delay]]: $t \approx 0{,}69\,R_{on}\,C$.

## Memories

- [[celula-sram|SRAM]]: two inverters in a loop, six transistors. Fast; lost with no power.
- [[celula-dram|DRAM]]: one transistor and one capacitor. It must be refreshed.
- [[memoria-flash|Flash]]: charge on a floating gate, $ΔV_T = \dfrac{Q}{C}$. It is kept with no power.

## Typical mistakes

- Putting the p-channel transistors of a NAND in series.
- Believing that an AND can be made directly with four transistors.
- Thinking that reading a DRAM changes nothing.
- Believing that the charge of a flash memory leaves through the gate on switching off.
