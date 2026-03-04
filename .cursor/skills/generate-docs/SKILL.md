---
name: generate-docs
description: Generates FLOW³ component documentation: Storybook stories (min 3, including ConDatosReales with auction mock data), token table, and Guidelines. Use when the Documenter runs after validate-component is approved, or when the user asks for component docs or Storybook stories.
---

# FLOW³ · SKILL: Generar Documentación

Invocada por: Documenter · Precondiciones: validate-component aprobado sin bloqueos · Versión: 1.0 · Subastop S.A.C. · 2026

---

## PASO 1 — Leer el componente

Antes de generar documentación, leer y extraer (no inventar):

1. **`[NombreComponente].tsx`** → props, estados, tag semántico raíz
2. **`[NombreComponente].module.css`** → todos los `var(--flow-*)` usados
3. **Reporte del Validator** → overrides registrados (`@override-id`)

Solo documentar lo que existe en el código.

---

## PASO 2 — Generar `[NombreComponente].stories.tsx`

Estructura obligatoria:

```tsx
// [NombreComponente].stories.tsx
// FLOW³ · Docs: [NombreComponente]

import type { Meta, StoryObj } from '@storybook/react'
import { [NombreComponente] } from './[NombreComponente]'

const meta: Meta<typeof [NombreComponente]> = {
  title: 'FLOW³/[Categoria]/[NombreComponente]',
  component: [NombreComponente],
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[descripción extraída del .tsx]'
      }
    }
  }
}

export default meta
type Story = StoryObj<typeof [NombreComponente]>

export const Default: Story = {
  args: {
    // props con valores por defecto
  }
}

export const [NombreVariante]: Story = {
  args: {
    // props de la variante
  }
}

export const ConDatosReales: Story = {
  args: {
    // mock data de subastas (ver abajo)
  }
}
```

**Reglas:**

- Mínimo 3 stories. La tercera **siempre** es `ConDatosReales` con mock data de subastas.
- No usar Lorem Ipsum ni datos genéricos.
- `title` debe seguir: `FLOW³/[Categoria]/[NombreComponente]` (Categoria = nombre de carpeta, ej. `contenedores`).

**Mock data de subastas (usar en ConDatosReales):**

| Campo   | Valores ejemplo |
|--------|------------------|
| Marcas | Toyota Hilux 2021, Ford Ranger 2020, VW Amarok 2022 |
| Precios| base $18,500 / puja $21,300 |
| Estados| activa, cerrada, proxima, cancelada |

---

## PASO 3 — Generar tabla de tokens usados

Para cada token en `.module.css` (y cada override), documentar en el story o en docs:

```markdown
| Token | Capa | Valor | Uso en componente |
|-------|------|-------|-------------------|
| --flow-space-13 | L1 | 13px | padding interno |
| --flow-action-bg | L2 | neutral-9 | fondo del botón |
| [override-id] | Override | [valor] | [razón] |
```

Incluir todos los `var(--flow-*)` y todos los `@override-id` del reporte del Validator.

---

## PASO 4 — Generar sección Guidelines

Documentar en la descripción del componente en Storybook (o en `parameters.docs.description.component` / página Polaris):

```markdown
## Cuándo usar [NombreComponente]
- [caso de uso 1]
- [caso de uso 2]

## Cuándo NO usar [NombreComponente]
- [caso donde no aplica]
- [alternativa recomendada]

## Categoría · Tipo · Layer
- Categoría: [01-08 · nombre]
- Tipo: [atómico/compuesto/contenedor/layout/módulo/overlay/animación/estado]
- Layer: [L1/L2/L3/Global]
```

---

## PASO 5 — Verificar completitud

- [ ] Story `Default` existe y renderiza sin errores
- [ ] Mínimo 3 stories generadas
- [ ] Story `ConDatosReales` usa mock data de subastas (marcas, precios, estados)
- [ ] Tabla de tokens completa (todos los `var(--flow-*)` documentados)
- [ ] Overrides documentados con su `@override-id`
- [ ] Sección Guidelines con cuándo usar y cuándo no
- [ ] `title` de Storybook: `FLOW³/[Categoria]/[NombreComponente]`

---

## Postcondiciones

- [ ] `[NombreComponente].stories.tsx` generado y válido
- [ ] Storybook puede renderizar todas las stories sin errores
- [ ] Documenter notifica al Orchestrator que el componente está completo
- [ ] Componente listo para revisión humana final antes de merge
