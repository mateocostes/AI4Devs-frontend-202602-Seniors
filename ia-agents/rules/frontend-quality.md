# Reglas de Calidad — Desarrollo Frontend

Estas reglas se aplican automáticamente al implementar cualquier funcionalidad frontend.
Fueron inferidas del stack y convenciones detectadas en este proyecto.

---

## R1 — Componentes: responsabilidad única

Cada componente tiene una sola razón para cambiar.

- Un componente no mezcla lógica de negocio con presentación
- Si el componente supera ~150 líneas, evaluar si debe dividirse
- Separar: qué se muestra (presentacional) de cómo se obtienen los datos (contenedor/hook)
- Nombrar componentes con sustantivos que describan qué son, no qué hacen:
  ✅ `CandidateCard`, `OrderSummary`, `UserAvatar`
  ❌ `ShowCandidate`, `RenderOrder`, `DisplayUser`

## R2 — Props: contrato explícito

- Definir tipos/interfaces para todas las props; nunca usar `any`
- Props opcionales con valor por defecto cuando tiene sentido
- No pasar objetos enteros cuando solo se necesitan algunos campos
- Evitar prop drilling de más de 2 niveles → usar composición o gestor de estado
- Nombrar event handlers con prefijo `on`: `onSubmit`, `onChange`, `onClose`

## R3 — Estado: mínimo y en el nivel correcto

- El estado vive en el nivel más bajo que lo necesite
- Estado derivado → computar, no almacenar
- Estado del servidor (datos de API) → separado del estado UI local
- Nunca sincronizar estado que puede derivarse de props o de otro estado
- Resetear estado al desmontar si tiene efectos secundarios

## R4 — Acceso a datos: abstraído y desacoplado

- Los componentes no hacen fetch directamente → delegar a hooks o servicios
- Manejar siempre los tres estados: loading, error, data
- Nunca exponer detalles de implementación HTTP en los componentes
- Tipar el contrato de la API (respuesta y error)
- Cancelar requests pendientes al desmontar (AbortController o equivalente)

## R5 — Efectos secundarios: controlados

- Cada efecto tiene una responsabilidad clara y un cleanup cuando aplica
- No usar efectos para computar estado derivado → usar useMemo/computed/derivados
- Documentar dependencias no obvias con un comentario
- Preferir lógica reactiva declarativa sobre efectos imperativos cuando el framework lo permite

## R6 — Accesibilidad: no negociable

- Todo elemento interactivo es alcanzable por teclado
- Imágenes con contenido tienen `alt` descriptivo; decorativas tienen `alt=""`
- Formularios: cada input tiene `<label>` asociado o `aria-label`
- Errores de formulario anunciados a lectores de pantalla (`aria-describedby` o `role="alert"`)
- No usar solo color para comunicar información
- Usar elementos HTML semánticos cuando existen (`<button>`, `<nav>`, `<main>`, `<section>`, etc.)
- Modales: gestionar foco al abrir/cerrar y atrapar el foco dentro mientras está abierto

## R7 — Rendimiento: consciente, no prematuro

- No optimizar sin medir primero
- Memoizar componentes/cálculos solo cuando hay evidencia de re-renders costosos
- Imágenes con dimensiones definidas para evitar Layout Shift (CLS)
- Lazy loading para rutas y componentes pesados no críticos en el render inicial
- Evitar crear funciones u objetos inline en props cuando el componente hijo está memoizado

## R8 — Manejo de errores: explícito en todos los niveles

- Componentes de UI que pueden fallar tienen Error Boundary (o equivalente)
- Formularios muestran mensajes de error en contexto, no solo un alert genérico
- Estados de error de API tienen mensaje útil para el usuario, no el mensaje técnico del servidor
- Nunca silenciar errores con `try/catch` vacío

## R9 — Calidad de código: consistente con el proyecto

- Seguir las convenciones de naming detectadas en el proyecto
- Extraer constantes con nombre descriptivo en lugar de magic strings/numbers
- Comentar el "por qué", no el "qué" (el código debe explicarse solo)
- Eliminar código comentado y console.logs antes de considerar la tarea terminada
- No duplicar lógica que ya existe en el proyecto → buscar antes de crear

## R10 — Estructura de archivos: predecible

- Seguir la convención de estructura detectada en el proyecto
- Colocar tests junto al archivo que testean (o en `__tests__/` si esa es la convención)
- Un componente por archivo; el nombre del archivo = nombre del componente
- Archivos de índice solo para reexportar, nunca con lógica
