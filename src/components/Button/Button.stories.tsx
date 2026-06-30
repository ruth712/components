import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from './Button'

// The `meta` describes the component to Storybook: where it lives in the
// sidebar, which component it documents, and which props become interactive
// "controls" in the Storybook UI.
const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'radio', options: ['primary', 'secondary'] },
    size: { control: 'radio', options: ['sm', 'md', 'lg'] },
  },
  args: {
    children: 'Click me',
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

// Each export is one "story" — a single rendered state of the component.
export const Primary: Story = {
  args: { variant: 'primary' },
}

export const Secondary: Story = {
  args: { variant: 'secondary' },
}

export const Large: Story = {
  args: { variant: 'primary', size: 'lg' },
}

export const Disabled: Story = {
  args: { variant: 'primary', disabled: true },
}

// Shows the Radix `asChild` pattern: the Button styles are applied to an <a>.
export const AsLink: Story = {
  args: {
    asChild: true,
    children: <a href="https://www.radix-ui.com">I am a link</a>,
  },
}
