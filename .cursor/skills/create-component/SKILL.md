---
name: create-component
description: Creates FLOW³ components following the standard procedure (folder structure, .tsx, .module.css, stories, tests, index). Use when the Builder creates a new component, when the user asks to add a component, or when Architect has approved category, type, and layer.
---

# FLOW³ · SKILL: Crear Componente

Invocada por: Builder · Precondiciones: Architect aprobó categoría + tipo + layer · Versión: 1.0

---

## Precondiciones — verificar antes de empezar

- [ ] Componente tiene categoría declarada (01-08)
- [ ] Componente tiene tipo declarado (atómico | compuesto | contenedor | layout | módulo | overlay | animación | estado)
- [ ] Componente tiene layer declarado (L1 | L2 | L3 | Global)
- [ ] Tokens necesarios existen en `tokens/build/flow3-variables.css`
- [ ] Nombre sigue PascalCase

Si alguna falla → notificar al Architect antes de continuar.

---

## Paso 1 — Verificar tokens disponibles

Revisar `tokens/build/flow3-variables.css` y confirmar que existen los tokens L1/L2 necesarios.

Si un valor no tiene token → NO hardcodear. Orden de preferencia:

1. Usar token semántico L2 existente más cercano
2. Usar token primitivo L1 directamente
3. Registrar Override con `@override-id` antes de continuar
4. Escalar al Architect si ninguna opción aplica

---

## Paso 2 — Crear estructura de carpeta

```
src/components/[categoria]/[NombreComponente]/
├── [NombreComponente].tsx
├── [NombreComponente].module.css
├── [NombreComponente].stories.tsx
├── [NombreComponente].test.tsx
└── index.ts
```

Mapeo categoría → carpeta:

| Categoría | Carpeta |
|-----------|---------|
| 01 | accionables |
| 02 | input-captura |
| 03 | navegacionales |
| 04 | informativos |
| 05 | contenedores |
| 06 | transaccionales |
| 07 | overlays-estados |
| 08 | animaciones-feedback |

---

## Paso 3 — Crear [NombreComponente].tsx

Estructura obligatoria:

```tsx
// [NombreComponente].tsx
// FLOW³ · Categoría: [nombre] · Tipo: [tipo] · Layer: [layer]

import styles from './[NombreComponente].module.css'

export interface [NombreComponente]Props {
  // props del componente
  className?: string
  readonly 'data-flow-category'?: string
  readonly 'data-flow-type'?: string
  readonly 'data-flow-layer'?: string
}

export function [NombreComponente]({
  className,
  ...props
}: [NombreComponente]Props) {
  return (
    <[tag-semantico]
      className={[styles.root, className].filter(Boolean).join(' ')}
      data-flow-category="[categoria]"
      data-flow-type="[tipo]"
      data-flow-layer="[layer]"
      {...props}
    />
  )
}
```

Reglas:

- Export nombrado (nunca default export)
- Interface `[Nombre]Props` explícita
- Tag HTML semántico según categoría (button, nav, section, etc.)
- NUNCA `any` sin justificación
- Incluir `data-flow-*` para trazabilidad

---

## Paso 4 — Crear [NombreComponente].module.css

Reglas:

- SOLO `var(--flow-*)` — capa L1 o L2 únicamente
- Spacing interno ≤ spacing externo (Ley 2)
- Valores fuera de progresión → `@override-id` obligatorio
- Si hay animaciones → incluir `@media (prefers-reduced-motion: reduce)`

```css
/* [NombreComponente].module.css */
/* FLOW³ · Categoría: [nombre] · Tipo: [tipo] */

.root {
  /* usar exclusivamente var(--flow-*) */
}
```

---

## Paso 5 — Validar componente

Invocar SKILL: **validate-component** (o ejecutar validación equivalente: Leyes 1–2, sin hardcodes, TypeScript sin errores).

NO continuar si hay bloqueos. Corregir todos los errores antes del Paso 6.

---

## Paso 6 — Crear index.ts

```ts
export { [NombreComponente] } from './[NombreComponente]'
export type { [NombreComponente]Props } from './[NombreComponente]'
```

---

## Paso 7 — Documentar en Storybook

Invocar SKILL: **generate-docs** (o generar `[NombreComponente].stories.tsx` con mínimo 3 variantes).

Solo ejecutar si validate-component no tiene bloqueos.

---

## Postcondiciones — verificar al finalizar

- [ ] 5 archivos existen: `.tsx`, `.module.css`, `.stories.tsx`, `.test.tsx`, `index.ts`
- [ ] 0 valores hardcodeados detectados
- [ ] 0 errores de TypeScript
- [ ] Validator aprobó sin bloqueos
- [ ] Storybook muestra mínimo 3 variantes

---

## En caso de error

Notificar al Orchestrator con el **paso exacto** donde ocurrió el error y el **motivo específico** antes de intentar continuar.
