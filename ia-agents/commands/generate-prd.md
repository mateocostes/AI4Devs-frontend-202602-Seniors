---
description: >
  Activa el agente doc-generator para producir un PRD completo de 15 secciones a partir
  de la descripción del proyecto ($ARGUMENTS). Genera diagramas Mermaid embebidos,
  criterios de aceptación verificables por agentes y plan de implementación por fases.
  Uso: /generate-prd <descripción del proyecto>
---

# /generate-prd — Comando de Generación de PRD

## Invocación

El comando requiere un argumento obligatorio: la descripción del proyecto para el que
se generará el PRD. El texto escrito tras `/generate-prd` está disponible internamente
como `$ARGUMENTS`.

```bash
/generate-prd Sistema de gestión de candidatos para reclutamiento B2B con pipeline Kanban,
              evaluaciones y reportes. Stack: Next.js + Node.js + PostgreSQL.

/generate-prd Plataforma de e-commerce para PyMEs con catálogo, carrito, pagos con Stripe
              y panel de administración. Usuarios: dueños de tienda y compradores.

/generate-prd App de seguimiento de hábitos con gamificación, notificaciones push
              y sincronización entre dispositivos. Stack: React Native + Supabase.
```

Si se invoca sin argumento, responder:
> "Este comando requiere una descripción del proyecto. Ejemplo:
> `/generate-prd Sistema de tickets de soporte con SLA, escalamiento automático y reportes`"
> Y detener la ejecución sin hacer nada más.

---

## Paso 0 — Análisis del input

Leer en orden:
1. `ia-agents/rules/documentation-structure.md`
2. `ia-agents/rules/diagram-conventions.md`
3. `ia-agents/rules/output-format.md`

Analizar `$ARGUMENTS` e identificar:

```
🔍 ANÁLISIS DEL INPUT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Proyecto:        [nombre detectado o inferido]
Usuarios:        [actores identificados]
Problema core:   [problema principal]
Stack detectado: [tecnologías mencionadas o "no especificado"]
Integraciones:   [servicios externos mencionados o "ninguna detectada"]
Modelo negocio:  [B2B / B2C / marketplace / interno / no especificado]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

Si falta información crítica que impida generar el documento con calidad, hacer
**UNA sola pregunta** antes de continuar. Si la información es suficiente o puede
inferirse razonablemente, continuar sin preguntar.

**STOP.** Preguntar: "¿Este análisis es correcto? ¿Continuamos con la generación?"

---

## Paso 1 — Generación del PRD

Solo tras confirmación, invocar el agente `doc-generator` y ejecutar los skills
en el siguiente orden, ensamblando el documento sección a sección:

| Secciones | Skill invocado |
|-----------|---------------|
| 1–7 (Part 1) | Redacción directa basada en el input y reglas |
| 8 | `generate-lean-canvas` |
| 9 | `generate-use-cases` |
| 10 | `generate-data-model` |
| 11 | `generate-system-design` |
| 12 | `generate-c4-diagram` |
| 13–15 | `generate-phases` |

Mostrar progreso mientras se genera:

```
📝 GENERANDO PRD — [Nombre del proyecto]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PARTE 1 — Definición del Producto
  [x] 1. Product Overview                      ✅
  [x] 2. Objectives & Success Metrics          ✅
  [x] 3. Stakeholders                          ✅
  [x] 4. Core Features                         ✅
  [x] 5. User Stories (Overview)               ✅
  [x] 6. Technical Requirements                ✅
  [x] 7. Risks & Mitigations                   ✅
PARTE 2 — Arquitectura
  [ ] 8. Lean Canvas                           ⏳
  [ ] 9. Use Cases                             ⬜
  [ ] 10. Data Model                           ⬜
  [ ] 11. System Design                        ⬜
  [ ] 12. C4 Diagram                           ⬜
PARTE 3 — Plan de Implementación
  [ ] 13. Implementation Phases                ⬜
  [ ] 14. Non-Goals                            ⬜
  [ ] 15. Global Acceptance Criteria           ⬜
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## Paso 2 — Guardar el documento

Una vez generado el PRD completo:

1. Crear la carpeta `docs/` si no existe
2. Guardar el documento en `docs/PRD.md`
3. Verificar que el archivo fue creado correctamente

---

## Paso 3 — Resumen final

```
✅ PRD GENERADO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Archivo:         docs/PRD.md
Proyecto:        [nombre]
Secciones:       15 de 15
Diagramas:       N diagramas Mermaid
Fases:           N fases de implementación
Criterios:       N criterios de aceptación verificables

Próximos pasos sugeridos:
  /generate-user-story  → generar user stories detalladas desde las Secciones 4-5
  /dev-frontend         → implementar las features de UI identificadas
  /test-ticket          → generar suite TDD para la Fase 1
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## Reglas del agente durante este comando

| Regla | Descripción |
|-------|-------------|
| **Input desde argumento** | El contexto del proyecto viene de `$ARGUMENTS` |
| **15 secciones completas** | No omitir ninguna sección de `documentation-structure` |
| **Mermaid válido** | Todos los diagramas siguen `diagram-conventions` |
| **Formato exacto** | Respetar `output-format` en heading levels, tablas y tono |
| **Una pregunta máximo** | Si falta info crítica, hacer UNA pregunta antes de generar |
| **Inferir con marca** | Info no explícita se infiere y se marca con `*(inferred)*` |
| **Criterios binarios** | Los criterios de aceptación de fases son pass/fail, comprobables en < 15 min |
