## Título
Arrastrar tarjeta de candidato para cambiar su fase

## Historia de Usuario
Como reclutador,
quiero arrastrar la tarjeta de un candidato a otra columna del tablero Kanban,
para actualizar su fase en el proceso de selección sin salir de la vista ni completar formularios.

## Criterios de Aceptación (BDD)

**Escenario 1:** Drag & drop exitoso
- **Dado que** el reclutador ve la tarjeta de "Jane Smith" en la columna "Technical Interview"
- **Cuando** arrastra la tarjeta y la suelta en la columna "Manager Interview"
- **Entonces** se llama a `PUT /candidates/:id/stage` con el `interviewStepId` correspondiente a "Manager Interview", la tarjeta queda visualmente en la nueva columna y desaparece de la anterior

**Escenario 2:** Soltar tarjeta en la misma columna
- **Dado que** el reclutador arrastra una tarjeta dentro de la misma columna donde estaba
- **Cuando** la suelta en esa misma columna
- **Entonces** no se realiza llamada a la API y la tarjeta permanece en su posición sin cambios

**Escenario 3:** Error en la actualización de fase
- **Dado que** el reclutador arrastra una tarjeta a otra columna
- **Cuando** la API `PUT /candidates/:id/stage` responde con error
- **Entonces** la tarjeta vuelve a su columna original, se muestra un mensaje de error al reclutador y el estado del tablero no queda en un estado inconsistente

## Estimación de Complejidad

**Talla:** M

**Justificación:** La funcionalidad de drag & drop en React requiere una librería externa (ej: `react-beautiful-dnd` o `@dnd-kit/core`) no incluida actualmente en el proyecto, lo que introduce incertidumbre de integración. Además implica manejar el estado del tablero al mover tarjetas y coordinar con la API de escritura, incluyendo rollback en caso de error.

| Talla | Criterio |
|-------|----------|
| S | Cambio acotado, bajo riesgo, sin dependencias externas, menos de 2 días |
| M | Complejidad moderada, alguna incertidumbre o dependencia, 2–5 días |
| L | Alta complejidad, múltiples dependencias o incertidumbre técnica, más de 5 días |

## Evaluación INVEST

| Criterio | Cumple | Observación |
|----------|--------|-------------|
| **I**ndependiente | ⚠️ | Requiere que T-01 y T-02 estén completados o que exista un contrato de estado del tablero acordado; no puede funcionar sin columnas y tarjetas renderizadas |
| **N**egociable | ✅ | La librería de drag & drop a usar es negociable; el comportamiento de mover tarjeta y actualizar fase no lo es |
| **V**aliosa | ✅ | Es la funcionalidad central del requerimiento: permite gestionar el proceso sin fricción |
| **E**stimable | ✅ | El equipo puede estimar una vez definida la librería de DnD a usar |
| **S**mall (pequeña) | ✅ | Acotado a integración DnD + llamada PUT + manejo de error/rollback |
| **T**esteable | ✅ | Verificable: tarjeta en nueva columna tras drop, API llamada con parámetros correctos, rollback ante error |

**Resumen INVEST:** Ticket listo para sprint una vez completados T-01 y T-02 (o acordado el contrato de estado). Decisión pendiente antes de comenzar: elegir librería de drag & drop compatible con React 18 + Bootstrap 5. Documentar elección en el PR.

## Notas técnicas

- Librerías candidatas: `@dnd-kit/core` (activamente mantenida, sin dependencia en DOM), `react-beautiful-dnd` (popular pero en modo mantenimiento)
- El endpoint `PUT /candidates/:id/stage` espera `{ applicationId, currentInterviewStep }` donde `currentInterviewStep` es el `id` del `interviewStep` destino
- El `candidateId` para construir la URL se obtiene de los datos de `GET /positions/:id/candidates`; verificar que la API devuelva un campo `id` o `applicationId` utilizable
