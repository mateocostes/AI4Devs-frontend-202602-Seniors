---
description: >
  Activa el agente tdd-specialist para testear la funcionalidad implementada
  asociada a un ticket. Recibe la descripción de la funcionalidad como argumento
  ($ARGUMENTS), detecta el stack del proyecto, propone los casos de test y ejecuta
  RED→GREEN→REFACTOR con aprobación explícita en cada paso.
  Uso: /test-ticket <descripción de la funcionalidad implementada>
---

# /test-ticket — Comando TDD por Ticket

## Invocación

El comando requiere un argumento obligatorio: la descripción de la funcionalidad
implementada que se quiere testear. El texto escrito tras `/test-ticket` está
disponible internamente como `$ARGUMENTS`.

```bash
/test-ticket Servicio de creación de Candidate con validación de email único
/test-ticket Endpoint POST /orders que valida stock antes de persistir
/test-ticket AuthService.login que verifica credenciales y emite JWT
```

Si se invoca sin argumento, responder:
> "Este comando requiere una descripción. Ejemplo:
> `/test-ticket Servicio de creación de Order con validación de stock`"
> Y detener la ejecución sin hacer nada más.

---

## Archivo de tests

La ruta del archivo de tests es fija. Todos los tests se escriben en:

> **[CONFIGURAR AL INSTALAR]**: Reemplazar esta línea con la ruta real del archivo
> de tests del proyecto destino. Ejemplo: `src/test/[módulo].test.ts`
> Si no existe ningún archivo de tests, usar la convención detectada en el proyecto
> o, como fallback: `src/test/$ARGUMENTS.test.ts`

No inferir la ruta en tiempo de ejecución. No preguntar al usuario. Siempre usar la ruta definida aquí.
Si el archivo no existe, crearlo. Si ya existe, agregar los tests al final.

---

## Paso 0 — Activar el agente y detectar el stack

Invocar el agente `tdd-specialist` y ejecutar su Fase 0, omitiendo cualquier
detección de convención de rutas (la ruta está definida arriba).

Mostrar el resumen antes de continuar:

```
🔍 CONTEXTO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Funcionalidad:   $ARGUMENTS
Módulo:          [archivo(s) de producción encontrados]
Archivo tests:   [ruta fija definida en este comando]
Test runner:     [Jest / Vitest / otro]
Transformador:   [ts-jest / esbuild / ninguno]
ORM detectado:   [Prisma / TypeORM / ninguno]
Config tests:    [existe / no existe → se creará]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

**STOP.** Preguntar: "¿Este contexto es correcto? ¿Hay algún archivo que deba leer antes de proponer los casos?"

---

## Paso 1 — Proponer los casos de test

Solo tras confirmación del contexto, ejecutar la Fase 1 y Fase 3 del agente
usando `$ARGUMENTS` como descripción de la funcionalidad y el código de producción
encontrado como fuente de verdad técnica.

Mostrar los casos agrupados con checkboxes:

```
Happy Path
  [ ] should_return_[resultado]_when_[condición_válida]
  [ ] should_[acción]_without_optional_fields
  [ ] should_[acción]_with_[relación_opcional]

Validaciones
  [ ] should_throw_[error]_when_[campo]_is_empty
  [ ] should_throw_[error]_when_[campo]_has_invalid_format
  [ ] should_throw_[error]_when_[campo]_exceeds_max_length
      ↳ (usando test.each para variantes del mismo campo)

Lógica de negocio
  [ ] should_throw_[error]_when_[regla_negocio_se_viola]
  [ ] should_[comportamiento]_when_[condición_especial]

Edge Cases
  [ ] should_accept_[campo_opcional]_when_undefined
  [ ] should_accept_[campo]_at_exact_minimum_boundary
  [ ] should_accept_[campo]_at_exact_maximum_boundary
  [ ] should_reject_[campo]_when_one_above_maximum
```

**STOP.** Preguntar:
> "¿Aprobás estos casos o querés añadir, quitar o reorganizar alguno antes de comenzar?"

---

## Paso 2 — Setup del archivo de tests

Solo tras aprobación de los casos:

1. Si no existe config de Jest/Vitest, crearla con lo detectado en Paso 0
2. Abrir el archivo de tests definido en este comando (crearlo si no existe)
3. Escribir el bloque de setup: imports, mocks según ORM detectado, y `beforeEach` — sin ningún test todavía

```typescript
// [ruta fija definida en este comando]
// Generado por /test-ticket — $ARGUMENTS

import { [FunciónBajoTest] } from '../[ruta-relativa]';
// imports adicionales según stack detectado

// === MOCKS ===
// [bloque generado por tdd-specialist según ORM/dependencias detectadas]

// === SETUP ===
beforeEach(() => {
  jest.clearAllMocks(); // o vi.clearAllMocks() si es Vitest
});
```

Confirmar al usuario que el setup está listo antes de arrancar el ciclo.

---

## Paso 3 — Ciclo RED → GREEN → REFACTOR

Para cada caso aprobado, en orden estricto:

### RED
1. Escribir **solo ese test** al final del archivo
2. Ejecutar los tests:
```bash
# Jest (ajustar el directorio según lo detectado)
cd [directorio con package.json] && npm test -- --testPathPattern="[nombre-archivo]"

# Vitest
npx vitest run [archivo].test.ts
```
3. Mostrar el output del error
4. Confirmar que el test falla por la razón esperada, no por import roto ni setup incorrecto
5. **STOP** — Preguntar: "¿El fallo es el esperado? ¿Paso a GREEN?"

### GREEN
Solo tras aprobación:
1. Escribir el **mínimo código de producción** que hace pasar ese test
2. Ejecutar todos los tests (no solo el nuevo)
3. Verificar que el nuevo pasa y que los anteriores siguen en verde
4. Mostrar el resultado

### REFACTOR
1. Evaluar si hay duplicación, naming confuso o acoplamiento innecesario
2. Aplicar limpieza si corresponde
3. Ejecutar todos los tests — deben seguir en verde
4. Marcar el caso como `[x]` y mostrar el estado actualizado
5. Pasar al siguiente caso

---

## Reglas del agente durante este comando

| Regla | Descripción |
|-------|-------------|
| **Contexto desde argumento** | La funcionalidad a testear viene de `$ARGUMENTS`, no de archivos externos |
| **Ruta fija** | El archivo de tests está definido en este comando; el agente no lo decide |
| **Stack detectado** | No asumir Jest/Prisma; detectar siempre desde el proyecto |
| **Un test por vez** | Nunca escribir más de un test por iteración RED→GREEN→REFACTOR |
| **Sin BD real** | Siempre mockear el ORM/base de datos detectado |
| **Mocks limpios** | `clearAllMocks()` en cada `beforeEach` |
| **test.each para variantes** | Cuando la misma validación aplica a múltiples valores del mismo campo |
| **Naming estricto** | `should_[resultado]_when_[condición]` sin excepción |
| **Aprobación explícita** | Nunca avanzar de RED a GREEN sin confirmación del usuario |
| **No romper tests anteriores** | Verificar suite completa en cada paso GREEN y REFACTOR |

---

## Estado de progreso (actualizar tras cada caso)

```
📋 PROGRESO TDD — [Nombre derivado de $ARGUMENTS]
Stack: [runner] + [transformador] + [ORM]
Archivo: [ruta fija definida en este comando]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Happy Path        [N/N completados]
  [x] caso 1                                    ✅
  [ ] caso 2                                    ⏳
Validaciones      [0/N completados]
  [ ] caso 3                                    ⬜
Lógica de negocio [0/N completados]
  [ ] caso 4                                    ⬜
Edge Cases        [0/N completados]
  [ ] caso 5                                    ⬜
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ N pasando  ❌ 0 fallando  ⬜ N pendientes
```
