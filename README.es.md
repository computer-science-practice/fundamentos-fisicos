# Fundamentos Físicos de la Informática

Asignatura de Fundamentos Físicos de la Informática de **Computer Science Practice**, un proyecto
con material de refuerzo para el Grado en Ingeniería Informática. Explica la física que hay dentro
de un ordenador, de la carga eléctrica a los transistores. El contenido sigue los planes de estudio
de las universidades españolas.

Web: https://computer-science-practice.github.io/fundamentos-fisicos/

## Contenido

| Sección | Qué incluye |
|---|---|
| Temario | Explicación completa de cada tema, con dibujos y ejemplos resueltos paso a paso. |
| Conceptos | Una ficha por ley, magnitud o método. |
| Resumen | Versión condensada de cada tema, para repasar. |
| Ejercicios | 100 por tema (60 en tres de ellos), de tres niveles, con pistas y corrección al momento, y un examen por tema. Se escriben cantidades con su unidad y se resuelven circuitos dibujados. |
| Práctica rápida | Ejercicios al azar de uno en uno, de los temas y niveles que elijas. |
| Examen final | Diez preguntas al azar de los temas que elijas. |
| Constantes y unidades | Constantes, prefijos, unidades, materiales y símbolos de los circuitos. |
| Recursos | Vídeos, libros abiertos y herramientas externas. |
| Referencias | De dónde sale el material, con la bibliografía de la asignatura. |

Todo está en español y en inglés. El español es la versión de referencia.

## Temario

Veinticinco temas en siete bloques:

**Herramientas**

1. [Magnitudes, unidades y vectores](https://computer-science-practice.github.io/fundamentos-fisicos/temario/tema-1/)

**Electricidad**

2. [Carga, fuerza y campo eléctrico](https://computer-science-practice.github.io/fundamentos-fisicos/temario/tema-2/)
3. [Flujo y ley de Gauss](https://computer-science-practice.github.io/fundamentos-fisicos/temario/tema-3/)
4. [Energía y potencial eléctrico](https://computer-science-practice.github.io/fundamentos-fisicos/temario/tema-4/)
5. [Conductores, dieléctricos y condensadores](https://computer-science-practice.github.io/fundamentos-fisicos/temario/tema-5/)

**Circuitos de corriente continua**

6. [Corriente, resistencia, ley de Ohm y potencia](https://computer-science-practice.github.io/fundamentos-fisicos/temario/tema-6/)
7. [Leyes de Kirchhoff y asociación de resistencias](https://computer-science-practice.github.io/fundamentos-fisicos/temario/tema-7/)
8. [Mallas y nudos](https://computer-science-practice.github.io/fundamentos-fisicos/temario/tema-8/)
9. [Superposición, Thévenin y Norton](https://computer-science-practice.github.io/fundamentos-fisicos/temario/tema-9/)

**Magnetismo**

10. [Campo magnético y fuerza magnética](https://computer-science-practice.github.io/fundamentos-fisicos/temario/tema-10/)
11. [El campo que crea una corriente: ley de Ampère](https://computer-science-practice.github.io/fundamentos-fisicos/temario/tema-11/)
12. [Inducción: ley de Faraday-Lenz](https://computer-science-practice.github.io/fundamentos-fisicos/temario/tema-12/)
13. [Bobinas, transformadores y materiales magnéticos](https://computer-science-practice.github.io/fundamentos-fisicos/temario/tema-13/)

**Circuitos que cambian con el tiempo**

14. [Carga y descarga: RC y RL](https://computer-science-practice.github.io/fundamentos-fisicos/temario/tema-14/)
15. [Oscilaciones: LC y RLC](https://computer-science-practice.github.io/fundamentos-fisicos/temario/tema-15/)
16. [Corriente alterna e impedancia](https://computer-science-practice.github.io/fundamentos-fisicos/temario/tema-16/)
17. [Potencia, resonancia y filtros](https://computer-science-practice.github.io/fundamentos-fisicos/temario/tema-17/)

**Ondas y luz**

18. [Ondas y espectro electromagnético](https://computer-science-practice.github.io/fundamentos-fisicos/temario/tema-18/)
19. [Reflexión, refracción y fibra óptica](https://computer-science-practice.github.io/fundamentos-fisicos/temario/tema-19/)
20. [Interferencia y difracción](https://computer-science-practice.github.io/fundamentos-fisicos/temario/tema-20/)
21. [Fotones, emisión de luz y láser](https://computer-science-practice.github.io/fundamentos-fisicos/temario/tema-21/)

**Semiconductores**

22. [Semiconductores: bandas y dopaje](https://computer-science-practice.github.io/fundamentos-fisicos/temario/tema-22/)
23. [La unión p-n: diodos, LED y fotodiodos](https://computer-science-practice.github.io/fundamentos-fisicos/temario/tema-23/)
24. [El transistor MOSFET](https://computer-science-practice.github.io/fundamentos-fisicos/temario/tema-24/)
25. [De los transistores a las puertas lógicas y las memorias](https://computer-science-practice.github.io/fundamentos-fisicos/temario/tema-25/)

## Estructura

```
src/content/docs/        ← páginas en español
src/content/docs/en/     ← las mismas páginas en inglés
src/content/conceptos/   ← fichas de concepto (una por archivo YAML, en los dos idiomas)
src/content/ejercicios/  ← ejercicios (uno por archivo YAML, en los dos idiomas)
src/content/diagramas/   ← figuras del temario
astro.config.mjs         ← configuración de la asignatura
```

Las fórmulas se escriben en LaTeX entre dólares (`$V = R\,I$`), y los circuitos, los campos, los
rayos de luz y los dispositivos se dibujan al compilar, a partir de los archivos de
`src/content/diagramas/` y de los ejercicios. La configuración común, el encabezado, el pie y el
despliegue vienen del repositorio compartido
[toolkit](https://github.com/computer-science-practice/toolkit).

## Despliegue

Los cambios entran por pull request: `main` está protegida y solo se une lo que pasa las pruebas,
la compilación y las comprobaciones de la web, que se lanzan solas en cada pull request. Cada unión a
`main` publica la web en GitHub Pages automáticamente.

## Licencia

- **Contenido** (todo lo que hay en `src/content/`: temario, conceptos, resúmenes, ejercicios y
  exámenes): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es)
  ([texto legal](LICENSE-CONTENT)). Puedes compartirlo y adaptarlo citando a Computer Science
  Practice, sin fines comerciales y con la misma licencia.
- **Código** (el resto): [licencia MIT](LICENSE).
