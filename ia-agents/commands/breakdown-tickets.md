---
description: "Desglosa una User Story en tickets de trabajo atómicos, listos para enriquecer con BDD e INVEST"
---

# Comando: /breakdown-tickets

## Instrucciones de ejecución

Cuando se invoca este comando con una User Story:

1. **Leer**: `ia-agents/rules/ticket-quality.md` para criterios de atomicidad
2. **Analizar la story** e identificar:
   - Cuántos flujos independientes contiene
   - Cuántos roles/actores distintos están involucrados
   - Qué partes tienen dependencias técnicas diferentes
   - Qué partes pueden entregarse de forma independiente
3. **Generar la lista de tickets** con este formato:

---

## Desglose de: [Título de la User Story]

**Criterio de división aplicado:** [flujos / actores / dependencias / tamaño]

### Ticket 1 — [Título breve orientado al valor]
- **Rol:** [quién se beneficia]
- **Flujo:** [qué funcionalidad específica cubre]
- **Dependencias:** [de qué depende para poder comenzar, o "Ninguna"]
- **Talla estimada:** [S / M / L]

### Ticket 2 — [Título breve orientado al valor]
- **Rol:** [quién se beneficia]
- **Flujo:** [qué funcionalidad específica cubre]
- **Dependencias:** [en qué depende del Ticket 1 u otros]
- **Talla estimada:** [S / M / L]

[repetir para cada ticket identificado]

---

**Orden de implementación sugerido:** Ticket N → Ticket M → ...
**Total de tickets:** N | **Talla total:** [suma orientativa]

---

4. Preguntar: **"¿Enriquezco ahora cada ticket con BDD e INVEST, o preferís trabajar uno por uno?"**

## Ejemplo de invocación
```
/breakdown-tickets [pegar aquí la User Story generada con /generate-user-story]
```
