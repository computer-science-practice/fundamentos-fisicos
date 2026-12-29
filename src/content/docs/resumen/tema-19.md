---
title: 'Tema 19. Reflexión, refracción y fibra óptica'
description: Resumen del tema 19 de Fundamentos Físicos de la Informática para repasar.
sidebar:
  label: '19. Reflexión, refracción y fibra óptica'
  order: 19
---

## Reflexión y refracción

- [[rayo-de-luz|Ángulos]]: siempre desde la normal.
- [[indice-de-refraccion|Índice]]: $n = \dfrac{c}{v}$. Dentro, la longitud de onda es $\dfrac{λ}{n}$; la frecuencia no cambia.
- [[ley-de-la-reflexion|Reflexión]]: $θ_r = θ_i$.
- [[ley-de-snell|Snell]]: $n_1 \operatorname{sen} θ_1 = n_2 \operatorname{sen} θ_2$. A mayor índice, más cerca de la normal.
- [[luz-reflejada|Parte reflejada]] de frente: $\left(\dfrac{n_1 - n_2}{n_1 + n_2}\right)^2$.
- [[reflexion-total|Reflexión total]]: $\operatorname{sen} θ_L = \dfrac{n_2}{n_1}$, solo hacia un índice menor.
- [[dispersion-de-la-luz|Dispersión]]: el índice cambia con el color.

## Fibra

- [[fibra-optica|Fibra]]: un núcleo con un revestimiento de índice menor.
- [[apertura-numerica|Apertura numérica]]: $\operatorname{sen} θ = \sqrt{n_1^2 - n_2^2}$.
- [[atenuacion-de-la-fibra|Atenuación]]: queda $10^{-α\,L/10}$ de la potencia.
- [[modos-de-una-fibra|Modos]]: $Δt = \dfrac{n_1\,L}{c}\left(\dfrac{n_1}{n_2} - 1\right)$ en la multimodo. La monomodo solo tiene uno.

## Errores típicos

- Medir el ángulo desde la superficie.
- Poner los índices al revés en la ley de Snell.
- Buscar reflexión total al entrar en un medio de índice mayor.
- Usar $20 \log_{10}$ en la atenuación: es una potencia, y va con $10$.
