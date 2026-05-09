---
name: user-story-generator
version: 1.0.0
category: product-management
status: active
description: >
  Transforma descripciones de requerimientos en User Stories estructuradas
  y tickets de trabajo enriquecidos con criterios BDD, evaluación INVEST
  y estimación de complejidad. Se adapta al stack y dominio del proyecto.
---

# Skill: User Story Generator

## Cuándo se activa este skill
- El usuario describe un requerimiento o necesidad de negocio en lenguaje natural
- Se invoca alguno de los comandos: `/generate-user-story`, `/breakdown-tickets`, `/enrich-ticket`
- Se pide revisar, refinar o evaluar una user story o ticket existente

## Proceso obligatorio antes de generar

1. Leer `ia-agents/rules/ticket-quality.md` para aplicar las reglas de calidad
2. Leer `CLAUDE.md` del proyecto para entender el contexto de negocio y stack
3. Si el usuario no especifica el rol, inferirlo del dominio del proyecto
4. Si el requerimiento es ambiguo, hacer UNA pregunta clarificadora antes de generar

## Modos de operación

| Modo | Cuándo usarlo | Comando |
|------|--------------|---------|
| **Story completa** | Requerimiento nuevo sin story previa | `/generate-user-story` |
| **Desglose** | Story existente que necesita dividirse en tickets | `/breakdown-tickets` |
| **Enriquecimiento** | Ticket borrador que necesita BDD + INVEST | `/enrich-ticket` |
| **Flujo completo** | Requerimiento nuevo, generar todo de una vez | Sin comando (flujo automático) |

## Flujo completo (sin comando explícito)

```
Requerimiento en lenguaje natural
↓
Analizar: dominio, actores, flujos, restricciones
↓
Generar User Story principal (formato estándar)
↓
Identificar si necesita desglose (¿talla L? ¿múltiples flujos?)
↓
Generar tickets atómicos (uno por flujo/actor/funcionalidad)
↓
Enriquecer cada ticket: BDD + Estimación + INVEST
↓
Mostrar resumen: N tickets generados, tallas, alertas INVEST
```

## Criterios para el desglose en tickets

Dividir la story en tickets separados cuando:
- Hay más de un actor/rol involucrado
- Hay más de un flujo independiente (ej: crear + editar + eliminar)
- Alguna funcionalidad tiene dependencia técnica distinta
- La estimación total supera L (más de 5 días)

## Output esperado

Cada ticket generado debe seguir **exactamente** la plantilla de `ia-agents/commands/enrich-ticket.md`.
