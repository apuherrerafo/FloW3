# AUDITORÍA · Button / Clickable / CTA

**Componente:** Button / Clickable / CTA  
**Specsheet:** SPECSHEET-ButtonCTA-1382-80448.md  
**Fecha:** 2026-03-02

---

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
AUDITORÍA · Button / Clickable / CTA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

LEY 1 — Progresión Perceptual:
  · Padding vertical 5px     → Fibonacci F5 (5)                    → CUMPLE
  · Padding horizontal 15px  → No está en Fibonacci (entre 13 y 21)  → OVERRIDE L1
  · Gap 5px                  → Fibonacci F5                        → CUMPLE
  · Border radius full       → Semántico pill (9999px en FLOW³)    → CUMPLE
  · Font size 15px           → Minor Third usa clamp; 15px ≈ --flow-text-sm → CUMPLE (token más cercano)
  · Font weight 500          → Sin progresión obligatoria          → CUMPLE
  · Sombra blur 8, offset 3  → Blur 8 en escala ×2; 3 Fibonacci    → CUMPLE
  · Sombra color #00095721    → Tinte azul marca, no neutro        → OVERRIDE L2 (opcional; usar --flow-shadow-md neutro si no se requiere tinte)
  · Ángulo gradiente 122.29° → No pertenece a progresión          → OVERRIDE L1
  · Overlay opacidades 0.49 / 0.12 → No en progresión              → OVERRIDE L2
  · Transición (hover)       → Añadir 100ms/200ms (convencional)   → CUMPLE

LEY 2 — Coherencia Fractal:
  · Padding interno: 5px (block), 13px o 15px (inline si mapeamos a token o override).
  · Gap externo típico del contenedor donde vive el botón: ≥ 8px o 13px (--flow-space-sm / --flow-space-md).
  · 5 ≤ 8 y 5 ≤ 13 → CUMPLE (vertical).
  · 13 ≤ 13 o 21; si se usa 15px (override) → contenedor debe tener gap ≥ 15 (ej. 21px) → CUMPLE si se documenta.

LEY 3 — Mutación Discreta:
  · El nodo Figma no define comportamiento responsive (un solo tamaño 210×40).
  · En FLOW³ el componente puede exponer tamaños sm/md/lg; en viewports pequeños no debe comprimirse, sino mutar a variante más compacta si se define en el futuro.
  → CUMPLE / N/A (sin mutación definida en diseño).

DEUDA TÉCNICA DETECTADA:
  · 15px padding horizontal (no Fibonacci).
  · Ángulo de gradiente 122.29° (no estándar).
  · Opacidades del overlay 0.49 y 0.12 (fijas).
  · Sombra con color tintado #00095721 (opcional: sustituir por neutro).

OVERRIDES NECESARIOS:
  · @override-id: L1-button-cta-padding-inline
    Justificación: Figma usa 15px; entre F7 (13) y F8 (21). Fidelidad al diseño.
  · @override-id: L1-button-cta-gradient-angle
    Justificación: Gradiente 122.29° (Figma Gradients/Degraded-Surfaces). No hay token de ángulo.
  · @override-id: L2-button-cta-overlay
    Justificación: Overlay blanco→negro 49%/12% + mix-blend-overlay. @expires: 2026-12-01.
  · (Opcional) Sombra: usar var(--flow-shadow-md) sin tinte → CUMPLE sin override; si se requiere tinte de marca → OVERRIDE L2 con @expires.
```

---

**⏸ PAUSA — FASE 2 completada.**  
Revisa la auditoría y confirma para continuar a **FASE 3 — Categorización + Mapeo de tokens**.
