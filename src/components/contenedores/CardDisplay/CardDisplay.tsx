// CardDisplay.tsx
// FLOW³ · Categoría: 05 Contenedores · Tipo: contenedor · Layer: L2
// Figma node-id=2217-104071 (Card Display)

import React from 'react'
import styles from './CardDisplay.module.css'

export interface CardDisplayProps {
  /** URL de la imagen principal */
  imageSrc: string
  /** Texto alternativo de la imagen */
  imageAlt: string
  /** Título principal (ej. "Marca Año") */
  title: string
  /** Subtítulo (ej. "Modelo") */
  subtitle?: string
  /** Kilometraje o métrica (ej. "00,000 KM") */
  mileage?: string
  /** Valor del precio (ej. "US$ 102,700") */
  priceValue: string
  /** Etiqueta del precio (ej. "Precio Base") */
  priceLabel?: string
  /** Contenido opcional sobre la imagen, esquina superior izquierda (badges, indicadores) */
  topLeftSlot?: React.ReactNode
  /** Contenido opcional sobre la imagen, esquina inferior derecha (contadores, acciones) */
  actionsSlot?: React.ReactNode
  /** Ícono o elemento opcional junto al precio */
  priceIcon?: React.ReactNode
  className?: string
  readonly 'data-flow-category'?: string
  readonly 'data-flow-type'?: string
  readonly 'data-flow-layer'?: string
}

export function CardDisplay({
  imageSrc,
  imageAlt,
  title,
  subtitle,
  mileage,
  priceValue,
  priceLabel,
  topLeftSlot,
  actionsSlot,
  priceIcon,
  className,
  ...rest
}: CardDisplayProps) {
  return (
    <article
      className={[styles.root, className].filter(Boolean).join(' ')}
      data-flow-category="contenedores"
      data-flow-type="contenedor"
      data-flow-layer="L2"
      {...rest}
    >
      <div className={styles.imageWrap}>
        <img
          src={imageSrc}
          alt={imageAlt}
          className={styles.image}
          loading="lazy"
          decoding="async"
        />
        {topLeftSlot ? (
          <div className={styles.topLeft} aria-hidden="true">
            {topLeftSlot}
          </div>
        ) : null}
        {actionsSlot ? (
          <div className={styles.actions} aria-hidden="true">
            {actionsSlot}
          </div>
        ) : null}
      </div>

      <div className={styles.content}>
        <header className={styles.header}>
          <h2 className={styles.title}>{title}</h2>
          {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
        </header>

        {mileage ? (
          <p className={styles.mileage}>{mileage}</p>
        ) : null}

        <div className={styles.priceBlock}>
          {priceIcon ? (
            <span className={styles.priceIcon} aria-hidden="true">
              {priceIcon}
            </span>
          ) : null}
          <div className={styles.priceContent}>
            <p className={styles.priceValue}>{priceValue}</p>
            {priceLabel ? (
              <p className={styles.priceLabel}>{priceLabel}</p>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  )
}
