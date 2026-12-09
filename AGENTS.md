# Layout & Styling Rules

To ensure consistent design and spacing across all pages and projects:

- **No Random Pixel Margins:** Never use random/arbitrary pixel margins (e.g., `margin-top: 13px` or arbitrary Tailwind classes like `mt-[13px]`). Only use the standard spacing scale (e.g., `gap-4`, `p-6`, `space-y-4`).
- **Align with Stack Layouts:** Never align elements using manual margins. Use flex layouts or Stacks (e.g., flex layout with `gap`) for every row/column to control alignment and spacing.
- **Wrap Pages in Container:** Every page must start wrapped in a `Container` component (or layout wrapper) to maintain proper horizontal bounds, padding, and alignment.
