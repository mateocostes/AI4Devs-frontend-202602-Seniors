# User Story Principal — Tablero Kanban de Posición

## Historia de Usuario

Como reclutador,
quiero visualizar y gestionar los candidatos de una posición en un tablero Kanban,
para conocer el estado de cada candidato en el proceso de selección y avanzarlos de fase arrastrando su tarjeta.

---

## Contexto y alcance

La interfaz reemplaza el contenido interno de la página `/position/:id`. Asume que existe una estructura global con menú y footer. Consume dos endpoints de lectura y uno de escritura:

| Endpoint | Uso |
|----------|-----|
| `GET /positions/:id/interviewFlow` | Título de la posición y fases del proceso |
| `GET /positions/:id/candidates` | Candidatos y su fase actual + puntuación |
| `PUT /candidates/:id/stage` | Actualizar fase al arrastrar tarjeta |

---

## Criterios de Aceptación generales

- El título de la posición se muestra en la parte superior de la página
- Hay una flecha/botón para volver al listado de posiciones
- Se renderizan tantas columnas como fases devuelva `interviewFlow`
- Cada tarjeta muestra nombre completo y puntuación media del candidato
- La tarjeta aparece en la columna correspondiente a su `currentInterviewStep`
- Arrastrar una tarjeta a otra columna actualiza la fase vía `PUT /candidates/:id/stage`
- En móvil las columnas se apilan verticalmente ocupando todo el ancho

---

## Desglose en tickets

| ID | Título | Talla |
|----|--------|-------|
| T-01 | Estructura del tablero Kanban con columnas y navegación | M |
| T-02 | Tarjetas de candidatos distribuidas por fase | M |
| T-03 | Drag & drop para actualizar fase del candidato | M |

---

## Notas técnicas

- Stack frontend: React + TypeScript (Create React App), Bootstrap 5 / React Bootstrap
- El `positionId` se obtiene de los params de React Router v6 (`useParams`)
- Los nombres de fase en `candidates` deben coincidir con los de `interviewSteps` para distribuir tarjetas
- La actualización optimista de UI (mover la tarjeta antes de confirmar la API) es deseable pero no obligatoria en v1
