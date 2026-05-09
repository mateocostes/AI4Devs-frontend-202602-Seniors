# Rule: Diagram Conventions

## Purpose

Garantiza diagramas Mermaid consistentes, válidos y legibles en todos los artefactos de documentación.

## Reglas generales

- Todo diagrama debe estar envuelto en un bloque de código con el tag de lenguaje `mermaid`.
- Todo diagrama debe tener un comentario descriptivo en la primera línea: `%% <propósito del diagrama>`.
- Los nombres de nodos/entidades usan PascalCase. Las etiquetas de relaciones usan snake_case.
- Evitar etiquetas excesivamente largas — máximo 40 caracteres por etiqueta.
- No anidar más de 3 niveles de subgraph en flowcharts.

## Use Case Diagrams (Mermaid `flowchart`)

- Los actores se representan como rectángulos con una etiqueta de rol.
- Los casos de uso se representan como elipses (sintaxis `(( ))`) o rectángulos redondeados `([ ])`.
- Dibujar flechas del actor al caso de uso con `-->`.
- Agrupar casos de uso relacionados en subgraphs etiquetados con el límite del sistema.

Ejemplo:
```mermaid
%% Use case: User authentication
flowchart LR
  Actor_User([User])
  subgraph System["Auth System"]
    UC1(Login)
    UC2(Register)
    UC3(Reset Password)
  end
  Actor_User --> UC1
  Actor_User --> UC2
  Actor_User --> UC3
```

## ER Diagrams (`erDiagram`)

- Usar sintaxis estándar de `erDiagram` de Mermaid.
- Cardinalidades de relaciones: `||--||`, `||--o{`, `}o--o{`, etc.
- Incluir solo atributos relevantes para entender el modelo — evitar campos triviales.
- Marcar primary keys con comentario `PK` y foreign keys con `FK`.

Ejemplo:
```mermaid
%% Data model: core entities
erDiagram
  USER {
    uuid id PK
    string email
    string name
    datetime created_at
  }
  ORDER {
    uuid id PK
    uuid user_id FK
    decimal total
    string status
  }
  USER ||--o{ ORDER : places
```

## Lean Canvas (`block-beta`)

- Usar un diagrama `block-beta` dividido en un layout de 3 columnas representando los 9 bloques del canvas.
- Etiquetar cada bloque con su nombre canónico.

## C4 Diagrams

- Usar los tipos de diagrama `C4Context`, `C4Container` y `C4Component`.
- Seguir las convenciones de naming oficiales de C4-PlantUML / Mermaid C4.
- Agregar siempre una directiva `title` a cada diagrama C4.
- Distinguir sistemas externos con `System_Ext`.

## Flowcharts (System Design)

- Usar `flowchart TD` para layouts verticales (preferido para vistas generales del sistema).
- Usar `flowchart LR` para flujos horizontales (preferido para pipelines/flujos de datos).
- Agrupar componentes por capa usando `subgraph`.
- Anotar los edges con una etiqueta corta que describe la interacción.
