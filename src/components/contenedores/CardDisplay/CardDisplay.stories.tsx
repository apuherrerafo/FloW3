// CardDisplay.stories.tsx
// FLOW³ · Docs: CardDisplay (Publication / Card / Display)

import type { Meta, StoryObj } from '@storybook/react'
import { CardDisplay } from './CardDisplay'
import { ButtonCTA } from '../../accionables'

const meta: Meta<typeof CardDisplay> = {
  title: 'FLOW³/contenedores/CardDisplay',
  component: CardDisplay,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Card de publicación (imagen + contenido). Categoría 05 Contenedores, tipo contenedor, layer L2. Figma node-id=2217-104071. White label; slots para badges y acciones.',
      },
    },
  },
  argTypes: {
    imageSrc: { control: 'text' },
    title: { control: 'text' },
    subtitle: { control: 'text' },
    mileage: { control: 'text' },
    priceValue: { control: 'text' },
    priceLabel: { control: 'text' },
  },
}

export default meta
type Story = StoryObj<typeof CardDisplay>

const placeholderImage = 'https://placehold.co/375x235/f5f5f7/6e728c?text=Imagen'

export const Default: Story = {
  args: {
    imageSrc: placeholderImage,
    imageAlt: 'Vehículo',
    title: 'Marca Año',
    subtitle: 'Modelo',
    mileage: '00,000 KM',
    priceValue: 'US$ 102,700',
    priceLabel: 'Precio Base',
  },
}

export const SinOpcionales: Story = {
  args: {
    imageSrc: placeholderImage,
    imageAlt: 'Vehículo',
    title: 'Marca Año',
    priceValue: 'US$ 98,500',
  },
}

export const ConSlots: Story = {
  args: {
    imageSrc: placeholderImage,
    imageAlt: 'Vehículo',
    title: 'Toyota Hilux',
    subtitle: '2021',
    mileage: '45,000 KM',
    priceValue: 'US$ 21,300',
    priceLabel: 'Precio Base',
    topLeftSlot: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--flow-space-xs)' }}>
        <span
          style={{
            padding: 'var(--flow-space-2xs) var(--flow-space-sm)',
            borderRadius: 'var(--flow-radius-full)',
            background: 'var(--flow-color-neutral-11)',
            color: 'var(--flow-color-neutral-1)',
            fontSize: 'var(--flow-text-label)',
          }}
        >
          GanaYa
        </span>
        <span
          style={{
            padding: 'var(--flow-space-2xs) var(--flow-space-sm)',
            borderRadius: 'var(--flow-radius-full)',
            background: 'var(--flow-color-neutral-9)',
            color: 'var(--flow-color-neutral-1)',
            fontSize: 'var(--flow-text-label)',
          }}
        >
          Recibe ofertas
        </span>
      </div>
    ),
    actionsSlot: (
      <ButtonCTA size="sm" variant="secondary">
        ♥ 000
      </ButtonCTA>
    ),
  },
}

export const ConDatosReales: Story = {
  args: {
    imageSrc: placeholderImage,
    imageAlt: 'Toyota Hilux 2021',
    title: 'Toyota Hilux 2021',
    subtitle: 'Doble cabina',
    mileage: '45,000 KM',
    priceValue: 'US$ 21,300',
    priceLabel: 'Precio Base',
  },
}
