// CardDisplay.test.tsx
// FLOW³ · Tests: CardDisplay

import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { CardDisplay } from './CardDisplay'

const placeholderImage = 'https://placehold.co/375x235'

describe('CardDisplay', () => {
  it('renders title and price', () => {
    render(
      <CardDisplay
        imageSrc={placeholderImage}
        imageAlt="Test"
        title="Marca Año"
        priceValue="US$ 102,700"
      />
    )
    expect(screen.getByRole('heading', { level: 2, name: /marca año/i })).toBeInTheDocument()
    expect(screen.getByText('US$ 102,700')).toBeInTheDocument()
  })

  it('renders optional subtitle, mileage and priceLabel', () => {
    render(
      <CardDisplay
        imageSrc={placeholderImage}
        imageAlt="Test"
        title="Marca Año"
        subtitle="Modelo"
        mileage="00,000 KM"
        priceValue="US$ 102,700"
        priceLabel="Precio Base"
      />
    )
    expect(screen.getByText('Modelo')).toBeInTheDocument()
    expect(screen.getByText('00,000 KM')).toBeInTheDocument()
    expect(screen.getByText('Precio Base')).toBeInTheDocument()
  })

  it('has data-flow attributes', () => {
    render(
      <CardDisplay
        imageSrc={placeholderImage}
        imageAlt="Test"
        title="T"
        priceValue="$0"
      />
    )
    const card = screen.getByRole('article')
    expect(card).toHaveAttribute('data-flow-category', 'contenedores')
    expect(card).toHaveAttribute('data-flow-type', 'contenedor')
    expect(card).toHaveAttribute('data-flow-layer', 'L2')
  })

  it('renders image with correct src and alt', () => {
    render(
      <CardDisplay
        imageSrc={placeholderImage}
        imageAlt="Vehículo de ejemplo"
        title="T"
        priceValue="$0"
      />
    )
    const img = screen.getByRole('img', { name: /vehículo de ejemplo/i })
    expect(img).toHaveAttribute('src', placeholderImage)
  })
})
