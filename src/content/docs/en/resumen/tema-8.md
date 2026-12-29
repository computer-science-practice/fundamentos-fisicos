---
title: 'Topic 8. Meshes and nodes'
description: Summary of Physics for Computing topic 8 for revision.
sidebar:
  label: '8. Meshes and nodes'
  order: 8
---

## The two methods

| | [[metodo-de-mallas\|Meshes]] | [[metodo-de-nudos\|Nodes]] |
|---|---|---|
| Unknowns | one current per mesh | one potential per node |
| Law that is written | [[ley-de-mallas\|the voltage law]] | [[ley-de-nudos\|the current law]] |
| Number of equations | the meshes | the nodes minus one |
| One is saved with | a current source in a single mesh | a battery between a node and ground |

- In a resistor of two meshes the difference counts: $R\,(I_a - I_b)$.
- [[sistema-de-las-mallas|System of the meshes]]: on the diagonal, the sum of each mesh; off it, minus what is shared.
- Current between two nodes: $I_{A \to B} = \dfrac{V_A - V_B}{R}$, with the [[nudo-de-referencia|ground]] at $0\ \text{V}$.
- [[fuente-de-corriente|Current source]]: it fixes the current; its voltage comes from the circuit.
- [[mallas-o-nudos|Choose]] the one giving fewer equations, and [[comprobar-con-potencias|check]] with the powers.

## Typical mistakes

- Taking the mesh current as that of a shared branch.
- Writing currents that enter and leave a node with the same sign.
- Assuming a current source has $0\ \text{V}$.
- Assuming every battery gives energy: it may be charging.
