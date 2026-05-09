## Título
Renderizar tablero Kanban con columnas por fase y navegación

## Historia de Usuario
Como reclutador,
quiero ver un tablero con una columna por cada fase del proceso de selección y el título de la posición con un botón para volver,
para orientarme en qué posición estoy trabajando y acceder rápidamente al listado.

## Criterios de Aceptación (BDD)

**Escenario 1:** Carga exitosa del tablero
- **Dado que** el reclutador navega a `/position/1`
- **Cuando** la API `GET /positions/1/interviewFlow` responde con nombre y 3 fases
- **Entonces** se muestra el título "Senior backend engineer" en la cabecera, una flecha/botón de regreso al listado, y 3 columnas vacías con el nombre de cada fase como cabecera

**Escenario 2:** Proceso con número variable de fases
- **Dado que** el reclutador navega a `/position/5` cuyo flujo tiene 5 fases
- **Cuando** la API responde con 5 `interviewSteps`
- **Entonces** se renderizan exactamente 5 columnas en el orden indicado por `orderIndex`

**Escenario 3:** Error al cargar el flujo de entrevista
- **Dado que** la API `GET /positions/:id/interviewFlow` devuelve error 404 o 500
- **Cuando** el componente intenta cargar los datos
- **Entonces** se muestra un mensaje de error claro al reclutador y no se renderiza el tablero

**Escenario 4:** Responsive en móvil
- **Dado que** el reclutador accede desde un dispositivo con ancho < 768px
- **Cuando** el tablero se renderiza
- **Entonces** las columnas se apilan verticalmente, cada una ocupando el 100% del ancho de pantalla

## Estimación de Complejidad

**Talla:** M

**Justificación:** Requiere integración con React Router v6 para obtener el `positionId`, llamada a la API, y layout responsivo con número dinámico de columnas. No hay lógica de negocio compleja, pero el diseño adaptativo y el manejo de estados de carga/error suman incertidumbre de presentación.

| Talla | Criterio |
|-------|----------|
| S | Cambio acotado, bajo riesgo, sin dependencias externas, menos de 2 días |
| M | Complejidad moderada, alguna incertidumbre o dependencia, 2–5 días |
| L | Alta complejidad, múltiples dependencias o incertidumbre técnica, más de 5 días |

## Evaluación INVEST

| Criterio | Cumple | Observación |
|----------|--------|-------------|
| **I**ndependiente | ✅ | No depende de T-02 ni T-03 para comenzar; el tablero vacío es entregable por sí solo |
| **N**egociable | ✅ | El diseño de columnas (color, ancho, tipografía) es flexible mientras se cumpla el layout |
| **V**aliosa | ✅ | El reclutador puede ver la estructura del proceso y navegar al contexto correcto |
| **E**stimable | ✅ | El equipo conoce React + Bootstrap y tiene el contrato de la API definido |
| **S**mall (pequeña) | ✅ | Acotado a layout, fetch y navegación; sin lógica de negocio |
| **T**esteable | ✅ | Se puede verificar: N columnas = N fases, título correcto, botón de regreso funcional |

**Resumen INVEST:** Ticket listo para sprint. Puede comenzarse de forma independiente y entrega valor observable (estructura navegable del proceso). Sin bloqueos conocidos.
