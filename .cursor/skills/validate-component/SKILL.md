---
name: validate-component
description: Validates FLOW³ components before merge: file structure, tokens (Ley 1), fractal spacing (Ley 2), TypeScript, accessibility, and discrete mutation (Ley 3). Use when the Validator runs, after create-component completes, or when the user asks for component validation or pre-merge checklist.
---

# FLOW³ · SKILL: Validar Componente

Invocada por: Validator · Precondiciones: Skill create-component completada sin errores · Versión: 1.0 · Subastop S.A.C. · 2026

---

## PASO 1 — Verificar estructura de archivos

- [ ] Existe `[NombreComponente].tsx`
- [ ] Existe `[NombreComponente].module.css`
- [ ] Existe `[NombreComponente].stories.tsx`
- [ ] Existe `[NombreComponente].test.tsx`
- [ ] Existe `index.ts`
- [ ] Todos en `src/components/[categoria]/[NombreComponente]/`

Si falta algún archivo → **BLOQUEAR** y notificar al Builder.

---

## PASO 2 — Validar tokens (Ley 1)

Escanear `[NombreComponente].module.css` buscando:

**BLOQUEOS** (impiden avance):

- Valores hex sin `@override-id` → ej: `color: #1a1a1a`
- Valores rgb/hsl sin `@override-id` → ej: `color: rgb(255,0,0)`
- Valores px hardcodeados sin `@override-id` → ej: `padding: 14px`
- Referencias a tokens L3/tema → ej: `var(--subascars-*)`
- Tokens inexistentes en `tokens/build/flow3-variables.css`

**WARNINGS** (documentar, no bloquean):

- Override L1 sin descripción clara
- Override L2 con `@expires` vencido → escalar a Architect

---

## PASO 3 — Validar Ley 2 (Coherencia Fractal)

Verificar que **spacing interno ≤ spacing externo** en toda composición.

**Método:**

1. Identificar el padding/gap interno del componente
2. Identificar el gap del contenedor padre (si aplica)
3. Confirmar que interno ≤ externo

**Válido:**

```css
.card { padding: var(--flow-space-13); }  /* interno: 13px */
.grid { gap:     var(--flow-space-21); }  /* externo: 21px ✓ */
```

**Inválido → BLOQUEAR:**

```css
.card { padding: var(--flow-space-21); }  /* interno: 21px */
.grid { gap:     var(--flow-space-13); }  /* externo: 13px ✗ */
```

---

## PASO 4 — Validar TypeScript

- [ ] Interface `[Nombre]Props` existe y está tipada
- [ ] 0 usos de `any` sin comentario justificativo
- [ ] 0 usos de `unknown` sin type guard
- [ ] Export nombrado (no default export)
- [ ] `data-flow-category`, `data-flow-type`, `data-flow-layer` presentes en el componente
- [ ] 0 errores de compilación TypeScript

---

## PASO 5 — Validar HTML semántico y accesibilidad

- [ ] Tag raíz es semántico (no `<div>` innecesario)
- [ ] Imágenes tienen `alt=""` o alt descriptivo
- [ ] Íconos funcionales tienen `aria-label`
- [ ] Inputs tienen label asociado
- [ ] Estados de foco no eliminados (no `outline: none` sin reemplazo)
- [ ] Roles ARIA correctos según categoría del componente

---

## PASO 6 — Validar Ley 3 (Mutación Discreta)

Para componentes que cambian en responsive:

- [ ] El componente NO se encoge — muta a variante alternativa
- [ ] La variante mobile mantiene proporciones intactas de su Kit
- [ ] No hay `transform: scale()` ni `font-size` decreciente sin `clamp()`

---

## PASO 7 — Emitir reporte

### Si hay BLOQUEOS

Usar este formato exacto:

```text
VALIDATOR · BLOQUEADO
Componente: [NombreComponente]
Paso fallido: [número y nombre del paso]
Problemas encontrados:
  - [descripción exacta del problema + línea de código]
  - [...]
Acción requerida: corregir antes de continuar.
```

### Si no hay bloqueos

```text
VALIDATOR · APROBADO
Componente: [NombreComponente]
Categoría: [nombre] · Tipo: [tipo] · Layer: [layer]
Overrides registrados: [cantidad] — [lista de @override-id]
Warnings: [cantidad] — [lista si existen]
Estado: listo para generate-docs
```

---

## Postcondiciones

- [ ] Reporte emitido (aprobado o bloqueado)
- [ ] Si bloqueado → Builder notificado con descripción exacta
- [ ] Si aprobado → Documenter puede iniciar generate-docs
- [ ] Reporte guardado en historial de la sesión
