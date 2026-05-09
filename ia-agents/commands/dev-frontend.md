---
description: >
  Activa el agente frontend-specialist para implementar una funcionalidad de UI
  descrita en el argumento ($ARGUMENTS). Detecta el stack del proyecto, presenta
  un plan de implementación, y guía la construcción paso a paso con validación
  explícita antes de cada unidad de trabajo.
  Uso: /dev-frontend <descripción de la funcionalidad a implementar>
---

# /dev-frontend — Comando de Desarrollo Frontend

## Invocación

El comando requiere un argumento obligatorio: la descripción de la funcionalidad
frontend a implementar. El texto escrito tras `/dev-frontend` está disponible
internamente como `$ARGUMENTS`.

```bash
/dev-frontend Pantalla de listado de candidatos con filtro por estado y búsqueda por nombre
/dev-frontend Formulario de creación de pedido con validación en tiempo real y confirmación
/dev-frontend Componente de perfil de usuario con edición inline de campos básicos
/dev-frontend Modal de confirmación reutilizable con soporte para acciones asíncronas
```

Si se invoca sin argumento, responder:
> "Este comando requiere una descripción de la funcionalidad a implementar.
> Ejemplo: `/dev-frontend Listado de productos con filtro por categoría`"
> Y detener la ejecución sin hacer nada más.

---

## Paso 0 — Activar el agente y detectar el stack

Invocar el agente `frontend-specialist` y ejecutar su Fase 0.

Mostrar el resumen antes de continuar:

```
🔍 CONTEXTO DEL PROYECTO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Funcionalidad:   $ARGUMENTS
Framework:       [React / Vue / Svelte / otro]
Lenguaje:        [TypeScript / JavaScript]
Estilos:         [Tailwind / CSS Modules / styled-components / otro]
Estado:          [Zustand / Redux / Pinia / Context / ninguno detectado]
Datos:           [TanStack Query / SWR / fetch / axios / otro]
Router:          [React Router / Next.js / Vue Router / otro]
Tests:           [Vitest + Testing Library / Jest / ninguno detectado]
Estructura:      [feature folders / atomic / layers / otra]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

**STOP.** Preguntar: "¿Este contexto es correcto? ¿Hay algo que ajustar antes de planificar?"

---

## Paso 1 — Presentar el plan

Solo tras confirmación del contexto, ejecutar la Fase 1 y Fase 2 del agente
usando `$ARGUMENTS` como descripción y el código existente como referencia.

Mostrar el plan completo (componentes, hooks, estado, flujo, accesibilidad, orden).

**STOP.** Preguntar: "¿Aprobás este plan o querés ajustar algo antes de comenzar?"

---

## Paso 2 — Implementación incremental

Solo tras aprobación del plan, comenzar la Fase 3 del agente.

Implementar una unidad por vez siguiendo el orden aprobado:

1. Anunciar la unidad
2. Implementar aplicando `ia-agents/rules/frontend-quality.md`
3. Verificar tipos y linter
4. **STOP** — Mostrar resultado y pedir confirmación para continuar

---

## Paso 3 — Revisión de calidad

Al completar todas las unidades, ejecutar la Fase 4 del agente:
- Verificación de tipos (`tsc --noEmit`)
- Linter
- Checklist de accesibilidad
- Revisión de estado
- Resumen final con observaciones

---

## Reglas del agente durante este comando

| Regla | Descripción |
|-------|-------------|
| **Contexto desde argumento** | La funcionalidad viene de `$ARGUMENTS`, no de archivos externos |
| **Stack detectado** | No asumir el framework; detectar siempre desde el proyecto |
| **Plan antes de código** | Nunca escribir código sin presentar y aprobar el plan primero |
| **Una unidad por vez** | Nunca implementar más de un componente/hook por iteración sin pausa |
| **Sin `any`** | Tipado estricto siempre; si no se conoce el tipo, preguntar |
| **Tres estados de datos** | Todo acceso a API maneja loading, error y data |
| **Accesibilidad incluida** | No es opcional ni "para después" |
| **Verificar antes de continuar** | `tsc --noEmit` y linter después de cada unidad |
| **Aprobación explícita** | Nunca avanzar al siguiente paso sin confirmación del usuario |

---

## Estado de progreso (actualizar tras cada unidad)

```
📋 PROGRESO — [Nombre de la funcionalidad derivado de $ARGUMENTS]
Stack: [framework] + [estilos] + [estado] + [datos]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Componentes
  [x] ComponenteA                                ✅
  [ ] ComponenteB                                ⏳ en curso
  [ ] ComponenteC                                ⬜
Hooks / Servicios
  [x] useHookA                                   ✅
  [ ] servicioB                                  ⬜
Calidad
  [ ] TypeScript sin errores                     ⬜
  [ ] Linter sin warnings                        ⬜
  [ ] Accesibilidad revisada                     ⬜
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ N completadas  ⏳ 1 en curso  ⬜ N pendientes
```
