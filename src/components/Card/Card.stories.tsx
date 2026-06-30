import type { Meta, StoryObj } from '@storybook/react-vite'
import { Card } from './Card'
import { Button } from '../Button/Button'

// 👋 PART OF YOUR TASK: flesh out these stories once Card.tsx works.
// Use Button.stories.tsx as your reference.

const meta = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  args: {
    title: 'Card title',
    children: 'This is the body of the card.',
  },
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

// A basic card with no footer.
export const Default: Story = {}

// TODO: Add a story called `WithFooter` that passes a `footer` prop.
// Hint: you can put a <Button> in the footer, e.g.
//   args: { footer: <Button size="sm">Action</Button> }
export const WithFooter: Story = {
  args: {
    footer: <Button size="sm">Action</Button>,
  },
}
