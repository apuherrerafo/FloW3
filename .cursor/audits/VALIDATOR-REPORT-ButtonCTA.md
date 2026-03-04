# VALIDATOR · Reporte ButtonCTA

**Componente:** ButtonCTA  
**Fecha:** 2026-03-02

---

```
VALIDATOR · APROBADO
Componente: ButtonCTA
Categoría: accionables · Tipo: atomico · Layer: L3
Overrides registrados: 3 — L1-button-cta-padding-inline, L1-button-cta-gradient-angle, L2-button-cta-overlay
Warnings: 0
Estado: listo para generate-docs
```

## Verificación por paso

- **PASO 1 — Estructura:** ✓ ButtonCTA.tsx, ButtonCTA.module.css, ButtonCTA.stories.tsx, ButtonCTA.test.tsx, index.ts en src/components/accionables/ButtonCTA/
- **PASO 2 — Tokens (Ley 1):** ✓ Sin hex/rgb sin override; 15px con @override-id; oklch en overlay con @override-id L2 + @expires; sin --subascars-*; tokens existen en flow3-variables.css
- **PASO 3 — Ley 2:** ✓ Padding interno (5px, 15px) ≤ gap externo típico (≥ 8/13/21)
- **PASO 4 — TypeScript:** ✓ ButtonCTAProps, export nombrado, data-flow-category/type/layer
- **PASO 5 — Accesibilidad:** ✓ Tag <button>, focus-visible con outline, aria-busy cuando isLoading
- **PASO 6 — Ley 3:** ✓ N/A (sin mutación responsive en diseño)
