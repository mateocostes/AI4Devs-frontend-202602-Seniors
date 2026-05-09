---
name: generate-use-cases
version: 1.0.0
category: documentation
status: active
description: >
  Identifica los 3 casos de uso más importantes del proyecto y genera documentación
  estructurada con diagramas UML Mermaid para cada uno. Se usa en la Sección 9 del PRD.
---

# Skill: Generate Use Cases

## Purpose

Identificar los 3 casos de uso más importantes de la descripción del proyecto y generar
documentación estructurada con diagramas UML para cada uno.

## Steps

1. **Identify candidates**: Listar todos los pares actor-objetivo implícitos en la descripción.
2. **Rank by importance**: Seleccionar los 3 casos de uso que mejor representen el valor core del sistema. Preferir casos de uso que:
   - Involucren al actor primario directamente.
   - Representen el happy path de las features más usadas.
   - Cubran partes distintas del sistema.
3. **Document each use case** con la plantilla indicada.
4. **Generate a UML diagram** para cada caso de uso usando Mermaid.

## Use Case Template

```
### Use Case N: <Title>

| Field             | Description                                       |
|-------------------|---------------------------------------------------|
| **Goal**          | Lo que el actor quiere lograr.                    |
| **Primary Actor** | El rol principal que interactúa con el sistema.   |
| **Preconditions** | Estado del sistema antes de que comience el UC.   |
| **Postconditions**| Estado del sistema tras la compleción exitosa.    |

**Main Flow:**
1. Paso uno.
2. Paso dos.
3. ...

**Alternative Flows:**
- *Alt 1*: Si X ocurre en el paso N, entonces...

**Exceptions:**
- *Exc 1*: Si ocurre el error Y, el sistema muestra...
```

## Diagram Instructions

- Cada caso de uso tiene su propio diagrama flowchart Mermaid.
- Mostrar el actor, el límite del sistema y el caso de uso dentro.
- Incluir relaciones `<<include>>` o `<<extend>>` si aplica.
- Usar layout `flowchart LR`.

Ejemplo:
```mermaid
%% Use Case 1: Place Order
flowchart LR
  Customer([Customer])
  subgraph OrderSystem["Order System"]
    UC1(Place Order)
    UC2(Select Products)
    UC3(Process Payment)
    UC1 -->|includes| UC2
    UC1 -->|includes| UC3
  end
  Customer --> UC1
```
