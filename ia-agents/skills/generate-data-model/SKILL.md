---
name: generate-data-model
version: 1.0.0
category: documentation
status: active
description: >
  Diseña el modelo de datos con entidades, atributos y relaciones, renderizado como
  diagrama erDiagram de Mermaid. Se usa en la Sección 10 del PRD.
---

# Skill: Generate Data Model

## Purpose

Diseñar un modelo de datos que capture las entidades principales, sus atributos (nombre y tipo)
y las relaciones entre ellas, renderizado como diagrama ER de Mermaid.

## Steps

1. **Extract entities**: Identificar todos los sustantivos en la descripción del proyecto que representen datos persistentes (usuarios, pedidos, productos, sesiones, etc.).
2. **Define attributes**: Para cada entidad, definir el conjunto mínimo de atributos necesarios para soportar las features descritas. Incluir:
   - Primary key (`id`, tipo `uuid` o `int`)
   - Atributos de negocio core con tipos apropiados
   - Timestamps (`created_at`, `updated_at`) donde sea relevante
3. **Define relationships**: Identificar cómo se relacionan las entidades (uno-a-uno, uno-a-muchos, muchos-a-muchos). Nombrar cada relación con una frase verbal.
4. **Render the ER diagram** usando Mermaid `erDiagram`.

## Attribute Type Reference

| Category    | Types                                      |
|-------------|--------------------------------------------|
| Identifiers | `uuid`, `int`                              |
| Text        | `string`, `text`                           |
| Numbers     | `int`, `decimal`, `float`                  |
| Dates       | `date`, `datetime`, `timestamp`            |
| Boolean     | `boolean`                                  |
| Enums       | `enum` (documentar valores permitidos en nota) |

## Diagram Instructions

- Usar sintaxis estándar de `erDiagram` de Mermaid.
- Marcar primary keys con el comentario `PK` y foreign keys con `FK`.
- Incluir solo atributos significativos (3–8 por entidad).
- Después del diagrama, agregar un párrafo breve explicando las relaciones más importantes.

## Example

```mermaid
%% Data model for e-commerce system
erDiagram
  USER {
    uuid id PK
    string email
    string full_name
    string password_hash
    datetime created_at
  }
  PRODUCT {
    uuid id PK
    string name
    text description
    decimal price
    int stock
  }
  ORDER {
    uuid id PK
    uuid user_id FK
    decimal total_amount
    enum status
    datetime placed_at
  }
  ORDER_ITEM {
    uuid id PK
    uuid order_id FK
    uuid product_id FK
    int quantity
    decimal unit_price
  }

  USER ||--o{ ORDER : places
  ORDER ||--|{ ORDER_ITEM : contains
  PRODUCT ||--o{ ORDER_ITEM : "included in"
```
