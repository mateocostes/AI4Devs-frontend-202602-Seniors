## Título
Mostrar tarjetas de candidatos en su columna de fase correspondiente

## Historia de Usuario
Como reclutador,
quiero ver las tarjetas de cada candidato ubicadas en la columna que corresponde a su fase actual del proceso,
para saber de un vistazo en qué etapa está cada persona sin necesidad de abrir su perfil.

## Criterios de Aceptación (BDD)

**Escenario 1:** Candidatos distribuidos correctamente por fase
- **Dado que** el tablero Kanban ya cargó las columnas (T-01 completado)
- **Cuando** la API `GET /positions/1/candidates` responde con 3 candidatos en fases distintas
- **Entonces** cada tarjeta aparece en la columna cuyo nombre coincide con `currentInterviewStep`, mostrando el `fullName` y la `averageScore` del candidato

**Escenario 2:** Candidato con puntuación cero
- **Dado que** un candidato tiene `averageScore: 0`
- **Cuando** su tarjeta se renderiza
- **Entonces** la puntuación se muestra explícitamente como "0" (o equivalente visual), sin ocultarla ni tratarla como "sin datos"

**Escenario 3:** No hay candidatos en una fase
- **Dado que** ningún candidato tiene como `currentInterviewStep` la fase "Manager Interview"
- **Cuando** el tablero se renderiza
- **Entonces** la columna "Manager Interview" aparece vacía, sin tarjetas, pero visible en el tablero

**Escenario 4:** Error al cargar candidatos
- **Dado que** la API `GET /positions/:id/candidates` devuelve error 500
- **Cuando** el componente intenta cargar los datos
- **Entonces** se muestra un mensaje de error en el área de tarjetas sin colapsar el tablero de columnas

## Estimación de Complejidad

**Talla:** M

**Justificación:** Requiere una segunda llamada a la API, lógica de distribución de candidatos por fase (join entre `interviewSteps` y `currentInterviewStep`), y diseño de la tarjeta con dos datos. La dependencia de T-01 para el contexto de columnas añade coordinación mínima, pero la lógica de distribución puede testearse de forma aislada.

| Talla | Criterio |
|-------|----------|
| S | Cambio acotado, bajo riesgo, sin dependencias externas, menos de 2 días |
| M | Complejidad moderada, alguna incertidumbre o dependencia, 2–5 días |
| L | Alta complejidad, múltiples dependencias o incertidumbre técnica, más de 5 días |

## Evaluación INVEST

| Criterio | Cumple | Observación |
|----------|--------|-------------|
| **I**ndependiente | ⚠️ | Depende conceptualmente de T-01 para tener columnas donde ubicar las tarjetas; puede desarrollarse en paralelo si se acuerda el contrato de props del componente columna |
| **N**egociable | ✅ | El diseño visual de la tarjeta (colores, iconos de puntuación) es flexible mientras muestre nombre y score |
| **V**aliosa | ✅ | El reclutador puede ver el estado real de cada candidato de forma centralizada |
| **E**stimable | ✅ | Contrato de API definido; lógica de distribución es predecible |
| **S**mall (pequeña) | ✅ | Acotado a fetch + distribución + render de tarjetas |
| **T**esteable | ✅ | Verificable: tarjeta en columna correcta, nombre y score visibles, columnas vacías presentes |

**Resumen INVEST:** Ticket listo para sprint. La dependencia con T-01 es gestionable coordinando el contrato de interfaz del componente columna antes de comenzar. Sin otros bloqueos.
