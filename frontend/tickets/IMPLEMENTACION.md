# Implementación — Tablero Kanban de Posición

## T-01 — Estructura del tablero Kanban

**Archivos:** `src/components/PositionKanban.tsx` · `src/components/KanbanColumn.tsx` · `src/hooks/useInterviewFlow.ts`

- La ruta `/position/:id` carga el Kanban de una posición específica
- Llama a `GET /positions/:id/interviewFlow` y renderiza una columna por cada fase del proceso
- Muestra el título de la posición en el header
- Botón con flecha `←` para volver a `/positions`
- Estado de loading (spinner) y error (alerta) mientras carga
- En móvil las columnas se apilan verticalmente (flexbox wrapping)

**Cómo probarlo:**
1. Tener el backend corriendo: `npm run dev` en `/backend`
2. Tener Docker con Postgres corriendo: `docker-compose up -d` en la raíz
3. Iniciar el frontend: `npm start` en `/frontend`
4. Ir a `http://localhost:3000/positions` → hacer click en **"Ver proceso"** de cualquier posición
5. Deberías ver el tablero con las columnas de fases cargadas desde la DB

---

## T-02 — Tarjetas de candidatos por fase

**Archivos:** `src/components/CandidateCard.tsx` · `src/hooks/useCandidates.ts`

- Llama a `GET /positions/:id/candidates` y ubica cada tarjeta en la columna que coincide con su `currentInterviewStep`
- Cada tarjeta muestra nombre completo y puntuación media
- Si una columna no tiene candidatos, aparece vacía (no desaparece)
- Puntuación `0` se muestra explícitamente

**Cómo probarlo:**
- En el mismo tablero del paso anterior, deberías ver las tarjetas de los candidatos ya ubicadas en su fase correspondiente
- Si no aparecen tarjetas, el problema más probable es que el `id` de la posición en el mock de `Positions.tsx` no coincide con un ID real en la base de datos (ver sección **Nota sobre los IDs** más abajo)

---

## T-03 — Drag & drop para cambiar fase

**Archivos:** `src/components/PositionKanban.tsx` (lógica DnD) · `src/services/positionService.ts`

- Usa `@dnd-kit/core` para el drag & drop
- Al soltar una tarjeta en otra columna llama a `PUT /candidates/:id/stage`
- Actualización optimista: la tarjeta se mueve visualmente antes de que confirme la API
- Si la API falla, la tarjeta vuelve a su columna original y aparece una alerta de error dismissible

**Cómo probarlo:**
- En el tablero, arrastrar una tarjeta de una columna a otra
- La tarjeta debe moverse y la DB debe actualizar la fase del candidato
- Recargar la página: el candidato debe aparecer en la nueva columna

---

## Archivos creados / modificados

| Archivo | Tipo | Ticket |
|---------|------|--------|
| `src/services/positionService.ts` | Nuevo | T-01/02/03 |
| `src/hooks/useInterviewFlow.ts` | Nuevo | T-01 |
| `src/hooks/useCandidates.ts` | Nuevo | T-02 |
| `src/components/KanbanColumn.tsx` | Nuevo | T-01 |
| `src/components/CandidateCard.tsx` | Nuevo | T-02 |
| `src/components/PositionKanban.tsx` | Nuevo | T-01/02/03 |
| `src/App.tsx` | Modificado | T-01 (routing) |
| `src/components/Positions.tsx` | Modificado | Navegación a Kanban |
| `src/components/KanbanColumn.test.tsx` | Nuevo | T-01 tests |
| `src/components/CandidateCard.test.tsx` | Nuevo | T-02 tests |
| `src/components/PositionKanban.test.tsx` | Nuevo | T-01/02/03 tests |

**Dependencias instaladas:** `@dnd-kit/core` · `@dnd-kit/utilities` · `axios`

**Tests:** 17/17 ✅ · TypeScript sin errores

---

## Nota sobre los IDs

El mock de `Positions.tsx` usa IDs `1, 2, 3`. Para que los datos reales aparezcan, esos IDs deben existir en la base de datos. Para verificar qué posiciones hay, correr desde `/backend`:

```bash
npx ts-node --transpile-only -e "const {PrismaClient} = require('@prisma/client'); const p = new PrismaClient(); p.position.findMany().then(r => { console.log(r.map(x => ({id: x.id, title: x.title}))); p.\$disconnect(); })"
```

Si los IDs no coinciden con `1, 2, 3`, actualizar el array `mockPositions` en `src/components/Positions.tsx` con los IDs reales.
