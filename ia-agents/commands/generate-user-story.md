---
description: "Genera una User Story estructurada a partir de una descripción de requerimiento en lenguaje natural"
---

# Comando: /generate-user-story

## Instrucciones de ejecución

Cuando se invoca este comando con una descripción de requerimiento:

1. **Leer contexto**: Revisar `CLAUDE.md` del proyecto y `ia-agents/rules/ticket-quality.md`
2. **Analizar el requerimiento** identificando:
   - Actor/rol principal que se beneficia
   - Acción o funcionalidad que se necesita
   - Valor de negocio o beneficio concreto
   - Restricciones o condiciones especiales mencionadas
3. **Generar la User Story** con este formato exacto:

---

## [Título: máximo 10 palabras, orientado al valor de negocio]

**Historia de Usuario**

Como [rol específico del dominio del proyecto],
quiero [acción concreta en infinitivo + objeto específico],
para [beneficio de negocio observable y medible].

**Contexto adicional**
[2-3 oraciones describiendo el contexto, restricciones o dependencias detectadas en el requerimiento]

**Flujos identificados**
- Flujo 1: [descripción breve]
- Flujo 2: [descripción breve, si aplica]
- Flujo N: [descripción breve, si aplica]

**Recomendación de desglose**
[Indicar si la story es atómica (lista para enriquecer) o si debe dividirse en tickets.
Si debe dividirse, listar los tickets sugeridos con una línea cada uno.]

---

4. Preguntar al usuario: **"¿Continúo con el desglose en tickets y enriquecimiento BDD+INVEST?"**

## Ejemplo de invocación
```
/generate-user-story El equipo de ventas necesita poder exportar el historial
de pedidos de un cliente en formato PDF para adjuntarlo en propuestas comerciales
```
