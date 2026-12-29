---
title: 'Tema 8. Mallas y nudos'
description: Resumen del tema 8 de Fundamentos Físicos de la Informática para repasar.
sidebar:
  label: '8. Mallas y nudos'
  order: 8
---

## Los dos métodos

| | [[metodo-de-mallas\|Mallas]] | [[metodo-de-nudos\|Nudos]] |
|---|---|---|
| Incógnitas | una corriente por malla | un potencial por nudo |
| Ley que se escribe | [[ley-de-mallas\|la de mallas]] | [[ley-de-nudos\|la de nudos]] |
| Número de ecuaciones | las mallas | los nudos menos uno |
| Se ahorra una con | una fuente de corriente en una sola malla | una pila entre un nudo y tierra |

- En una resistencia de dos mallas cuenta la diferencia: $R\,(I_a - I_b)$.
- [[sistema-de-las-mallas|Sistema de las mallas]]: en la diagonal, la suma de cada malla; fuera, menos lo compartido.
- Corriente entre dos nudos: $I_{A \to B} = \dfrac{V_A - V_B}{R}$, con la [[nudo-de-referencia|tierra]] a $0\ \text{V}$.
- [[fuente-de-corriente|Fuente de corriente]]: fija la corriente; su tensión sale del circuito.
- [[mallas-o-nudos|Elige]] el que dé menos ecuaciones, y [[comprobar-con-potencias|comprueba]] con las potencias.

## Errores típicos

- Tomar la corriente de malla como la de una rama compartida.
- Escribir en un nudo unas corrientes que entran y otras que salen con el mismo signo.
- Dar por hecho que una fuente de corriente tiene $0\ \text{V}$.
- Dar por hecho que toda pila da energía: puede estar cargándose.
