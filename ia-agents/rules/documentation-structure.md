# Rule: Documentation Structure

## Purpose

Define las secciones obligatorias y su orden en todo PRD generado. El documento se
organiza en tres partes:
- **Part 1 — Product Definition**: quién, qué, por qué y para quién.
- **Part 2 — Architecture**: cómo se construye el sistema.
- **Part 3 — Implementation Plan**: cómo se entrega en fases verificables por un agente.

---

## PART 1 — Product Definition

### 1. Product Overview
- Descripción en un párrafo del software (qué hace, para quién, en qué contexto).
- Value proposition: el beneficio central entregado al usuario.
- Ventajas competitivas: 3–5 bullet points que explican qué diferencia a este producto.

### 2. Objectives & Success Metrics
- **Objetivos de producto**: 3–5 metas específicas y medibles que el producto debe lograr (no features — outcomes).
- **Métricas de éxito**: Para cada objetivo, definir 1–2 KPIs con valores objetivo y método de medición.
- Formato: tabla con columnas `Objetivo | Métrica | Valor objetivo | Cómo se mide`.

### 3. Stakeholders
- Listar todos los roles con interés en el producto (internos y externos).
- Para cada stakeholder: nombre/rol, interés en el producto y nivel de influencia (High / Medium / Low).
- Formato: tabla con columnas `Stakeholder | Interés | Influencia`.

### 4. Core Features
- Lista de features primarias (mínimo 4, máximo 10).
- Para cada feature: título corto, descripción en una oración y beneficio para el usuario.

### 5. User Stories (Overview)
- 3–5 user stories representativas en el formato: "Como **[rol]**, quiero **[acción]**, para **[beneficio]**."
- Son ilustrativas; la generación completa de stories la maneja el agente `user-story-generator`.
- Cada story incluye un criterio de aceptación de una línea (no BDD completo — fuera del alcance de este documento).

### 6. Technical Requirements
- **Requerimientos funcionales**: lista numerada de lo que el sistema debe hacer (RF-001, RF-002…).
- **Requerimientos no funcionales**: rendimiento, seguridad, escalabilidad, compliance, accesibilidad (RNF-001, RNF-002…).
- Cada requerimiento: ID, descripción, prioridad (Must / Should / Could) y fuente (qué feature soporta).

### 7. Risks & Mitigations
- Lista de 4–6 riesgos potenciales (técnicos, de negocio, organizacionales, regulatorios).
- Para cada riesgo: descripción, probabilidad (High/Medium/Low), impacto (High/Medium/Low) y estrategia de mitigación.
- Formato: tabla con columnas `Riesgo | Probabilidad | Impacto | Mitigación`.

---

## PART 2 — Architecture

### 8. Business Model — Lean Canvas
- Un Lean Canvas completo con los 9 bloques.
- Renderizado como diagrama Mermaid `block-beta` seguido de una tabla descriptiva.

### 9. Use Cases
- Exactamente 3 casos de uso primarios.
- Para cada uno: título, objetivo, actor primario, precondiciones, postcondiciones, flujo principal y diagrama UML (Mermaid).

### 10. Data Model
- Todas las entidades principales con atributos (nombre y tipo) y relaciones.
- Renderizado como `erDiagram` de Mermaid.

### 11. High-Level System Design
- Narrativa (3–5 párrafos): componentes, responsabilidades, interacciones.
- Diagrama Mermaid `flowchart TD` mostrando componentes y flujos de datos.

### 12. C4 Diagram — Component Detail
- Modelo C4 aplicado al componente más interesante arquitectónicamente.
- Level 1 (System Context), Level 2 (Container), Level 3 (Component).
- Cada nivel como un diagrama C4 Mermaid separado.

---

## PART 3 — Implementation Plan

### 13. Implementation Phases
- El roadmap dividido en fases secuenciales (mínimo 3, máximo 6).
- Cada fase DEBE incluir todos los siguientes campos:

```
#### Fase N: {Name}

**Duración estimada:** {X semanas}
**Dependencias:** {Fase anterior requerida / Ninguna}

**Objetivo de la fase:**
{Un párrafo: qué se construye y por qué importa en este punto.}

**Entregables:**
- Lista de entregables concretos (features enviadas, APIs disponibles, etc.)

**Criterios de aceptación verificables:**
- [ ] Criterio 1 — específico, binario (hecho / no hecho), comprobable por un agente en < 15 min.
- [ ] Criterio 2
- [ ] Criterio 3

**Qué NO debe cambiar en esta fase:**
- Restricción 1: qué debe permanecer estable (APIs, schemas de datos, contratos, etc.)
- Restricción 2

**Tiempo estimado por agente:** {5–15 min}
```

- Las fases deben formar una cadena lógica de dependencias: Fase N no puede comenzar hasta que se cumplan los criterios de Fase N-1.
- La Fase 1 siempre debe ser la fundación técnica (infra, auth, modelo de datos core).
- La última fase debe incluir production readiness (monitoring, security hardening, documentación).

### 14. Non-Goals
- Lista explícita de qué está FUERA DEL ALCANCE para esta versión del producto.
- Formato: lista de bullets, cada item redactado como "Este PRD NO cubre: {descripción}."
- Mínimo 4 items. Esta sección previene scope creep.

### 15. Global Acceptance Criteria
- Las condiciones que deben ser verdaderas para considerar el producto "terminado" para este release.
- Lista numerada. Cada criterio debe ser verificable (binario: cumple / no cumple).
- Ejemplos: "Todos los endpoints responden en < 300ms en el percentil 95", "El sistema pasa auditoría GDPR".

---

## Constraints

- NO omitir ninguna sección.
- NO agregar secciones no listadas aquí a menos que se solicite explícitamente.
- Todos los diagramas deben tener sintaxis Mermaid válida en bloques ` ```mermaid `.
- Las fases de la Parte 3 deben ser completables en 5–15 minutos por un agente de IA trabajando de forma autónoma.
