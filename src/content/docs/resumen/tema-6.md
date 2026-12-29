---
title: 'Tema 6. Corriente, resistencia, ley de Ohm y potencia'
description: Resumen del tema 6 de Fundamentos Físicos de la Informática para repasar.
sidebar:
  label: '6. Corriente, resistencia, ley de Ohm y potencia'
  order: 6
---

## Corriente y resistencia

| | Fórmula | Unidad |
|---|---|---|
| [[corriente-electrica\|Corriente]] | $I = \dfrac{ΔQ}{Δt}$ | $1\ \text{A} = 1\ \text{C}/\text{s}$ |
| [[velocidad-de-deriva\|Deriva]] | $I = n\,e\,v\,S$ | |
| [[resistencia\|Resistencia]] | $R = \dfrac{V}{I}$ | $1\ \Omega  = 1\ \text{V}/\text{A}$ |
| [[resistividad\|De un cable]] | $R = ρ\,\dfrac{L}{S}$ | $ρ$ en `Ω·m` |
| [[resistividad\|Con la temperatura]] | $R = R_0\,(1 + α\,ΔT)$ | |

- [[ley-de-ohm|Ley de Ohm]]: $V = I\,R$, si $R$ no cambia.
- La corriente va del $+$ al $-$ por fuera de la pila; los electrones, al revés.
- [[cortocircuito-y-circuito-abierto|Abierto]]: $I = 0$. [[cortocircuito-y-circuito-abierto|Cortocircuito]]: $V = 0$.
- [[simbolos-de-un-circuito|Amperímetro]], en medio del camino; voltímetro, entre dos puntos.

## Potencia y energía

- [[potencia-electrica|Potencia]]: $P = V\,I$. En una resistencia, [[efecto-joule|en calor]]: $P = I^2 R = \dfrac{V^2}{R}$.
- [[energia-electrica-consumida|Energía]]: $E = P\,t$; $1\ \text{kWh} = 3{,}6 \cdot 10^6\ \text{J}$.
- [[resistencia-interna|Pila de verdad]]: $V = ε - I\,r$.

## Errores típicos

- Creer que la corriente se gasta por el camino.
- Usar el diámetro en vez de la sección, o pasar mal los `mm²`: $1\ \text{mm}^2 = 10^{-6}\ \text{m}^2$.
- Decir "más resistencia, más calor" sin mirar si lo que no cambia es la corriente o la tensión.
- Tomar los `mAh` por energía.
