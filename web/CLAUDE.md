# gdatum web — agent notes

Quick map of where things live, so you don't go to GitHub for things that
are already on disk.

## Stack

- Next.js 16 (App Router) with `output: 'export'` — pure SSG, output lands
  in `web/out/` which the Go binary embeds (`embed.go` -> `FrontendFS`).
- React 19, TypeScript strict.
- `@vega-ui/react` for components, `@vega-ui/icons` for icons,
  `@vega-ui/theme-core` for theme CSS.
- `openapi-typescript` (types) + `openapi-fetch` (runtime) for the API
  client. Schema is regenerated from `../api/spec.yaml`.
- `@tanstack/react-query` v5 for caching + auto-refresh.
- Styling: CSS Modules co-located next to each component (`*.module.css`).
  `src/app/globals.css` is intentionally tiny — only resets, the brand
  class, and the ambient background.
- `pnpm` package manager.

## Where vega-ui docs live (don't go to GitHub for this)

All component APIs ship with full `.d.ts` files that include the original
JSDoc comments. Read them from disk:

```
node_modules/@vega-ui/react/dist/<Component>/index.d.ts        # re-exports
node_modules/@vega-ui/react/dist/<Component>/<Component>.d.ts  # main API + JSDoc
node_modules/@vega-ui/react/dist/<Component>/types.d.ts        # variants/sizes
node_modules/@vega-ui/react/dist/<Component>/components/...    # subparts
```

Example one-liner to dump a component's full surface:

```bash
find node_modules/@vega-ui/react/dist/Select -name '*.d.ts' \
  -exec echo "=== {} ===" \; -exec cat {} \;
```

That gives you props, default values, type signatures, and the JSDoc that
explains every flag. **Prefer this over WebFetch to GitHub.** The npm
package is the source of truth for the API.

What is **not** in `node_modules`:

- The `*.stories.tsx` files (npm package only ships `dist/`, see
  `node_modules/@vega-ui/react/package.json` -> `"files": ["dist/*"]`).
- The `skills/` directory (architecture guidance).
- The `docs/` directory.

Those live only in https://github.com/vega-ui/ui. If you actually need
them, fetch once and reuse — don't re-download per question. The skills
distilled below covers most cases without leaving disk.

## vega-ui icons

- Package: `@vega-ui/icons`. Internally re-exports all of `lucide-react`
  plus 254 country flag SVGs and two custom arrows
  (`DoubleArrowLeftIcon`, `DoubleArrowRightIcon`).
- Import by Lucide PascalCase name: `Activity`, `Server`, `ChevronRight`,
  `Users`, etc. See https://lucide.dev/icons/ for the catalog.
- Flags are `Flag<ISO 3166-1 alpha-2>` — `FlagUS`, `FlagDE`, etc.
- **Brand icons removed from lucide.** `Github` / `Twitter` / etc. are no
  longer exported by `lucide-react@1.x`. Use `ExternalLink` next to plain
  text (`GitHub ↗`) or self-host the brand SVG if you really need it.
- Sizing: pass `size={N}` (px) and `strokeWidth={N}`. For colour, set
  `color` (CSS) on a wrapper or pass a CSS var via `style`.

## Composing vega components

Many compound primitives need their subparts explicitly. Don't try to
"clean up" by removing them — the visual is delegated to the subparts.

**Checkbox** is the component itself a `<label>`. Children must include:

```tsx
<Checkbox size="sm" checked={x} onChangeChecked={setX}>
  <CheckboxHiddenInput />
  <CheckboxIndicator>
    <CheckboxCheckedIcon />
  </CheckboxIndicator>
  <Text size={2}>Label</Text>
</Checkbox>
```

`onChangeChecked` — not `onCheckedChange` and not `onChange`. The label
text goes inside as a sibling of the indicator.

**SegmentedControl** requires `name`, value/onChange, and an explicit
`SegmentedControlIndicator` for the moving thumb:

```tsx
<SegmentedControl name="sort" size="sm" value={v} onChange={(e) => setV(e.target.value)}>
  <SegmentedControlIndicator />
  <SegmentedControlItem value="a">
    <SegmentedControlItemHiddenInput />
    Label A
  </SegmentedControlItem>
</SegmentedControl>
```

**Pagination** wants `PaginationListItem` around every cell, plus
`PaginationItem` / `PaginationTriggerIconButton` / `PaginationEllipsis`
for content. `current` prop marks the active page.

**Select** is also compound (`SelectCombobox` + `SelectListbox` +
`SelectOption` + `SelectPortal`). Check the `.d.ts` before composing.

**Sizes**:
- `Button`, `IconButton`, `SegmentedControl`, `Select`, `Badge`: string
  scale `xs | sm | md | lg | xl`.
- `Heading`, `Text`, `Spinner`: numeric scale `1..11`.
- `Card`: `sm | md | lg`.
- `Checkbox`: `sm | md | lg`.

**Variants**:
- `Button`/`IconButton`: `variant` is `primary | secondary` and
  `appearance` is `fill | outline | ghost | transparent`.
- `Badge`: `variant` is semantic — `success | error | warning | info`.
  Not `primary`.

## Theme & semantic vars

We never write raw colours. We re-tint a semantic layer.

- `@vega-ui/theme-core` is imported in `src/app/layout.tsx` and exposes
  the `.light` / `.dark` classes. The `<html>` element carries one of
  them, applied pre-hydration by an inline bootstrap script in
  `<head>` (no FOUC).
- The `.brand-gdatum` class on `<body>` overrides
  `--fills-primary*`, `--focus-color`, `--link-color`. Component CSS
  references vega semantic vars only:
    - `--background-color`, `--text-color`
    - `--surface-primary`, `--surface-secondary`
    - `--border-color`, `--focus-color`
    - `--fills-primary`, `--fills-primary-hover`, `--fills-primary-active`
    - `--label-secondary`, `--label-tertiary`
- Brand-local vars (only in `globals.css`):
    - `--brand-accent` (the gdatum cyan, OKLCH).
    - `--content-max-width`, `--content-gap`.
- Theme provider: `src/providers/ThemeProvider.tsx`. Cycle is
  `system -> light -> dark`. Reads from `localStorage` and falls back to
  `prefers-color-scheme`.

## CSS Modules conventions

- One `*.module.css` per component, co-located. Classes are `camelCase`
  (Next.js doesn't auto-convert dashes).
- Variables: reach for vega semantic vars first, brand vars second, raw
  values only for layout primitives (px, gaps, transitions).
- Hover/focus-visible/responsive: in the module file, not inline.
- Inline `style={{}}` only for values that genuinely depend on runtime
  (dynamic positions, computed widths, etc.). Static styles go in the
  module.

## Layout primitives

Composable shells live in `src/components/shell/`:

- `PageContainer` — max-width wrapper with responsive padding.
- `PageHeading` — H1 + optional meta line + optional description.
- `SectionHeading` — small uppercase label above a section.
- `StatStrip` + `StatCard` — the auto-fit grid of metric cards used on
  every page.
- `Crumb` — back-link with arrow.
- `AppHeader`, `AppFooter` — only used by `layout.tsx`.

Reuse these instead of redoing the same flex/grid in every view.

## API client

- Generator: `pnpm gen:api` regenerates `src/lib/api/schema.ts` from
  `../api/spec.yaml`. Re-run whenever the spec changes.
- Client: `src/lib/api/client.ts` exposes `api` (an `openapi-fetch`
  instance) and convenience type aliases (`MultiplayerSummary`,
  `ServerSummary`, `DetailedServer`, `ServerStatisticPoint`).
- Hooks: `src/lib/api/queries.ts` wraps each operation in a
  `useQuery`. Use these, not raw fetch.
- Base URL: `/api` by default; override with `NEXT_PUBLIC_API_BASE_URL`.

## Routing (SSG with dynamic data)

Since real platforms/servers aren't known at build time and
`output: 'export'` can't accept arbitrary dynamic segments, we use
query strings:

- `/` — platforms list.
- `/servers?platform=<name>` — server list for a platform.
- `/server?platform=<name>&host=<addr:port>` — server detail + chart.

Pages that read `useSearchParams` must be wrapped in `<Suspense>` — see
`src/app/servers/page.tsx` and `src/app/server/page.tsx`.

## Build & smoke

```bash
pnpm install              # once
pnpm gen:api              # regen typed schema after spec changes
pnpm dev -p 3000          # local dev
pnpm build                # SSG -> web/out/
```

After `pnpm build`, the Go backend picks up the new `web/out/` via
`go:embed`. The Go test `internal/webui/webui_test.go` only checks the
cleanURL wrapper; it doesn't validate the frontend bundle.

## Skills (vega-ui architecture guidance)

Distilled from `vega-ui/ui/skills/{builder,theme,component}/SKILL.md`.
Keep these on hand; they're the rules the vega-ui authors expect a
consumer kit to follow.

**builder** — when starting a product UI kit on top of vega-ui:
1. Theme first (semantic vars), wrappers second, patterns third, fork
   never (unless vega is genuinely missing something).
2. Apply the brand class high in the tree (we do, on `<body>`).
3. Don't re-export raw vega internals as your public API unless you
   plan to support them.

**theme** — minimum semantic coverage before a theme is "done":
`--background-color`, `--text-color`, `--surface-primary/secondary`,
`--border-color`, `--border-color-hover`, `--focus-color`,
`--fills-primary{,-hover,-active}`, `--fills-secondary`,
`--fills-tertiary`, `--label-primary/secondary/tertiary`,
`--disable-background-color/text-color/border-color`, `--color-error`,
`--surface-shadow`. Validate against `Button`, `TextField`, `Select`,
`Checkbox`, `Radio`, `Dialog`, `Drawer`, `Sheet`, `Popover`,
`Tooltip`, `Card`, `Table`.

**component** — when adding a new component:
1. Prefer "configure existing vega component" > "thin wrapper" >
   "composition of vega parts" > "new behaviour".
2. Never reimplement focus management, keyboard nav, selection, overlay
   dismissal, or field semantics — vega already owns these.
3. API surface should expose product meaning, not raw vega wiring.

## Things not to do

- Don't fetch vega component docs from GitHub — read `node_modules` `.d.ts`.
- Don't invent new colours — re-tint semantic vars.
- Don't write inline styles for things a module class can express.
- Don't add a `Chart` to vega — they don't have one. Render SVG with
  vega semantic colours (see `PlayersChart.tsx`); swap for the built-in
  later when it lands.
- Don't bypass `Suspense` around `useSearchParams` — `output: 'export'`
  will error at build time without it.
- Don't add brand icons that depend on `lucide-react@0.x` names; the
  1.x release removed them.
