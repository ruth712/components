import type { ReactNode } from "react";

// 👋 THIS IS YOUR TASK. See TASK.md in the project root for the full brief.
//
// Build a `Card` component. Use the `Button` component (in ../Button/Button.tsx)
// as your reference for how a typed, Tailwind-styled component is written.

type Alignment = "left" | "right" | "center";

export interface CardProps {
  /** Heading shown at the top of the card. */
  title: string;
  /** Main content of the card. */
  children?: ReactNode;
  /** Optional content shown in a footer area at the bottom. */
  footer?: ReactNode;
  alignment?: Alignment;
}

const alignments: Record<Alignment, string> = {
  left: "text-left",
  right: "text-right",
  center: "text-center",
};

export function Card({
  title,
  children,
  footer,
  alignment = "center",
}: CardProps) {
  // TODO: Replace this placeholder with a real card.
  //
  // Requirements:
  //   1. A container with a border, rounded corners, padding, and a subtle shadow
  //      (Tailwind classes — look at Button.tsx for the styling pattern).
  //   2. Render `title` as a heading.
  //   3. Render `children` as the body.
  //   4. ONLY render the footer area when a `footer` prop is passed
  //      (hint: conditional rendering with `{footer && ( ... )}`).
  // `void footer` just silences the "unused variable" error while the stub is
  // unfinished — delete this line once you actually render the footer below.

  return (
    <div className="border border-blue-500 rounded-xl p-5">
      <div
        className={`${alignments[alignment]} border border-red-400 text-2xl`}
      >
        {title}
      </div>
      <div className={`${alignments[alignment]} border border-red-400`}>
        {children}
      </div>

      {footer && <div className="border-gray-200 p-3 rounded-sm">{footer}</div>}
    </div>
  );
}
