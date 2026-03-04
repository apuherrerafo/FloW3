# FLOW³ · Orchestrator — Workflow de migración UI Kit (5 fases)

**Versión:** 1.0 · Subastop S.A.C. · 2026  
**Alcance:** Migración de componentes del UI Kit de SubasCars a FLOW³ white label.  
**Regla:** No avanzar a la siguiente fase sin confirmación humana.

---

## Inicio de cada migración

- **Componente actual:** [NOMBRE DEL COMPONENTE]
- **Figma node:** [LINK DE FIGMA]

---

## FASE 1 — SPECSHEET (Figma MCP + Architect)

Usar el Figma MCP para leer el componente y generar un **Specsheet completo**.  
El Specsheet es el documento de verdad del componente — todo lo que existe en Figma, sin interpretación ni limpieza.

### Formato del Specsheet

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SPECSHEET · [NOMBRE DEL COMPONENTE]
Fuente: Figma node-id=[id]
Fecha: [fecha]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

VARIANTES DECLARADAS EN FIGMA:
  [lista exacta de variantes tal como aparecen en Figma]

ESTADOS:
  [lista de estados: default, hover, focus, disabled, loading, etc.]

VALORES VISUALES EXACTOS:
  Color fondo:        [valor hex o variable Figma]
  Color texto:        [valor]
  Color borde:        [valor o "ninguno"]
  Border radius:      [valor en px]
  Padding:            [top right bottom left en px]
  Gap interno:        [valor en px o "ninguno"]
  Font size:          [valor en px o rem]
  Font weight:        [valor]
  Line height:        [valor]
  Sombra:             [valores exactos o "ninguna"]
  Transición:         [duración + easing o "ninguna"]

PROPS IMPLÍCITAS (inferidas de las variantes):
  [lista de props que se pueden deducir]

NOTAS DEL DISEÑO:
  [cualquier detalle especial: overlays, blend modes, capas múltiples, etc.]
```

**⏸ PAUSA** — Presentar Specsheet al humano y esperar confirmación antes de continuar.

---

## FASE 2 — AUDITORÍA (Architect)

Con el Specsheet aprobado, el Architect audita cada valor contra las 3 Leyes de FLOW³.

### Formato de la auditoría

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
AUDITORÍA · [NOMBRE DEL COMPONENTE]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

LEY 1 — Progresión Perceptual:
  [valor] → ¿pertenece a su progresión? → CUMPLE / OVERRIDE L1 / OVERRIDE L2

LEY 2 — Coherencia Fractal:
  padding interno [valor] vs gap externo [valor] → CUMPLE / VIOLA

LEY 3 — Mutación Discreta:
  ¿el componente tiene comportamiento responsive? → CUMPLE / REVISAR

DEUDA TÉCNICA DETECTADA:
  [lista de valores que no pertenecen a ninguna progresión de FLOW³]

OVERRIDES NECESARIOS:
  [lista de @override-id propuestos con justificación]
```

**⏸ PAUSA** — Presentar auditoría al humano y esperar confirmación antes de continuar.

---

## FASE 3 — CATEGORIZACIÓN + MAPEO DE TOKENS (Architect)

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CATEGORIZACIÓN · [NOMBRE DEL COMPONENTE]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Categoría:  [01-08 · nombre]
Tipo:       [atómico / compuesto / contenedor / layout / módulo / overlay / animación / estado]
Layer:      [L1 / L2 / L3 / L1+L2+L3 / Global]
Carpeta:    src/components/[categoria]/[NombreComponente]/

MAPEO DE TOKENS:
┌─────────────────────┬──────────────────────────┬───────┬────────────────┐
│ Valor actual        │ Token FLOW³               │ Capa  │ Acción         │
├─────────────────────┼──────────────────────────┼───────┼────────────────┤
│ [valor de Figma]    │ var(--flow-*)            │ L1/L2 │ reemplazar     │
│ [valor sin token]   │ @override-id: L1-[desc]  │ L1    │ override       │
│ [color de marca]    │ var(--flow-action-bg)    │ L2    │ reemplazar     │
└─────────────────────┴──────────────────────────┴───────┴────────────────┘

INTERFACE TypeScript propuesta:
  interface [Nombre]Props {
    [props con tipos]
  }
```

**⏸ PAUSA** — Presentar categorización y mapeo al humano y esperar confirmación antes de continuar.

---

## FASE 4 — CONSTRUCCIÓN (Builder + Validator + Documenter)

Con las 3 fases anteriores aprobadas, ejecutar en orden:

1. **Builder** → SKILL: create-component  
   Usando exactamente el mapeo de tokens aprobado en Fase 3.  
   Sin tokens L3, sin valores hardcodeados sin @override-id.

2. **Validator** → SKILL: validate-component  
   Si hay bloqueos → regresar al Builder, no continuar.

3. **Documenter** → SKILL: generate-docs  
   Mínimo 3 stories con mock data de subastas.

**⏸ PAUSA** — Mostrar archivos creados y esperar confirmación antes de Fase 5.

---

## FASE 5 — PÁGINA POLARIS (Documenter)

Crear la página de documentación del componente al estilo Shopify Polaris.  
**Archivo:** `src/pages/docs/[categoria]/[NombreComponente].docs.tsx`

### Estructura obligatoria de la página

1. **Header**  
   Breadcrumb: FLOW³ · [Categoría] · [Nombre] · Título + descripción · Badges: Categoría · Tipo · Layer

2. **Preview principal**  
   Área de render con el componente en estado default · Controles de props interactivos (variant, size, disabled, isLoading) · Actualización en tiempo real

3. **Variantes**  
   Una sección por cada variante principal · Preview + código copiable debajo

4. **Tamaños**  
   Todos los tamaños en una fila comparativa

5. **Estados**  
   Grid con todos los estados: default, hover, focus, disabled, loading

6. **En contexto**  
   2–3 ejemplos con datos reales de Subastop (mock: Toyota Hilux 2021 / Ford Ranger 2020 / VW Amarok 2022)

7. **Tabla de tokens**  
   Token | Capa | Valor | Uso en este componente

8. **Guidelines**  
   ✓ Cuándo usar · ✗ Cuándo NO usar · Ejemplos de texto recomendados vs evitar

9. **Lo que no hacer**  
   Antipatrones visuales

**⏸ PAUSA FINAL** — Revisión humana completa antes de merge.

---

## Resumen del workflow

| Fase | Nombre          | Entregable                         |
|------|-----------------|------------------------------------|
| 1    | Specsheet       | Qué existe en Figma (sin limpiar)  |
| 2    | Auditoría       | Cumplimiento Leyes + overrides     |
| 3    | Categorización  | Dónde vive + mapeo de tokens       |
| 4    | Construcción    | React + TS white label + stories   |
| 5    | Página Polaris  | Documentación navegable            |

Cada fase tiene su pausa. El humano controla el avance.
