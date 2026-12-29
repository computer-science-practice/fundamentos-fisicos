# Physics for Computing

The Physics for Computing course of **Computer Science Practice**, a project with study material for
the Computer Engineering degree. It explains the physics inside a computer, from electric charge to
transistors. The content follows the curricula of Spanish universities.

Website: https://computer-science-practice.github.io/fundamentos-fisicos/en/

## Content

| Section | What it includes |
|---|---|
| Lessons | A full explanation of each topic, with drawings and examples solved step by step. |
| Concepts | One card per law, quantity or method. |
| Summary | A condensed version of each topic, for revision. |
| Exercises | 100 per topic (60 in three of them), at three levels, with hints and instant marking, and an exam per topic. You write quantities with their unit and solve circuits from a drawing. |
| Quick practice | Random exercises one at a time, from the topics and levels you choose. |
| Final exam | Ten random questions from the topics you choose. |
| Constants and units | Constants, prefixes, units, materials and circuit symbols. |
| Resources | Videos, open books and external tools. |
| References | Where the material comes from, with the subject's bibliography. |

Everything is available in Spanish and English. Spanish is the reference version.

## Syllabus

Twenty-five topics in seven blocks:

**Tools**

1. [Quantities, units and vectors](https://computer-science-practice.github.io/fundamentos-fisicos/en/temario/tema-1/)

**Electricity**

2. [Charge, force and electric field](https://computer-science-practice.github.io/fundamentos-fisicos/en/temario/tema-2/)
3. [Flux and Gauss's law](https://computer-science-practice.github.io/fundamentos-fisicos/en/temario/tema-3/)
4. [Electric energy and potential](https://computer-science-practice.github.io/fundamentos-fisicos/en/temario/tema-4/)
5. [Conductors, dielectrics and capacitors](https://computer-science-practice.github.io/fundamentos-fisicos/en/temario/tema-5/)

**Direct current circuits**

6. [Current, resistance, Ohm's law and power](https://computer-science-practice.github.io/fundamentos-fisicos/en/temario/tema-6/)
7. [Kirchhoff's laws and combining resistors](https://computer-science-practice.github.io/fundamentos-fisicos/en/temario/tema-7/)
8. [Meshes and nodes](https://computer-science-practice.github.io/fundamentos-fisicos/en/temario/tema-8/)
9. [Superposition, Thévenin and Norton](https://computer-science-practice.github.io/fundamentos-fisicos/en/temario/tema-9/)

**Magnetism**

10. [Magnetic field and magnetic force](https://computer-science-practice.github.io/fundamentos-fisicos/en/temario/tema-10/)
11. [The field created by a current: Ampère's law](https://computer-science-practice.github.io/fundamentos-fisicos/en/temario/tema-11/)
12. [Induction: the Faraday-Lenz law](https://computer-science-practice.github.io/fundamentos-fisicos/en/temario/tema-12/)
13. [Inductors, transformers and magnetic materials](https://computer-science-practice.github.io/fundamentos-fisicos/en/temario/tema-13/)

**Circuits that change over time**

14. [Charging and discharging: RC and RL](https://computer-science-practice.github.io/fundamentos-fisicos/en/temario/tema-14/)
15. [Oscillations: LC and RLC](https://computer-science-practice.github.io/fundamentos-fisicos/en/temario/tema-15/)
16. [Alternating current and impedance](https://computer-science-practice.github.io/fundamentos-fisicos/en/temario/tema-16/)
17. [Power, resonance and filters](https://computer-science-practice.github.io/fundamentos-fisicos/en/temario/tema-17/)

**Waves and light**

18. [Waves and the electromagnetic spectrum](https://computer-science-practice.github.io/fundamentos-fisicos/en/temario/tema-18/)
19. [Reflection, refraction and optical fibre](https://computer-science-practice.github.io/fundamentos-fisicos/en/temario/tema-19/)
20. [Interference and diffraction](https://computer-science-practice.github.io/fundamentos-fisicos/en/temario/tema-20/)
21. [Photons, light emission and lasers](https://computer-science-practice.github.io/fundamentos-fisicos/en/temario/tema-21/)

**Semiconductors**

22. [Semiconductors: bands and doping](https://computer-science-practice.github.io/fundamentos-fisicos/en/temario/tema-22/)
23. [The p-n junction: diodes, LEDs and photodiodes](https://computer-science-practice.github.io/fundamentos-fisicos/en/temario/tema-23/)
24. [The MOSFET transistor](https://computer-science-practice.github.io/fundamentos-fisicos/en/temario/tema-24/)
25. [From transistors to logic gates and memories](https://computer-science-practice.github.io/fundamentos-fisicos/en/temario/tema-25/)

## Structure

```
src/content/docs/        ← pages in Spanish
src/content/docs/en/     ← the same pages in English
src/content/conceptos/   ← concept cards (one YAML file each, in both languages)
src/content/ejercicios/  ← exercises (one YAML file each, in both languages)
src/content/diagramas/   ← figures of the lessons
astro.config.mjs         ← course configuration
```

Formulas are written in LaTeX between dollar signs (`$V = R\,I$`), and circuits, fields, light rays
and devices are drawn at build time, from the files in `src/content/diagramas/` and from the
exercises. The shared configuration, header, footer and deployment come from the shared
[toolkit](https://github.com/computer-science-practice/toolkit) repository.

## Deployment

Changes go in through pull requests: `main` is protected and only what passes the tests, the build
and the site checks, which run automatically on every pull request, can be merged. Every merge into
`main` publishes the site to GitHub Pages automatically.

## Licence

- **Content** (everything in `src/content/`: lessons, concepts, summaries, exercises and
  exams): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en)
  ([legal code](LICENSE-CONTENT)). You may share and adapt it with credit to Computer Science
  Practice, for non-commercial purposes and under the same licence.
- **Code** (everything else): [MIT licence](LICENSE).
