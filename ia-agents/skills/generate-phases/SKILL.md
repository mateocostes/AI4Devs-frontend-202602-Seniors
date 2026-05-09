---
name: generate-phases
version: 1.0.0
category: documentation
status: active
description: >
  Descompone el producto en fases de implementación secuenciales verificables por agentes,
  con dependencias explícitas, criterios de aceptación, restricciones de estabilidad y
  estimación de tiempo. Se usa en las Secciones 13-15 del PRD.
---

# Skill: Generate Implementation Phases

## Purpose

Descomponer el producto en fases de implementación secuenciales que sean verificables
por un agente de IA, cada una con dependencias explícitas, criterios de aceptación,
restricciones de estabilidad y estimación de tiempo.

## Design Principles

Cada fase debe satisfacer estas cuatro propiedades:
1. **Dependencias explícitas**: No puede comenzar hasta que los criterios de aceptación de la fase anterior estén completamente cumplidos.
2. **Criterios de aceptación verificables**: Binarios, comprobables por un agente en 5–15 minutos sin juicio humano.
3. **Qué NO debe cambiar**: Indica explícitamente qué APIs, schemas o contratos deben permanecer estables para no romper fases posteriores.
4. **Completable en 5–15 min por un agente**: El alcance de cada fase está acotado para que un agente autónomo pueda validarlo en una sesión.

## Phase Design Process

### Step 1 — Identify Phase Boundaries

Agrupar trabajo en fases basándose en estas divisiones naturales:

| Phase Type | Content | Typical Duration |
|---|---|---|
| **Foundation** | Infra setup, CI/CD, auth, core DB schema, base API skeleton | 1–2 semanas |
| **Core Loop** | Las features mínimas que permiten al usuario completar el job-to-be-done principal | 2–3 semanas |
| **Extended Features** | Features secundarias que enriquecen el core loop | 2–3 semanas |
| **Integrations** | Conexiones a sistemas externos (OAuth, payment, calendar, HRIS…) | 1–2 semanas |
| **Analytics & Reporting** | Dashboards, exportaciones, métricas | 1 semana |
| **Production Readiness** | Security hardening, performance tuning, monitoring, docs, GDPR | 1 semana |

Adaptar el número de fases a la complejidad del producto. Mínimo 3 fases, máximo 6.

### Step 2 — Define Dependency Chain

Dibujar la cadena de dependencias antes de escribir el contenido de las fases:

```
Fase 1 (Foundation)
  └─► Fase 2 (Core Loop)
        └─► Fase 3 (Extended Features)
        └─► Fase 4 (Integrations)  [puede ejecutarse en paralelo con Fase 3]
              └─► Fase 5 (Production Readiness)
```

Documentar las fases que pueden ejecutarse en paralelo y marcarlas como tracks paralelos opcionales.

### Step 3 — Write Acceptance Criteria

Los criterios de aceptación deben ser:
- **Binarios**: pass/fail, sin estados parciales.
- **Observables**: algo que un agente puede verificar mediante llamada API, test de UI, query o diff de archivo.
- **Específicos**: sin outcomes vagos ("la feature funciona", "se ve bien").
- **Agent-executable en < 15 min**: si verificar un criterio requiere más de 15 minutos de tiempo de agente, dividir la fase.

**Ejemplos de buenos criterios:**
```
- [ ] GET /api/health devuelve HTTP 200 con payload { status: "ok", version: "x.y.z" }
- [ ] Un usuario puede registrarse con email/password y recibir un JWT válido en < 2s
- [ ] La tabla `vacancies` existe en la base de datos con los campos definidos en el ERD
- [ ] El pipeline de CI pasa en < 5 minutos sin errores en la rama main
```

**Ejemplos de malos criterios (no escribir así):**
```
- [ ] La autenticación está implementada       ← vago
- [ ] El sistema funciona correctamente        ← no testeable
- [ ] El equipo está satisfecho con la fase    ← requiere juicio humano
```

### Step 4 — Define Stability Constraints

Para cada fase, identificar qué debe permanecer congelado para que las fases posteriores puedan construirse de forma segura:

- **Schema contracts**: tablas, columnas y tipos de los que dependen fases posteriores.
- **API contracts**: endpoints, shapes de request/response, mecanismos de auth que serán consumidos.
- **Environment variables**: nombres y formatos esperados por futuros servicios.
- **Domain model**: nombres de entidades y relaciones referenciados en lógica de negocio.

Escribir como declaraciones:
```
- El esquema de la tabla `users` no debe modificarse.
- El endpoint POST /auth/login no debe cambiar su request/response shape.
- La variable de entorno DATABASE_URL debe mantener su nombre y formato.
```

### Step 5 — Estimate Agent Time

Estimar cuánto tiempo tardaría un agente autónomo en validar toda la fase:
- Contar el número de criterios de aceptación.
- Asumir 1–3 minutos por criterio (check simple de API = 1 min; test de flujo completo = 3 min).
- Si el total > 15 min, dividir la fase.

## Phase Template

```markdown
### Fase N: {Name}

**Duración estimada:** {X–Y semanas}
**Dependencias:** {Fase N-1 completada / Ninguna}
**Track paralelo:** {Puede ejecutarse en paralelo con Fase X / No aplica}

**Objetivo de la fase:**
{Un párrafo explicando qué se construye y por qué es el siguiente paso correcto en la secuencia de entrega.}

**Entregables:**
- {Entregable 1: artefacto concreto o feature funcionando}
- {Entregable 2}
- {Entregable N}

**Criterios de aceptación verificables:**
- [ ] {Criterio 1 binario, comprobable por agente}
- [ ] {Criterio 2}
- [ ] {Criterio 3}

**Qué NO debe cambiar en esta fase:**
- {Restricción de estabilidad 1}
- {Restricción de estabilidad 2}

**Tiempo estimado de validación por agente:** {5–15 min}
```

## Non-Goals Section

Después de todas las fases, generar una sección **Non-Goals** listando lo que está explícitamente fuera del alcance para esta versión. Mínimo 4 non-goals genuinos (no exclusiones obvias).

## Global Acceptance Criteria Section

Después de Non-Goals, generar los criterios de aceptación globales: las condiciones que deben ser verdaderas para considerar el producto completo para este release. Lista numerada, cada criterio verificable (binario).
