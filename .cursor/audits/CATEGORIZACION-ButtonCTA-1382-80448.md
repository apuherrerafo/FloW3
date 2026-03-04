# CATEGORIZACIÓN · Button / Clickable / CTA

**Componente:** ButtonCTA  
**Specsheet:** SPECSHEET-ButtonCTA-1382-80448.md  
**Auditoría:** AUDITORIA-ButtonCTA-1382-80448.md  
**Fecha:** 2026-03-02

---

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CATEGORIZACIÓN · ButtonCTA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Categoría:  01 · Accionables
Tipo:      atómico
Layer:     L3
Carpeta:   src/components/accionables/ButtonCTA/

MAPEO DE TOKENS:
┌─────────────────────────────┬──────────────────────────────┬───────┬────────────────────┐
│ Valor actual                 │ Token FLOW³                  │ Capa  │ Acción              │
├─────────────────────────────┼──────────────────────────────┼───────┼────────────────────┤
│ Gradiente marca (colores)    │ --flow-brand-action-bg       │ L2    │ reemplazar          │
│                             │ --flow-brand-action-bg-hover │ L2    │ reemplazar          │
│ Color texto #fafafc         │ --flow-brand-action-text     │ L2    │ reemplazar          │
│ Borde blanco 1px            │ --flow-brand-action-text     │ L2    │ reemplazar          │
│ Border radius pill 2584px   │ --flow-radius-full           │ L1    │ reemplazar          │
│ Padding block 5px           │ --flow-space-xs              │ L1    │ reemplazar          │
│ Padding inline 15px         │ @override-id: L1-button-cta-  │ L1    │ override            │
│                             │ padding-inline (15px)        │       │                    │
│ Gap 5px                     │ --flow-space-xs             │ L1    │ reemplazar          │
│ Font size 15px              │ --flow-text-body-md          │ L2    │ reemplazar          │
│ Font weight 500             │ (valor 500 en CSS)           │ —     │ reemplazar          │
│ Line height 1.23            │ (valor en CSS)               │ —     │ reemplazar          │
│ Letter spacing 0.02em       │ (valor en CSS)               │ —     │ reemplazar          │
│ Sombra (neutra)             │ --flow-shadow-md             │ L1    │ reemplazar          │
│ Ángulo gradiente 122.29°    │ @override-id: L1-button-cta- │ L1    │ override            │
│                             │ gradient-angle (122deg)      │       │                    │
│ Overlay 49% / 12% blend     │ @override-id: L2-button-cta- │ L2    │ override + @expires │
│                             │ overlay                      │       │                    │
│ Transición hover            │ --flow-duration-fast         │ L1    │ reemplazar          │
│ Focus ring                  │ --flow-color-border-focus    │ L2    │ reemplazar          │
│ Min height touch            │ --flow-space-touch           │ L1    │ reemplazar          │
└─────────────────────────────┴──────────────────────────────┴───────┴────────────────────┘

INTERFACE TypeScript propuesta:

  interface ButtonCTAProps {
    children: React.ReactNode
    trailingIcon?: React.ReactNode
    variant?: 'primary' | 'secondary'
    size?: 'sm' | 'md' | 'lg'
    disabled?: boolean
    isLoading?: boolean
    type?: 'button' | 'submit' | 'reset'
    className?: string
    onClick?: React.MouseEventHandler<HTMLButtonElement>
    'aria-label'?: string
  }
```

---

**⏸ PAUSA — FASE 3 completada.**  
Revisa categorización y mapeo y confirma para continuar a **FASE 4 — Construcción** (Builder → Validator → Documenter).
