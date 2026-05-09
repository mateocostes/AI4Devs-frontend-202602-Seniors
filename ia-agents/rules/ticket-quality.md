# Reglas de Calidad para Tickets

Estas reglas se aplican automáticamente al generar o enriquecer cualquier ticket.
Fueron calibradas para el contexto de este proyecto.

## R1 — Título orientado al valor de negocio
- Máximo 10 palabras
- Debe responder: ¿qué valor concreto recibe el usuario o el negocio?
- ✅ "Filtrar productos por categoría desde el catálogo"
- ❌ "Implementar endpoint de filtros en el backend"

## R2 — Historia de Usuario completa y específica
Los tres componentes son obligatorios y deben ser concretos:
- `Como [rol]` → rol específico del dominio (ej: "administrador de tienda", no "usuario")
- `quiero [acción]` → verbo en infinitivo + objeto concreto y medible
- `para [beneficio]` → resultado de negocio observable o medible

## R3 — Criterios de Aceptación en formato BDD
- Mínimo 3 escenarios por ticket
- Escenario 1: happy path (flujo exitoso principal)
- Escenario 2: edge case (caso borde o variación válida)
- Escenario 3: error o excepción (qué pasa cuando algo falla)
- Estructura obligatoria: **Dado que** / **Cuando** / **Entonces**
- No usar condicionales vagos como "si el usuario hace algo"

## R4 — Estimación de complejidad consistente

| Talla | Criterio |
|-------|----------|
| S | Cambio acotado, bajo riesgo, sin dependencias externas, menos de 2 días |
| M | Complejidad moderada, alguna incertidumbre o dependencia, 2–5 días |
| L | Alta complejidad, múltiples dependencias o incertidumbre técnica, más de 5 días |

- Nunca asignar **L** sin mencionar al menos 2 fuentes de incertidumbre o riesgo
- Nunca asignar **S** si hay dependencia de otro equipo o sistema externo no controlado

## R5 — Evaluación INVEST obligatoria

| Criterio | Significado |
|----------|-------------|
| **I**ndependiente | No depende de otro ticket en curso para poder comenzar |
| **N**egociable | El cómo puede cambiar; el qué y el para qué están fijos |
| **V**aliosa | Entrega valor perceptible al usuario o al negocio por sí sola |
| **E**stimable | El equipo puede dar una estimación de esfuerzo con la info disponible |
| **S**mall | Se puede completar dentro de un sprint (máximo 2 semanas) |
| **T**esteable | Tiene criterios objetivos para verificar que está completa |

- ❌ en cualquier criterio = ticket NO está listo para sprint, debe ajustarse primero
- ⚠️ = riesgo conocido, documentar y decidir conscientemente
- El resumen INVEST debe ser accionable: indicar qué ajustar, no solo si cumple

## R6 — Atomicidad
- Un ticket = una historia de usuario = un rol = un flujo principal
- Si el ticket cubre más de un rol o más de un flujo → dividir en subtareas
- Los tickets estimados como L son candidatos a dividirse en tickets M o S

## R7 — Idioma
- Todos los artefactos se generan en **español**
- Términos técnicos del stack del proyecto pueden mantenerse en inglés
