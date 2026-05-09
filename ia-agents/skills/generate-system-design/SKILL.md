---
name: generate-system-design
version: 1.0.0
category: documentation
status: active
description: >
  Produce un diseño de sistema de alto nivel como prosa y diagrama Mermaid flowchart TD,
  describiendo componentes, responsabilidades y flujos de datos. Se usa en la Sección 11 del PRD.
---

# Skill: Generate System Design

## Purpose

Producir un diseño de sistema de alto nivel que explique los principales componentes
arquitectónicos, sus responsabilidades y cómo fluyen los datos entre ellos — tanto en
prosa como en diagrama Mermaid.

## Steps

1. **Identify the architectural style**: Basado en la descripción, determinar el patrón más apropiado (monolito, microservices, event-driven, layered, etc.).
2. **Identify main components**: Extraer como mínimo:
   - Client/Frontend layer
   - API / Backend layer
   - Domain/Business logic layer
   - Data persistence layer
   - Cualquier integración externa o servicio de terceros
3. **Describe each component** (1–2 oraciones): qué hace y su tecnología si se menciona.
4. **Describe the main data flows**: cómo viajan los requests a través del sistema desde la acción del usuario hasta la respuesta.
5. **Render the diagram** usando Mermaid `flowchart TD`.

## Narrative Format

Escribir 3–5 párrafos cubriendo:
- **Architectural overview**: estilo elegido y justificación.
- **Component breakdown**: cada componente principal y su rol.
- **Data flow**: cómo se procesa un request típico del usuario de punta a punta.
- **Scalability and reliability considerations** (breve, solo si es inferible de la descripción).
- **External dependencies**: APIs de terceros, servicios o infraestructura.

## Diagram Instructions

- Usar `flowchart TD` (top-down) para mostrar capas.
- Usar `subgraph` para agrupar componentes por capa arquitectónica.
- Anotar flechas con etiquetas cortas (ej: `REST`, `SQL`, `events`, `HTTPS`).
- Usar formas distintas:
  - Rectángulos `[]` para servicios/componentes.
  - Cilindros `[( )]` para bases de datos.
  - Rectángulos redondeados `()` para sistemas externos.
  - Paralelogramos `[/ /]` para colas/streams.

## Example

```mermaid
%% High-level system design
flowchart TD
  subgraph Client["Client Layer"]
    WebApp[Web Application]
    MobileApp[Mobile App]
  end

  subgraph Backend["Backend Layer"]
    API[REST API Gateway]
    AuthService[Auth Service]
    CoreService[Core Business Service]
  end

  subgraph Data["Data Layer"]
    DB[(PostgreSQL)]
    Cache[(Redis Cache)]
  end

  subgraph External["External Services"]
    EmailSvc(Email Provider)
    PaymentSvc(Payment Gateway)
  end

  WebApp -->|HTTPS| API
  MobileApp -->|HTTPS| API
  API -->|JWT validation| AuthService
  API -->|business logic| CoreService
  CoreService -->|SQL| DB
  CoreService -->|cache| Cache
  CoreService -->|send email| EmailSvc
  CoreService -->|process payment| PaymentSvc
```
