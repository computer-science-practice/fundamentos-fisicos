---
title: 'Tema 12. Inducción: ley de Faraday-Lenz'
description: Resumen del tema 12 de Fundamentos Físicos de la Informática para repasar.
sidebar:
  label: '12. Inducción: ley de Faraday-Lenz'
  order: 12
---

## Inducción

- [[flujo-magnetico|Flujo]]: $Φ = B\,A \cos θ$, en webers, con $θ$ desde el vector superficie.
- [[ley-de-faraday|Faraday]]: $ε = -N\,\dfrac{dΦ}{dt}$. Cuenta lo deprisa que cambia.
- [[ley-de-lenz|Lenz]]: la corriente inducida se opone al **cambio** del flujo.

| Qué cambia | Tensión |
|---|---|
| el campo | $N\,A\,\dfrac{ΔB}{Δt}$ |
| el área, con una [[fem-en-una-barra\|barra]] | $B\,L\,v$ |
| el ángulo, en un [[generador-de-alterna\|generador]] | $N\,B\,A\,ω \operatorname{sen} ω t$ |

- Lo que se empuja es lo que sale como energía eléctrica: $F\,v = I^2\,R$.
- [[corrientes-de-foucault|Foucault]]: remolinos de corriente dentro de un metal. Se cortan con láminas.
- [[campo-electrico-inducido|Un campo magnético que cambia]] crea un campo eléctrico de líneas cerradas.

## Errores típicos

- Creer que un flujo grande da una tensión grande, aunque no cambie.
- Oponerse al campo y no a su **cambio**: si el flujo baja, el inducido ayuda.
- Olvidar multiplicar por las vueltas.
- Usar $f$ en vez de $ω = 2\pi\,f$ en el generador.
