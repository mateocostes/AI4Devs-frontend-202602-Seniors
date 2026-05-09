# Prompts de la conversación — Mateo Costes

Registro cronológico de todos los prompts de la sesión con su contexto y resultado.

---

## Fase 1 — Setup inicial del proyecto

### Prompt 01 — Inicializar CLAUDE.md
```
/init
```
**Resultado:** Generó `CLAUDE.md` con el análisis completo del repositorio: comandos de build/test, arquitectura DDD del backend, estructura del frontend, endpoints de la API y configuración de Prisma/Docker.

---

### Prompt 02 — Registrar prompts en archivo
```
guardame todos los prompts de la conversacion en el archivo prompts/prompts-MC.md
```
**Resultado:** Creó este archivo de registro en `prompts/prompts-MC.md`.

---

### Prompt 03 — Datos mock sin base de datos
```
porque si no tengo la db corriendo me aparecen datos de posiciones?
```
**Resultado:** El componente `Positions.tsx` tiene un array `mockPositions` hardcodeado (líneas 11-15) sin ninguna llamada a la API — es intencional para desarrollo offline.

---

## Fase 2 — Configuración de la base de datos

### Prompt 04 — Seed de la base de datos falla
```
para configurar la base de datos y agregarle datos utilice los siguientes comandos en la ruta ..\backend\prisma:
npx prisma generate
npx prisma migrate dev
ts-node seed.ts   ← este no funciona
```
**Resultado:** `ts-node seed.ts` falla porque debe ejecutarse desde la carpeta `backend/` con la ruta completa al archivo. Solución: `npx ts-node prisma/seed.ts` desde `/backend`.

---

### Prompt 05 — ts-node no reconocido
```
ts-node : El término 'ts-node' no se reconoce como nombre de un cmdlet...
```
**Resultado:** `ts-node` no estaba instalado globalmente en el sistema. Solución: usar `npx ts-node prisma/seed.ts` en lugar del comando global.

---

### Prompt 06 — Incompatibilidad ts-node con TypeScript
```
[Error de incompatibilidad ts-node v9 con TypeScript v4.9 — stack trace completo]
```
**Resultado:** ts-node v9 no era compatible con TypeScript 4.9. Solución: agregar el flag `--transpile-only` para saltear el type-checking: `npx ts-node --transpile-only prisma/seed.ts`.

---

## Fase 3 — Instalación del ecosistema de agentes IA

### Prompt 07 — Recordatorio de guardar prompts
```
recorda guardar los prompts en prompts/prompts-MC.md
```
**Resultado:** Guardado el registro actualizado.

---

### Prompt 08 — Segundo /init para mejorar CLAUDE.md
```
/init
```
**Resultado:** Revisó el `CLAUDE.md` existente y sugirió mejoras: detalles del validador de entrada, configuración de Multer para CVs, Swagger UI en `/api-docs`, dato sobre el mock en `Positions`, URL hardcodeada del frontend a `:3010`, y estado mínimo de `App.tsx`.

---

### Prompt 09 — Instalar agentes (primera vez)
```
/install
```
**Resultado:** Primera ejecución: copió `ia-agents/{agents,commands,rules,skills}` como carpetas físicas independientes dentro de `.claude/`.

---

### Prompt 10 — Reinstalar agentes con junction points
```
/install
```
**Resultado:** Segunda ejecución con la skill actualizada: reemplazó las carpetas copiadas por **junction points** de Windows. `.claude/{agents,commands,rules,skills}` ahora apuntan directamente a `ia-agents/` y se sincronizan automáticamente ante cualquier cambio.

---

### Prompt 11 — Mantener prompts actualizados
```
mantene el archivo @prompts/prompts-MC.md actualizado
```
**Resultado:** Configurado como instrucción persistente para el resto de la sesión.

---

## Fase 4 — Implementación del tablero Kanban

### Prompt 12 — Generar user story y tickets
```
necesito generar la user story y sus respectivos tickets del siguiente requerimiento
@frontend/tickets/Requeriment.md. utiliza el agente @ia-agents/skills/user-story-generator
y guarda los tickets desglozados en @frontend/tickets\
```
**Resultado:** Generó los artefactos en `frontend/tickets/`:
- `US-01-kanban-posicion.md` — user story principal
- `T-01-estructura-tablero-kanban.md` — tablero con columnas y navegación (talla M)
- `T-02-tarjetas-candidatos-por-fase.md` — tarjetas distribuidas por fase (talla M)
- `T-03-drag-drop-actualizar-fase.md` — drag & drop para cambiar fase (talla M)

---

### Prompt 13 — Implementar tickets + tests TDD
```
@ia-agents/agents/frontend-specialist.md resolve los tickets dentro de @frontend/tickets\
y luego de cada implementacion @.claude/agents/tdd-specialist.md testa cada ticket.
```
**Resultado:** Implementación completa de T-01/02/03. Archivos creados:
- `src/services/positionService.ts` — tipos TypeScript + 3 funciones de API (axios)
- `src/hooks/useInterviewFlow.ts` — fetch del flujo de entrevistas con AbortController
- `src/hooks/useCandidates.ts` — fetch de candidatos con setter para updates optimistas
- `src/components/KanbanColumn.tsx` — columna droppable con @dnd-kit
- `src/components/CandidateCard.tsx` — tarjeta draggable con @dnd-kit
- `src/components/PositionKanban.tsx` — contenedor principal con DnD y manejo de estado
- `src/App.tsx` — actualizado con React Router v6 (3 rutas)
- Tests: `KanbanColumn.test.tsx`, `CandidateCard.test.tsx`, `PositionKanban.test.tsx`

**Resultado inicial:** 17/17 tests ✅ · TypeScript sin errores · Librerías instaladas: `@dnd-kit/core`, `@dnd-kit/utilities`, `axios`

---

## Fase 5 — Bugs encontrados en pruebas manuales

### Prompt 14 — Botón "Ver proceso" no navega
```
en el endpoint http://localhost:3000/positions presiono en ver proceso y no hace nada
```
**Bug:** El botón no tenía `onClick` handler.
**Fix en `Positions.tsx`:** Agregado `id` al tipo `Position`, IDs al mock, import de `useNavigate`, y `onClick={() => navigate('/position/${position.id}')}`.

---

### Prompt 15 — Documentar implementaciones
```
agregame esta explicacion de las implementaciones en un archivo dentro de @tickets\
```
**Resultado:** Creó `frontend/tickets/IMPLEMENTACION.md` con descripción de T-01/02/03, archivos creados/modificados, instrucciones de prueba y nota sobre los IDs del mock.

---

### Prompt 16 — Ruta /position/:id no existe
```
en @tickets\IMPLEMENTACION.md en T-01 mencionas que si clickeo en ver proceso debo ver el tablero,
no funciona asi. No routes matched location "/position/1"
```
**Bug:** Coexistían `App.js` y `App.tsx`; CRA carga `App.js` primero y ese archivo no tenía la ruta `/position/:id`.
**Fix:** Agregada la ruta a `App.js` e importado `PositionKanban`. Eliminado `App.tsx` duplicado.

---

### Prompt 17 — 404 en llamadas a la API
```
Ahora el ver proceso dice: no se pudo ver el flujo...
Failed to load resource: 404
:3010/positions/1/candidates
:3010/positions/1/interviewFlow
```
**Bugs en `positionService.ts`:**
1. URL plural `/positions` → debía ser singular `/position` (el backend monta en `/position`)
2. URL `/interviewFlow` → debía ser `/interviewflow` (backend usa todo minúsculas)
3. Wrapper extra: el backend responde `{ interviewFlow: { positionName, interviewFlow } }`, el frontend leía `response.data` en vez de `response.data.interviewFlow`

**Fix:** Corregidas las 3 URLs y el unwrapping de la respuesta.

---

### Prompt 18 — Candidatos inconsistentes según posición
```
seguimos con errores en el boton "ver proceso" con john doe los muestra,
con jane no muestra nada y con alex da error
```
**Diagnóstico:** Los IDs del mock no coincidían con la base de datos real:
- ID 3 (Alex) no existía en DB → error 404
- ID 2 (Data Scientist / Jane) existía pero su `interviewFlow` no tenía `interviewSteps` → 0 columnas

**Fix:**
1. Actualizados títulos del mock (`Senior Full-Stack Engineer`, `Data Scientist`), eliminado ID 3
2. Creados 3 `interviewSteps` en DB para el flow 2 (Data Scientist) via node + Prisma Client directamente

---

### Prompt 19 — T-03: drag & drop con 404
```
el t-03 tiene un error al soltar la tarjeta en otra columna
Failed to load resource: 404 :3010/candidates/3/stage
```
**Bugs en `positionService.ts` / `PositionKanban.tsx`:**
1. URL tenía sufijo `/stage` que no existe en el backend → el endpoint correcto es `PUT /candidates/:candidateId`
2. Se enviaba `applicationId` como parámetro de URL cuando el backend espera `candidateId`

**Fix:**
- Agregado campo `id` (candidateId) a la interfaz `Candidate`
- Actualizada la firma: `updateCandidateStage(candidateId, applicationId, stepId)`
- URL corregida a `/candidates/${candidateId}` con `applicationId` en el body
- Actualizada la llamada en `PositionKanban.tsx` para extraer `dragged.id` como `candidateId`

---

### Prompt 20 — Verificar tests post-fix
```
@..\.claude\agents\tdd-specialist.md corre los test con los cambios aplicados
```
**Resultado:** 17/17 tests ✅ — los fixes del T-03 no rompieron ningún test.
```
Test Suites: 3 passed, 3 total
Tests:       17 passed, 17 total
Time:        3.111 s
```
Los warnings de `ReactDOMTestUtils.act` son deprecaciones de React 18 internas a `@testing-library/react`, no afectan los resultados.
