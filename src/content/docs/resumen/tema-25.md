---
title: 'Tema 25. De los transistores a las puertas lógicas y las memorias'
description: Resumen del tema 25 de Fundamentos Físicos de la Informática para repasar.
sidebar:
  label: '25. De los transistores a las puertas lógicas y las memorias'
  order: 25
---

## Puertas

- [[niveles-logicos|Niveles lógicos]]: cerca de $0\ \text{V}$, un 0; cerca de $V_{DD}$, un 1. Cada puerta limpia el ruido.
- [[inversor-cmos|Inversor]]: canal p arriba y canal n abajo. Quieto, no gasta.
- [[puertas-cmos|NAND]]: abajo en serie, arriba en paralelo. NOR, al revés. Todas invierten.
- [[retardo-de-una-puerta|Retardo]]: $t \approx 0{,}69\,R_{on}\,C$.

## Memorias

- [[celula-sram|SRAM]]: dos inversores en círculo, seis transistores. Rápida; se pierde sin alimentación.
- [[celula-dram|DRAM]]: un transistor y un condensador. Hay que refrescarla.
- [[memoria-flash|Flash]]: carga en una puerta flotante, $ΔV_T = \dfrac{Q}{C}$. Se conserva sin alimentación.

## Errores típicos

- Poner los transistores de canal p en serie en una NAND.
- Creer que una AND sale directamente con cuatro transistores.
- Pensar que leer una DRAM no cambia nada.
- Creer que la carga de una memoria flash sale por la puerta al apagar.
