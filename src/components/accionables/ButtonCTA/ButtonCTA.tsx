// ButtonCTA.tsx
// FLOW³ · Categoría: 01 Accionables · Tipo: atómico · Layer: L3
// Figma node-id=1382-80448

import React from 'react'
import styles from './ButtonCTA.module.css'

export interface ButtonCTAProps {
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
  readonly 'data-flow-category'?: string
  readonly 'data-flow-type'?: string
  readonly 'data-flow-layer'?: string
}

export function ButtonCTA({
  children,
  trailingIcon,
  variant = 'primary',
  size = 'md',
  disabled = false,
  isLoading = false,
  type = 'button',
  className,
  onClick,
  'aria-label': ariaLabel,
  ...rest
}: ButtonCTAProps) {
  const isDisabled = disabled || isLoading
  const sizeClass = size === 'sm' ? styles.sizeSm : size === 'lg' ? styles.sizeLg : styles.sizeMd
  const variantClass = variant === 'secondary' ? styles.variantSecondary : styles.variantPrimary

  return (
    <button
      type={type}
      className={[styles.root, variantClass, sizeClass, className].filter(Boolean).join(' ')}
      disabled={isDisabled}
      onClick={onClick}
      aria-label={ariaLabel}
      aria-busy={isLoading}
      data-flow-category="accionables"
      data-flow-type="atomico"
      data-flow-layer="L3"
      {...rest}
    >
      <span className={styles.gradientLayer} aria-hidden="true" />
      <span className={styles.overlayLayer} aria-hidden="true" />
      <span className={styles.content}>
        {isLoading ? <span className={styles.spinner} aria-hidden="true" /> : null}
        <span className={styles.label}>{children}</span>
        {trailingIcon ? <span className={styles.trailingIcon}>{trailingIcon}</span> : null}
      </span>
    </button>
  )
}
