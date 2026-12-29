---
title: 'Topic 12. Induction: the Faraday-Lenz law'
description: Summary of Physics for Computing topic 12 for revision.
sidebar:
  label: '12. Induction: the Faraday-Lenz law'
  order: 12
---

## Induction

- [[flujo-magnetico|Flux]]: $Φ = B\,A \cos θ$, in webers, with $θ$ from the area vector.
- [[ley-de-faraday|Faraday]]: $ε = -N\,\dfrac{dΦ}{dt}$. How fast it changes is what counts.
- [[ley-de-lenz|Lenz]]: the induced current opposes the **change** in the flux.

| What changes | Voltage |
|---|---|
| the field | $N\,A\,\dfrac{ΔB}{Δt}$ |
| the area, with a [[fem-en-una-barra\|bar]] | $B\,L\,v$ |
| the angle, in a [[generador-de-alterna\|generator]] | $N\,B\,A\,ω \operatorname{sen} ω t$ |

- What you push is what comes out as electric energy: $F\,v = I^2\,R$.
- [[corrientes-de-foucault|Eddy currents]]: swirls of current inside a metal. Thin sheets cut them.
- [[campo-electrico-inducido|A magnetic field that changes]] creates an electric field with closed lines.

## Typical mistakes

- Believing that a large flux gives a large voltage, even if it does not change.
- Opposing the field and not its **change**: if the flux falls, the induced one helps.
- Forgetting to multiply by the turns.
- Using $f$ instead of $ω = 2\pi\,f$ in the generator.
