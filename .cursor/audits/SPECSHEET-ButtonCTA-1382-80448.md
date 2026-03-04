# SPECSHEET · Button / Clickable / CTA

**Fuente:** Figma node-id=1382-80448  
**Fecha:** 2026-03-02  
**Frame en Figma:** Button (210×40 px)

---

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SPECSHEET · Button / Clickable / CTA
Fuente: Figma node-id=1382-80448
Fecha: 2026-03-02
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

VARIANTES DECLARADAS EN FIGMA:
  · Default (solo texto)
  · Con "Trailing icon" (slot oculto por defecto; frame id 1382:80451, hidden=true)
    — Ícono: instance "Subastop" 25×25 px en posición trailing

ESTADOS:
  · Default (único estado explícito en este nodo)
  · Hover / Focus / Disabled / Loading: no definidos en este frame (inferir de sistema)

VALORES VISUALES EXACTOS:
  Color fondo:        Gradiente lineal (no color plano)
                      linear-gradient(122.29deg, rgb(255, 1, 157) 0.43%, rgb(0, 14, 140) 81.46%)
  Color texto:        var(--text/neutral-inverse, #fafafc)
  Color borde:        1px solid white (border blanco)
  Border radius:      var(--corner-radius/full, 2584px) — pill
  Padding:            top 5px, right 15px, bottom 5px, left 15px
                      (py: var(--spacer/5, 5px), px: var(--spacer/15, 15px))
  Gap interno:        5px (var(--spacer/5, 5px)) entre texto e ícono
  Font size:          15px
  Font weight:        500 (Medium)
  Line height:        1.23
  Letter spacing:     0.8 (Figma) / 0.12px (en código: tracking)
  Sombra:             Shadow Levels/Drop/Light Surfaces/Small 05
                      Effect: DROP_SHADOW, color #00095721, offset (0, 3), radius 8, spread 1
                      → 0px 3px 8px 1px rgba(0, 9, 87, 0.13)
  Transición:         ninguna definida en este nodo

PROPS IMPLÍCITAS (inferidas de las variantes):
  · children (texto del botón)
  · trailingIcon (opcional; cuando se muestra, ícono 25×25 a la derecha)
  · variant: solo "primary" visible en este nodo (gradiente + overlay)
  · size: fijo en este frame (210×40)

NOTAS DEL DISEÑO:
  · Capas múltiples:
    1) Fondo: gradiente lineal 122.29° (magenta #FF019D → azul #000E8C).
    2) Overlay: gradiente vertical from rgba(255,255,255,0.49) to rgba(0,0,0,0.12)
       con mix-blend-mode: overlay (Figma: "Gradients/Degraded outline glow").
  · Borde blanco 1px sólido alrededor del pill.
  · Tipografía: Body/Medium - Medium (Roboto, 15px, weight 500, line-height 1.23).
  · El slot "Trailing icon" existe pero está hidden=true; el componente admite ícono opcional.
```

---

**⏸ PAUSA — FASE 1 completada.**  
Revisa el Specsheet y confirma para continuar a **FASE 2 — Auditoría**.
