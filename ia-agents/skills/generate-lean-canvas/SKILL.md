---
name: generate-lean-canvas
version: 1.0.0
category: documentation
status: active
description: >
  Analiza la descripción del proyecto y produce un Lean Canvas completo con los 9 bloques,
  renderizado como diagrama Mermaid y tabla descriptiva. Se usa en la Sección 8 del PRD.
---

# Skill: Generate Lean Canvas

## Purpose

Analizar la descripción del proyecto y producir un Lean Canvas completo cubriendo los 9 bloques,
renderizado como diagrama Mermaid y tabla descriptiva.

## Steps

1. **Identify the Problem**: Extraer los 3 principales problemas que el producto resuelve.
2. **Define Customer Segments**: Identificar los grupos de usuarios primarios y secundarios.
3. **Craft the Unique Value Proposition**: Una oración que explica la promesa central del producto.
4. **Define the Solution**: Mapear cada problema a una feature de solución concreta.
5. **Identify Channels**: ¿Cómo llega el producto a sus clientes? (directo, marketplace, API, etc.)
6. **Revenue Streams**: ¿Cómo genera ingresos el producto? (suscripción, freemium, por uso, etc.)
7. **Cost Structure**: Costos clave para construir y operar el producto.
8. **Key Metrics**: Las 3–5 métricas que miden el éxito.
9. **Unfair Advantage**: Qué no puede ser fácilmente copiado o comprado por competidores.

## Output Format

Renderizar el Lean Canvas como diagrama Mermaid `block-beta`, seguido de una tabla Markdown
con una fila por bloque conteniendo su descripción completa.

```mermaid
%% Lean Canvas: <Project Name>
block-beta
  columns 5
  P["Problem"]:1
  S["Solution"]:1
  UVP["Unique Value\nProposition"]:1
  CA["Unfair\nAdvantage"]:1
  CS["Customer\nSegments"]:1
  KM["Key Metrics"]:1
  space:1
  CH["Channels"]:1
  space:1
  space:1
  COST["Cost Structure"]:2
  space:1
  REV["Revenue Streams"]:2
```

Seguir el diagrama con una tabla:

| Block | Description |
|-------|-------------|
| Problem | ... |
| Solution | ... |
| Unique Value Proposition | ... |
| Unfair Advantage | ... |
| Customer Segments | ... |
| Key Metrics | ... |
| Channels | ... |
| Cost Structure | ... |
| Revenue Streams | ... |

## Inference Guidelines

- Si la descripción del proyecto no menciona explícitamente ingresos o costos, hacer inferencias
  razonables basadas en el dominio y marcarlas con `*(inferred)*`.
- Priorizar información explícitamente indicada en la descripción antes de inferir.
