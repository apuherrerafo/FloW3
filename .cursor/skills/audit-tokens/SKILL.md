---
name: audit-tokens
description: Audits FLOW³ token usage across the repository: hardcoded values, Ley 2 violations, taxonomy consistency, docs-code sync, and SubasCars migration. Use for weekly audits, pre-release checks, technical debt suspicion, after UI Kit migration to FLOW³, or when the Quality Checker or Architect requests a full token audit.
---

# FLOW³ · SKILL: Auditar Tokens

Invocada por: Quality Checker · Precondiciones: ninguna — puede ejecutarse en cualquier momento · Versión: 1.0 · Subastop S.A.C. · 2026

---

## Cuándo ejecutar esta skill

- Auditoría semanal del repositorio completo
- Antes de cualquier release
- Cuando se sospecha acumulación de deuda técnica
- Después de migrar componentes del UI Kit de SubasCars a FLOW³
- Cuando el Architect lo solicite

---

## PASO 1 — Escanear valores hardcodeados

Buscar en **todos** los archivos `.module.css` y `.tsx` del proyecto (p. ej. `src/**/*.module.css`, `src/**/*.tsx`).

### Crítico — reportar con ubicación exacta (archivo + línea)

| Patrón | Búsqueda | Excepciones |
|--------|----------|-------------|
| Colores hex | `#[0-9a-fA-F]{3,6}` | Ninguna |
| rgb/hsl/oklch directos | `rgb(`, `hsl(`, `oklch(` sin `var()` | Ninguna |
| px sin var() | `[0-9]+px` | `0px`, `1px` en borders |
| rem sin var() | `[0-9.]+rem` sin `var()` | Ninguna |
| Tokens L3 en componentes | `var(--subascars-` | Ninguna |
| Tokens inexistentes | Cualquier `var(--flow-*)` no definido en `tokens/build/flow3-variables.css` | — |

**Acción:** Usar `Grep` (o búsqueda equivalente) con los patrones anteriores. Para tokens inexistentes, extraer todos los `--flow-*` usados en componentes y contrastar con las definiciones en `flow3-variables.css`.

### Advertencia — documentar, no bloquear

- Override L1 sin descripción (comentario vacío o solo `@override-id`)
- Override L2 con `@expires` vencido (fecha &lt; hoy)
- Override L2 sin `@expires` declarado

---

## PASO 2 — Verificar Ley 2 en todo el repositorio

Para cada componente con composición (tiene padding y está dentro de un contenedor con gap):

1. Extraer valor de spacing **interno** (padding del componente)
2. Extraer valor de spacing **externo** (gap del contenedor que lo envuelve — puede estar en el mismo `.module.css` o en el padre)
3. Verificar: **interno ≤ externo**

Generar lista de violaciones con **archivo y línea** exactos. Si el gap está en otro archivo (p. ej. página o layout), indicar ambos archivos.

---

## PASO 3 — Verificar consistencia de taxonomía

Para cada componente en `src/components/`:

- [ ] Tiene `data-flow-category` declarado (en el elemento raíz del .tsx)
- [ ] Tiene `data-flow-type` declarado
- [ ] Tiene `data-flow-layer` declarado
- [ ] Está en la **carpeta correcta** según su categoría
- [ ] Su layer es **compatible** con su categoría

### Categorías y layers válidos

| Carpeta | Layers válidos |
|---------|----------------|
| accionables | L2, L3 |
| input-captura | L2, L3 |
| navegacionales | L1, L2 |
| informativos | L2, L3 |
| contenedores | L2, L3 |
| transaccionales | L1+L2+L3 |
| overlays-estados | Global |
| animaciones-feedback | Global |

Reportar: componentes en carpeta incorrecta, componentes sin atributos `data-flow-*`, y layers incompatibles con categoría.

---

## PASO 4 — Verificar sincronía docs ↔ código

Para cada componente en `src/components/`:

- [ ] Existe `[NombreComponente].stories.tsx`
- [ ] Todas las props del `.tsx` están documentadas en stories (args/controls o tabla)
- [ ] Tabla de tokens en docs (si existe) coincide con tokens usados en `.module.css`
- [ ] No hay props documentadas que ya no existen en el código

Reportar componentes con docs faltantes, props no documentadas o documentación obsoleta.

---

## PASO 5 — Auditoría especial: componentes migrados de SubasCars

Para componentes que vienen del UI Kit original (identificar por historial, comentarios o convención del equipo):

- [ ] No quedan referencias a colores de marca hardcodeados
- [ ] No quedan tokens L3 (`--subascars-*`) dentro del componente
- [ ] El componente funciona sin el tema SubasCars aplicado
- [ ] Renderiza correctamente en modo white label (sin `data-theme`)

Listar componentes con residuos de marca o que fallan en white label.

---

## PASO 6 — Emitir reporte de auditoría

Usar el siguiente formato. Guardar el reporte (p. ej. en `.cursor/audits/` o como archivo en la raíz acordada) y escalar críticos al Architect.

```markdown
QUALITY CHECKER · REPORTE DE AUDITORÍA
Fecha: [YYYY-MM-DD]
Scope: [repositorio completo | lista de componentes auditados]

CRÍTICOS (bloquean release):
  [N] valores hardcodeados sin @override-id
  - [archivo:línea] → [valor encontrado]
  - ...

  [N] violaciones de Ley 2
  - [archivo] → interno: [valor] / externo: [valor]
  - ...

  [N] referencias a tokens L3 en componentes
  - [archivo:línea] → [token encontrado]
  - ...

ADVERTENCIAS:
  [N] overrides sin @expires
  [N] overrides con @expires vencido
  [N] componentes sin documentación (stories)

TAXONOMÍA:
  [N] componentes en carpeta incorrecta
  [N] componentes sin data-flow-* attributes
  - [lista si aplica]

MIGRACIÓN SubasCars → FLOW³:
  [N] componentes completamente migrados
  [N] componentes con residuos de marca
  - [lista de componentes pendientes]

ESTADO GENERAL: APROBADO | BLOQUEADO
Próxima auditoría sugerida: [fecha]
```

**ESTADO GENERAL:** BLOQUEADO si hay al menos un ítem en CRÍTICOS. APROBADO en caso contrario.

---

## Postcondiciones

- [ ] Reporte emitido y guardado en ubicación acordada
- [ ] Críticos escalados al Architect inmediatamente
- [ ] Advertencias documentadas para próximo sprint
- [ ] Si hay críticos → release bloqueado hasta resolución

---

## Referencia rápida: tokens L1/L2

Los componentes solo pueden usar tokens definidos en `tokens/build/flow3-variables.css` (capas L1 y L2). Cualquier `var(--flow-*)` usado en un `.module.css` debe existir en ese archivo. Los temas L3 (p. ej. `--subascars-*`) se aplican a nivel de app, no dentro de componentes FLOW³.
