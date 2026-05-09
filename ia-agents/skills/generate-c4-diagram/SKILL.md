---
name: generate-c4-diagram
version: 1.0.0
category: documentation
status: active
description: >
  Aplica el modelo C4 al componente más interesante arquitectónicamente, produciendo
  diagramas en 3 niveles de abstracción. Se usa en la Sección 12 del PRD.
---

# Skill: Generate C4 Diagram

## Purpose

Aplicar el modelo C4 para hacer zoom en el componente más interesante arquitectónicamente
del sistema, produciendo diagramas en tres niveles de abstracción.

## Component Selection

Elegir el componente al que hacer zoom basándose en esta prioridad:
1. El componente que maneja la lógica de negocio core.
2. El componente que orquesta más interacciones con otras partes.
3. El componente con mayor probabilidad de evolucionar (mayor frecuencia de cambio basada en la descripción).

Documentar la selección con una oración explicando por qué se eligió.

## Level 1 — System Context

Mostrar el sistema como una caja negra y todas las personas (actores) y sistemas externos que interactúan con él.

```mermaid
%% C4 Level 1: System Context
C4Context
  title System Context — <Project Name>

  Person(user, "End User", "Primary user of the system")
  Person(admin, "Administrator", "Manages the platform")

  System(system, "<System Name>", "Core system description")

  System_Ext(extAuth, "OAuth Provider", "Handles authentication")
  System_Ext(extPayment, "Payment Gateway", "Processes transactions")

  Rel(user, system, "Uses", "HTTPS")
  Rel(admin, system, "Manages", "HTTPS")
  Rel(system, extAuth, "Authenticates via", "OAuth2")
  Rel(system, extPayment, "Processes payments via", "REST API")
```

## Level 2 — Container View

Mostrar los contenedores internos (unidades deployables/ejecutables) del sistema.

```mermaid
%% C4 Level 2: Container View
C4Container
  title Container View — <Project Name>

  Person(user, "End User")

  System_Boundary(sys, "<System Name>") {
    Container(webApp, "Web Application", "React", "SPA served to users")
    Container(api, "API Server", "Node.js / Express", "Handles all business logic")
    Container(db, "Database", "PostgreSQL", "Stores all persistent data")
    Container(cache, "Cache", "Redis", "Stores session and hot data")
  }

  System_Ext(extSvc, "External Service", "Third-party dependency")

  Rel(user, webApp, "Uses", "HTTPS")
  Rel(webApp, api, "API calls", "REST/JSON")
  Rel(api, db, "Reads/Writes", "SQL")
  Rel(api, cache, "Reads/Writes", "Redis protocol")
  Rel(api, extSvc, "Calls", "HTTPS")
```

## Level 3 — Component View

Hacer zoom en el contenedor seleccionado y mostrar sus componentes internos.

```mermaid
%% C4 Level 3: Component View — API Server
C4Component
  title Component View — API Server

  Container_Boundary(api, "API Server") {
    Component(router, "Router", "Express Router", "Routes incoming HTTP requests")
    Component(authMiddleware, "Auth Middleware", "JWT", "Validates authentication tokens")
    Component(controller, "Controller Layer", "Express Controllers", "Handles request/response cycle")
    Component(service, "Service Layer", "Business Logic", "Implements core domain operations")
    Component(repository, "Repository Layer", "Data Access", "Abstracts database queries")
  }

  Container(db, "Database", "PostgreSQL")
  Container(cache, "Cache", "Redis")

  Rel(router, authMiddleware, "Passes through")
  Rel(authMiddleware, controller, "Forwards validated request")
  Rel(controller, service, "Calls")
  Rel(service, repository, "Uses")
  Rel(repository, db, "Queries", "SQL")
  Rel(service, cache, "Reads/Writes", "Redis")
```

## Instructions

- Reemplazar todos los nombres placeholder con nombres reales del proyecto.
- Agregar o quitar componentes/contenedores según la arquitectura real.
- Después de cada diagrama, escribir 2–3 oraciones explicando las decisiones de diseño clave visibles en ese nivel.
