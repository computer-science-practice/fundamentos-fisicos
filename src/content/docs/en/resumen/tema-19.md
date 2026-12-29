---
title: 'Topic 19. Reflection, refraction and optical fibre'
description: Summary of Physics for Computing topic 19 for revision.
sidebar:
  label: '19. Reflection, refraction and optical fibre'
  order: 19
---

## Reflection and refraction

- [[rayo-de-luz|Angles]]: always from the normal.
- [[indice-de-refraccion|Index]]: $n = \dfrac{c}{v}$. Inside, the wavelength is $\dfrac{λ}{n}$; the frequency does not change.
- [[ley-de-la-reflexion|Reflection]]: $θ_r = θ_i$.
- [[ley-de-snell|Snell]]: $n_1 \operatorname{sen} θ_1 = n_2 \operatorname{sen} θ_2$. The higher the index, the closer to the normal.
- [[luz-reflejada|Reflected part]] head-on: $\left(\dfrac{n_1 - n_2}{n_1 + n_2}\right)^2$.
- [[reflexion-total|Total internal reflection]]: $\operatorname{sen} θ_L = \dfrac{n_2}{n_1}$, only towards a lower index.
- [[dispersion-de-la-luz|Dispersion]]: the index changes with the colour.

## Fibre

- [[fibra-optica|Fibre]]: a core with a cladding of lower index.
- [[apertura-numerica|Numerical aperture]]: $\operatorname{sen} θ = \sqrt{n_1^2 - n_2^2}$.
- [[atenuacion-de-la-fibra|Attenuation]]: $10^{-α\,L/10}$ of the power is left.
- [[modos-de-una-fibra|Modes]]: $Δt = \dfrac{n_1\,L}{c}\left(\dfrac{n_1}{n_2} - 1\right)$ in a multimode fibre. A single-mode one has just one.

## Typical mistakes

- Measuring the angle from the surface.
- Swapping the indices in Snell's law.
- Looking for total internal reflection on entering a medium of higher index.
- Using $20 \log_{10}$ in the attenuation: it is a power, and goes with $10$.
