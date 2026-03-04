// ButtonCTA.stories.tsx
// FLOW³ · Docs: ButtonCTA

import type { Meta, StoryObj } from '@storybook/react'
import { ButtonCTA } from './ButtonCTA'

const meta: Meta<typeof ButtonCTA> = {
  title: 'FLOW³/accionables/ButtonCTA',
  component: ButtonCTA,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Botón CTA (pill con gradiente). Categoría 01 Accionables, tipo atómico, layer L3. Figma node-id=1382-80448. Solo tokens FLOW³ L1/L2; el tema inyecta marca vía --flow-brand-action-*. Props: children, trailingIcon?, variant, size, disabled, isLoading.',
      },
    },
  },
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    disabled: { control: 'boolean' },
    isLoading: { control: 'boolean' },
  },
}

export default meta
type Story = StoryObj<typeof ButtonCTA>

export const Default: Story = {
  args: {
    children: 'Text button',
  },
}

export const Estados: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--flow-space-lg)', flexWrap: 'wrap', alignItems: 'center' }}>
      <ButtonCTA>Default</ButtonCTA>
      <ButtonCTA disabled>Disabled</ButtonCTA>
      <ButtonCTA isLoading>Loading</ButtonCTA>
      <ButtonCTA variant="secondary">Secondary</ButtonCTA>
    </div>
  ),
}

export const ConDatosReales: Story = {
  args: {
    children: 'Pujar por Toyota Hilux 2021 · $21,300',
  },
}

export const ConTrailingIcon: Story = {
  args: {
    children: 'Ver más',
    trailingIcon: <span aria-hidden="true">→</span>,
  },
}
