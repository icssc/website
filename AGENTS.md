# Repository guidance

## Colocation

- Keep page-specific markup and logic in its route under `src/pages/`. Keep
  local types, helpers, browser scripts and scoped styles in the Astro file
  that owns the behavior.
- Extract a component when it makes a complex section easier to follow or
  removes duplication. Group related components and helpers by feature,
  as in `src/components/events/`. Promote shared code only when another
  feature needs it.
- Keep editable catalogs and their types together in `src/data/`. Derive
  display values where they are rendered so content has one source of truth.
- Reserve `src/layouts/` for shared page structure and `src/styles/global.css`
  for site-wide styles and design tokens.

## ui-sdk

Before using ui-sdk, follow the ui-sdk skill if installed and read `node_modules/@ui-sdk/web/docs/llms.txt`. When building a new component, also search `node_modules/@ui-sdk/web/docs/core.md` by heading and read `node_modules/@ui-sdk/web/docs/rendering.md`.
