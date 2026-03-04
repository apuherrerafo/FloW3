// ButtonCTA.docs.tsx
// FLOW³ · Página Polaris — ButtonCTA
// Fase 5 del workflow de migración

import React, { useState } from 'react'
import { ButtonCTA } from '../../../components/accionables/ButtonCTA'
import docStyles from './ButtonCTA.docs.module.css'

export function ButtonCTADocs() {
  const [variant, setVariant] = useState<'primary' | 'secondary'>('primary')
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('md')
  const [disabled, setDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [label, setLabel] = useState('Text button')

  return (
    <article className={docStyles.page}>
      {/* 1. Header */}
      <nav className={docStyles.breadcrumb} aria-label="Breadcrumb">
        <a href="/">FLOW³</a>
        <span aria-hidden> · </span>
        <a href="/docs/accionables">Accionables</a>
        <span aria-hidden> · </span>
        <span>ButtonCTA</span>
      </nav>
      <h1 className={docStyles.title}>ButtonCTA</h1>
      <p className={docStyles.description}>
        Botón CTA tipo pill con gradiente y overlay. Categoría 01 Accionables, tipo atómico, layer L3.
        Figma node-id=1382-80448. Solo tokens FLOW³ L1/L2; la marca se inyecta vía <code>--flow-brand-action-*</code>.
      </p>
      <div className={docStyles.badges}>
        <span className={docStyles.badge}>Categoría: Accionables</span>
        <span className={docStyles.badge}>Tipo: Atómico</span>
        <span className={docStyles.badge}>Layer: L3</span>
      </div>

      {/* 2. Preview principal */}
      <section className={docStyles.section} aria-labelledby="preview-heading">
        <h2 id="preview-heading" className={docStyles.sectionTitle}>Preview principal</h2>
        <p className={docStyles.sectionDesc}>
          Controles de props: el componente se actualiza en tiempo real.
        </p>
        <div className={docStyles.previewArea}>
          <ButtonCTA
            variant={variant}
            size={size}
            disabled={disabled}
            isLoading={isLoading}
          >
            {label}
          </ButtonCTA>
        </div>
        <div className={docStyles.controls}>
          <label className={docStyles.controlLabel}>
            <span>Variant</span>
            <select
              value={variant}
              onChange={(e) => setVariant(e.target.value as 'primary' | 'secondary')}
              className={docStyles.select}
              aria-label="Variante del botón"
            >
              <option value="primary">primary</option>
              <option value="secondary">secondary</option>
            </select>
          </label>
          <label className={docStyles.controlLabel}>
            <span>Size</span>
            <select
              value={size}
              onChange={(e) => setSize(e.target.value as 'sm' | 'md' | 'lg')}
              className={docStyles.select}
              aria-label="Tamaño del botón"
            >
              <option value="sm">sm</option>
              <option value="md">md</option>
              <option value="lg">lg</option>
            </select>
          </label>
          <label className={docStyles.controlLabel}>
            <input
              type="checkbox"
              checked={disabled}
              onChange={(e) => setDisabled(e.target.checked)}
              aria-label="Deshabilitado"
            />
            <span>Disabled</span>
          </label>
          <label className={docStyles.controlLabel}>
            <input
              type="checkbox"
              checked={isLoading}
              onChange={(e) => setIsLoading(e.target.checked)}
              aria-label="Cargando"
            />
            <span>Loading</span>
          </label>
          <label className={docStyles.controlLabel}>
            <span>Texto</span>
            <input
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              className={docStyles.input}
              aria-label="Texto del botón"
            />
          </label>
        </div>
      </section>

      {/* 3. Variantes */}
      <section className={docStyles.section} aria-labelledby="variantes-heading">
        <h2 id="variantes-heading" className={docStyles.sectionTitle}>Variantes</h2>
        <div className={docStyles.variantGrid}>
          <div className={docStyles.variantItem}>
            <span className={docStyles.variantLabel}>Primary</span>
            <div className={docStyles.previewSmall}>
              <ButtonCTA variant="primary">Text button</ButtonCTA>
            </div>
            <pre className={docStyles.code}><code>{'<ButtonCTA variant="primary">Text button</ButtonCTA>'}</code></pre>
          </div>
          <div className={docStyles.variantItem}>
            <span className={docStyles.variantLabel}>Secondary</span>
            <div className={docStyles.previewSmall}>
              <ButtonCTA variant="secondary">Secondary</ButtonCTA>
            </div>
            <pre className={docStyles.code}><code>{'<ButtonCTA variant="secondary">Secondary</ButtonCTA>'}</code></pre>
          </div>
        </div>
      </section>

      {/* 4. Tamaños */}
      <section className={docStyles.section} aria-labelledby="tamanos-heading">
        <h2 id="tamanos-heading" className={docStyles.sectionTitle}>Tamaños</h2>
        <div className={docStyles.sizesRow}>
          <div className={docStyles.sizeItem}>
            <span className={docStyles.variantLabel}>sm</span>
            <ButtonCTA size="sm">Small</ButtonCTA>
          </div>
          <div className={docStyles.sizeItem}>
            <span className={docStyles.variantLabel}>md</span>
            <ButtonCTA size="md">Medium</ButtonCTA>
          </div>
          <div className={docStyles.sizeItem}>
            <span className={docStyles.variantLabel}>lg</span>
            <ButtonCTA size="lg">Large</ButtonCTA>
          </div>
        </div>
      </section>

      {/* 5. Estados */}
      <section className={docStyles.section} aria-labelledby="estados-heading">
        <h2 id="estados-heading" className={docStyles.sectionTitle}>Estados</h2>
        <div className={docStyles.statesGrid}>
          <div className={docStyles.stateItem}>
            <span className={docStyles.variantLabel}>Default</span>
            <ButtonCTA>Default</ButtonCTA>
          </div>
          <div className={docStyles.stateItem}>
            <span className={docStyles.variantLabel}>Disabled</span>
            <ButtonCTA disabled>Disabled</ButtonCTA>
          </div>
          <div className={docStyles.stateItem}>
            <span className={docStyles.variantLabel}>Loading</span>
            <ButtonCTA isLoading>Loading</ButtonCTA>
          </div>
          <div className={docStyles.stateItem}>
            <span className={docStyles.variantLabel}>Con ícono</span>
            <ButtonCTA trailingIcon={<span aria-hidden>→</span>}>Ver más</ButtonCTA>
          </div>
        </div>
      </section>

      {/* 6. En contexto */}
      <section className={docStyles.section} aria-labelledby="contexto-heading">
        <h2 id="contexto-heading" className={docStyles.sectionTitle}>En contexto</h2>
        <p className={docStyles.sectionDesc}>
          Ejemplos con datos mock de Subastop.
        </p>
        <div className={docStyles.contextGrid}>
          <div className={docStyles.contextCard}>
            <p className={docStyles.contextTitle}>Toyota Hilux 2021</p>
            <p className={docStyles.contextMeta}>Puja actual: $21,300</p>
            <ButtonCTA>Pujar por Toyota Hilux 2021 · $21,300</ButtonCTA>
          </div>
          <div className={docStyles.contextCard}>
            <p className={docStyles.contextTitle}>Ford Ranger 2020</p>
            <p className={docStyles.contextMeta}>Puja actual: $18,500</p>
            <ButtonCTA>Pujar por Ford Ranger 2020 · $18,500</ButtonCTA>
          </div>
          <div className={docStyles.contextCard}>
            <p className={docStyles.contextTitle}>VW Amarok 2022</p>
            <p className={docStyles.contextMeta}>Puja actual: $24,100</p>
            <ButtonCTA trailingIcon={<span aria-hidden>→</span>}>Ver detalle y pujar</ButtonCTA>
          </div>
        </div>
      </section>

      {/* 7. Tabla de tokens */}
      <section className={docStyles.section} aria-labelledby="tokens-heading">
        <h2 id="tokens-heading" className={docStyles.sectionTitle}>Tabla de tokens</h2>
        <table className={docStyles.tokensTable}>
          <thead>
            <tr>
              <th>Token</th>
              <th>Capa</th>
              <th>Valor</th>
              <th>Uso en este componente</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><code>--flow-space-xs</code></td><td>L1</td><td>5px</td><td>Padding block, gap</td></tr>
            <tr><td><code>--flow-radius-full</code></td><td>L1</td><td>9999px</td><td>Pill</td></tr>
            <tr><td><code>--flow-text-body-md</code></td><td>L2</td><td>var(--flow-text-sm)</td><td>Font size</td></tr>
            <tr><td><code>--flow-brand-action-bg</code></td><td>L2</td><td>neutral-9</td><td>Gradiente inicio</td></tr>
            <tr><td><code>--flow-brand-action-bg-hover</code></td><td>L2</td><td>neutral-10</td><td>Gradiente fin</td></tr>
            <tr><td><code>--flow-brand-action-text</code></td><td>L2</td><td>neutral-1</td><td>Color texto y borde</td></tr>
            <tr><td><code>--flow-shadow-md</code></td><td>L1</td><td>0 4px 8px…</td><td>Sombra default</td></tr>
            <tr><td><code>--flow-shadow-lg</code></td><td>L1</td><td>0 8px 16px…</td><td>Sombra hover</td></tr>
            <tr><td><code>--flow-duration-fast</code></td><td>L1</td><td>100ms</td><td>Transición</td></tr>
            <tr><td><code>--flow-space-touch</code></td><td>L1</td><td>40px</td><td>Min height</td></tr>
            <tr><td>L1-button-cta-padding-inline</td><td>Override</td><td>15px</td><td>Padding inline (Figma)</td></tr>
            <tr><td>L1-button-cta-gradient-angle</td><td>Override</td><td>122deg</td><td>Ángulo gradiente</td></tr>
            <tr><td>L2-button-cta-overlay</td><td>Override</td><td>oklch 49%/12%</td><td>Overlay blend (@expires 2026-12-01)</td></tr>
          </tbody>
        </table>
      </section>

      {/* 8. Guidelines */}
      <section className={docStyles.section} aria-labelledby="guidelines-heading">
        <h2 id="guidelines-heading" className={docStyles.sectionTitle}>Guidelines</h2>
        <h3 className={docStyles.guidelineSubtitle}>Cuándo usar ButtonCTA</h3>
        <ul className={docStyles.guidelinesList}>
          <li>CTA principal en hero, banners o cards de acción.</li>
          <li>Un solo botón primary por bloque para no diluir la jerarquía.</li>
          <li>Etiqueta corta y clara (1–3 palabras o “Pujar por [vehículo] · [precio]”).</li>
        </ul>
        <h3 className={docStyles.guidelineSubtitle}>Cuándo NO usar ButtonCTA</h3>
        <ul className={docStyles.guidelinesList}>
          <li className={docStyles.guidelineNo}>No apilar varios botones primary seguidos.</li>
          <li className={docStyles.guidelineNo}>No usar primary para acciones secundarias o destructivas (usar secondary o variante danger).</li>
        </ul>
        <h3 className={docStyles.guidelineSubtitle}>Texto recomendado</h3>
        <p className={docStyles.sectionDesc}>
          ✓ «Pujar», «Ver más», «Pujar por Toyota Hilux 2021 · $21,300».  
          ✗ Evitar frases largas o genéricas tipo «Haz clic aquí para continuar».
        </p>
      </section>

      {/* 9. Lo que no hacer */}
      <section className={docStyles.section} aria-labelledby="antipatrones-heading">
        <h2 id="antipatrones-heading" className={docStyles.sectionTitle}>Lo que no hacer</h2>
        <ul className={docStyles.guidelinesList}>
          <li className={docStyles.guidelineNo}>No usar más de un ButtonCTA primary por sección.</li>
          <li className={docStyles.guidelineNo}>No reducir tamaño o padding por debajo del mínimo touch (40px).</li>
          <li className={docStyles.guidelineNo}>No quitar el focus visible (accesibilidad).</li>
          <li className={docStyles.guidelineNo}>No aplicar tokens L3 (--subascars-*) dentro del componente.</li>
        </ul>
      </section>
    </article>
  )
}
