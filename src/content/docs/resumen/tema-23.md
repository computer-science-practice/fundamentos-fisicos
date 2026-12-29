---
title: 'Tema 23. La unión p-n: diodos, LED y fotodiodos'
description: Resumen del tema 23 de Fundamentos Físicos de la Informática para repasar.
sidebar:
  label: '23. La unión p-n: diodos, LED y fotodiodos'
  order: 23
---

## La unión

- [[zona-de-carga|Zona de carga]]: sin portadores; iones negativos en el lado p y positivos en el n. Campo, del n al p. $N_A\,x_p = N_D\,x_n$.
- [[barrera-de-potencial|Barrera]]: $V_{bi} = \dfrac{k_B T}{e} \ln \dfrac{N_A\,N_D}{n_i^2}$, con $\dfrac{k_B T}{e} = 25{,}9\ \text{mV}$.
- [[diodo|Diodo]]: en directa (positivo en p) conduce; en inversa, no.
- [[ecuacion-del-diodo|Ecuación]]: $I = I_S\,(e^{V/V_T} - 1)$. Diez veces más corriente cada $60\ \text{mV}$.

## Circuitos

- [[modelo-del-diodo|Modelo]]: $0{,}7\ \text{V}$ si conduce; circuito abierto si no. Suponer, resolver y comprobar.
- [[rectificador|Rectificador]]: media onda, $V_0 - 0{,}7\ \text{V}$; puente, $V_0 - 1{,}4\ \text{V}$.

## Luz

- [[led|LED]]: $λ \approx \dfrac{1240}{E_g}$ y $V \approx \dfrac{E_g}{e}$.
- [[fotodiodo|Fotodiodo]]: $I_L = η\,e\,\dfrac{P}{h\,f}$, en inversa.
- [[celula-solar|Célula solar]]: $I = I_L - I_S\,(e^{V/V_T} - 1)$. La potencia es máxima entre el cortocircuito y el circuito abierto.

## Errores típicos

- Poner iones positivos en el lado p.
- Olvidar la resistencia que limita la corriente de un LED.
- Quedarse con una corriente negativa en un diodo que se suponía en directa.
- Restar un solo diodo en un puente.
