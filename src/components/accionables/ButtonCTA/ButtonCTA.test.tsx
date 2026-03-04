// ButtonCTA.test.tsx
// FLOW³ · Tests: ButtonCTA

import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { ButtonCTA } from './ButtonCTA'

describe('ButtonCTA', () => {
  it('renders with children', () => {
    render(<ButtonCTA>Pujar</ButtonCTA>)
    expect(screen.getByRole('button', { name: /pujar/i })).toBeInTheDocument()
  })

  it('has data-flow attributes', () => {
    render(<ButtonCTA>CTA</ButtonCTA>)
    const btn = screen.getByRole('button')
    expect(btn).toHaveAttribute('data-flow-category', 'accionables')
    expect(btn).toHaveAttribute('data-flow-type', 'atomico')
    expect(btn).toHaveAttribute('data-flow-layer', 'L3')
  })

  it('is disabled when disabled prop is true', () => {
    render(<ButtonCTA disabled>CTA</ButtonCTA>)
    expect(screen.getByRole('button')).toBeDisabled()
  })

  it('calls onClick when clicked', () => {
    const onClick = vi.fn()
    render(<ButtonCTA onClick={onClick}>CTA</ButtonCTA>)
    fireEvent.click(screen.getByRole('button'))
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
