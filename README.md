# FLOW³ Design System

Design system estático (HTML + CSS) white-label para Subastop S.A.C. Inspirado en Shopify Polaris.

## Requisitos

- **Node.js** 18+ (recomendado 20 LTS)
- **npm** 9+

## Levantar el sitio de documentación

1. Instalar dependencias (una sola vez):

   ```bash
   npm install
   ```

2. Construir tokens y servir el sitio desde la raíz del repo:

   ```bash
   npm run preview
   ```

3. Abrir en el navegador:

   ```text
   http://localhost:4174
   ```

El sitio usa únicamente `tokens/build/flow3-variables.css` y `styles/base.css`. Todas las páginas documentan FLOW³ usando el propio sistema de tokens.

## Scripts

| Script | Descripción |
|--------|-------------|
| `npm run build:tokens` | Compila los tokens desde `tokens/src/*.json` a `tokens/build/flow3-variables.css` |
| `npm run serve` | Sirve el proyecto en http://localhost:4174 (raíz = `/`) |
| `npm run preview` | Ejecuta `build:tokens` y luego `serve` |

## Estructura relevante

- **tokens/src/** — Fuentes de tokens (W3C Design Tokens): `primitives.json`, `semantic.json`, `brand.json`
- **tokens/build/flow3-variables.css** — CSS generado (no editar a mano)
- **styles/base.css** — Layout global del sitio de documentación (header, sidebar, TOC, ButtonCTA, etc.).
- **index.html** — Home del sitio FLOW³.
- **foundations/index.html** — Fundamentos: Leyes y Principios.
- **tokens/index.html** — Explorer de tokens.
- **components/index.html** — Índice de las 8 categorías de componentes.
- **components/accionables/button-cta.html** — Página de detalle de ButtonCTA (Accionables).

## Rutas del sitio

- `/` → home del design system
- `/foundations/` → Leyes y Principios
- `/tokens/` → explorer de tokens
- `/components/` → índice de componentes
- `/components/accionables/button-cta.html` → página del componente ButtonCTA

El servidor debe ejecutarse **desde la raíz del proyecto** para que las rutas absolutas (`/tokens/build/flow3-variables.css`, `/styles/base.css`, `/components/...`) resuelvan correctamente.
