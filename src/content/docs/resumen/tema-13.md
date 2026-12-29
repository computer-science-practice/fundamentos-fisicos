---
title: 'Tema 13. Bobinas, transformadores y materiales magnéticos'
description: Resumen del tema 13 de Fundamentos Físicos de la Informática para repasar.
sidebar:
  label: '13. Bobinas, transformadores y materiales magnéticos'
  order: 13
---

## Bobinas

- [[autoinduccion|Autoinducción]]: $V_L = L\,\dfrac{dI}{dt}$, en contra del cambio. Con corriente constante, un cable. La corriente no da saltos.
- [[inductancia-de-un-solenoide|Solenoide]]: $L = \dfrac{μ_0\,N^2\,A}{l}$, en henrios.
- [[energia-de-una-bobina|Energía]]: $U = \dfrac{1}{2}\,L\,I^2$, en el campo magnético.
- [[inductancia-mutua|Inductancia mutua]]: $|ε_2| = M\,\dfrac{|ΔI_1|}{Δt}$.

## Transformador

| | Relación |
|---|---|
| [[transformador\|Tensiones]] | $\dfrac{V_1}{V_2} = \dfrac{N_1}{N_2}$ |
| [[corrientes-de-un-transformador\|Corrientes]] | $\dfrac{I_1}{I_2} = \dfrac{N_2}{N_1}$ |
| Potencia, si es ideal | $V_1\,I_1 = V_2\,I_2$ |

Solo con tensiones que cambian. Más tensión es menos corriente y menos pérdidas en la línea.

## Materiales

- [[materiales-magneticos|Permeabilidad relativa]]: multiplica el campo y la inductancia. Diamagnético, un poco menos de $1$; paramagnético, un poco más; ferromagnético, miles.
- [[histeresis|Histéresis]]: el hierro recuerda. Blando para transformadores, duro para imanes y datos.

## Errores típicos

- Creer que una bobina con mucha corriente tiene mucha tensión: cuenta lo que **cambia**.
- Olvidar el cuadrado de las vueltas en la inductancia.
- Conectar un transformador a una tensión continua.
- Creer que subir la tensión da más potencia: la corriente baja lo mismo.
