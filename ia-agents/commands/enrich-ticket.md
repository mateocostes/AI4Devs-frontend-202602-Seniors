---
description: "Enriquece un ticket de trabajo con criterios de aceptación BDD, estimación de complejidad y evaluación INVEST"
---

# Comando: /enrich-ticket

## Instrucciones de ejecución

Cuando se invoca este comando con un ticket (borrador o título):

1. Leer `ia-agents/rules/ticket-quality.md` antes de generar
2. Si el input es solo un título o idea, inferir el contexto del proyecto desde `CLAUDE.md`
3. Generar el ticket enriquecido con **exactamente** esta estructura, sin omitir ninguna sección:

---

## Título
[Título descriptivo, conciso y orientado al valor de negocio — máximo 10 palabras]

## Historia de Usuario
Como [rol específico del usuario en el dominio del proyecto],
quiero [acción concreta en infinitivo que desea realizar],
para [beneficio o valor de negocio concreto que obtiene].

## Criterios de Aceptación (BDD)

**Escenario 1:** [nombre descriptivo — happy path]
- **Dado que** [contexto inicial / precondición del sistema]
- **Cuando** [acción concreta que ejecuta el usuario]
- **Entonces** [resultado esperado / comportamiento observable del sistema]

**Escenario 2:** [nombre descriptivo — caso borde o variación válida]
- **Dado que** [contexto inicial / precondición]
- **Cuando** [acción que ejecuta el usuario]
- **Entonces** [resultado esperado]

**Escenario 3:** [nombre descriptivo — error o excepción]
- **Dado que** [contexto inicial / precondición]
- **Cuando** [acción que ejecuta el usuario]
- **Entonces** [resultado esperado / mensaje de error o comportamiento defensivo]

## Estimación de Complejidad

**Talla:** [S / M / L]

**Justificación:** [2-3 oraciones explicando la talla elegida considerando: esfuerzo técnico en el stack del proyecto, nivel de incertidumbre, dependencias con otros sistemas o equipos]

| Talla | Criterio |
|-------|----------|
| S | Cambio acotado, bajo riesgo, sin dependencias externas, menos de 2 días |
| M | Complejidad moderada, alguna incertidumbre o dependencia, 2–5 días |
| L | Alta complejidad, múltiples dependencias o incertidumbre técnica, más de 5 días |

## Evaluación INVEST

| Criterio | Cumple | Observación |
|----------|--------|-------------|
| **I**ndependiente | ✅ / ⚠️ / ❌ | [nota concreta sobre dependencias] |
| **N**egociable | ✅ / ⚠️ / ❌ | [nota sobre rigidez o flexibilidad de la solución] |
| **V**aliosa | ✅ / ⚠️ / ❌ | [nota sobre el valor entregado al usuario/negocio] |
| **E**stimable | ✅ / ⚠️ / ❌ | [nota sobre si el equipo puede estimar con la info disponible] |
| **S**mall (pequeña) | ✅ / ⚠️ / ❌ | [nota sobre si cabe en un sprint] |
| **T**esteable | ✅ / ⚠️ / ❌ | [nota sobre si los criterios son objetivos y verificables] |

**Resumen INVEST:** [1-2 oraciones indicando si el ticket está listo para sprint o qué debe ajustarse antes de comprometerse con el equipo.]

---

## Ejemplo de invocación
```
/enrich-ticket Exportar historial de pedidos de un cliente en PDF

/enrich-ticket [pegar aquí un ticket del desglose generado con /breakdown-tickets]
```
