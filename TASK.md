# Intern task: build your first React component

Welcome! This is a small React + TypeScript project wired up with **Tailwind CSS**
(for styling), **Storybook** (for developing components in isolation), and
**Radix UI primitives** (accessible, unstyled building blocks).

Your job: **build a `Card` component.**

## Getting set up

```bash
npm install        # if you haven't already
npm run dev        # the app at http://localhost:5173
npm run storybook  # Storybook at http://localhost:6006
```

## The example to copy

A finished `Button` component is provided so you can see the pattern:

- `src/components/Button/Button.tsx` — the component. Note how it takes typed
  props (`variant`, `size`), maps them to Tailwind classes, and uses the Radix
  `Slot` primitive for the `asChild` pattern.
- `src/components/Button/Button.stories.tsx` — its Storybook stories. Each
  `export` is one rendered state, and `argTypes` turn props into interactive
  controls.

Open Storybook and play with the Button controls to see how it all connects.

## Your task

Implement the `Card` component in `src/components/Card/Card.tsx`. The props and a
placeholder are already stubbed out for you. It should:

1. Render a styled container — border, rounded corners, padding, subtle shadow
   (use Tailwind classes; copy the styling approach from `Button.tsx`).
2. Show the `title` prop as a heading.
3. Show `children` as the body.
4. Render a footer area **only when** the `footer` prop is passed
   (conditional rendering).

Then finish the stories in `src/components/Card/Card.stories.tsx` so the Card
renders in Storybook with and without a footer.

## Done when

- [ ] `Card.tsx` renders a styled card matching the requirements above.
- [ ] The footer only appears when a `footer` prop is provided.
- [ ] Both the `Default` and `WithFooter` stories render correctly in Storybook.
- [ ] The card on the home page (`npm run dev`) looks like a real card.

## Bonus

The project ships with several Radix primitives installed
(`@radix-ui/react-dialog`, `react-dropdown-menu`, `react-tabs`,
`react-tooltip`). As a stretch goal, add a Radix `Tooltip` or `Dialog` to your
Card and write a story for it.
