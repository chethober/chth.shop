# CHTH frontend

Next.js 16 (App Router), React 19, Tailwind CSS v4, Three.js via React Three Fiber.

```bash
cp .env.example .env.local   # BACKEND_URL (default http://localhost:5000); /api is proxied there
npm run dev                  # http://localhost:3000
npm run build
```

## Layout

```
app/                 Routes only: metadata + render one feature view. No UI logic here.
features/<name>/     Everything for one page: views, sections, local helpers and content.
  account/  auth/  cart/  collab/  design/  landing/  storefront/  terms/
components/
  ui/                Design-system primitives (shadcn-style): Button, Card, Input, Dialog, …
  shared/            Reusable app pieces: PageHeader, EmptyState, ProductImage, ConfirmButton, …
  layout/            Site header, footer, page container, toast provider.
  three/             Shared React Three Fiber pieces (e.g. offline studio lighting).
  custom/            Self-styled components with their own look (notch, wheel, sonar grid,
                     slide/inline confirm, text-type, …). Keep their styles as they are.
hooks/               useHydrated, useRequireAuth.
lib/                 api client, config, formatting, product helpers, social links, theme.
store/               Zustand stores (auth, cart).
types/               API data types.
styles/              Third-party CSS (HeroUI toasts).
```

Import direction: `app → features → components/lib/store`. Features don't import each other,
except for shared constants (e.g. `features/design/constants`).

## UI conventions

- **Use the kit.** Buttons are `<Button variant tone size>` (`solid` / `soft` / `outline` /
  `ghost`, tones `neutral` / `accent` / `danger` / `success` / `warning` / `info`, sizes
  `sm` / `md` / `lg`). Badges take `tone`. Empty states and filter chips use the kit classes.
  Form fields are `Input` / `Textarea` / `Select` / `Label`. An invalid control sets
  `aria-invalid`. Don't hand-roll button or input classes.
- **Theme tokens only.** Tailwind colours (`bg-background`, `text-muted-foreground`,
  `text-success`, `text-brand`) point at the CHTH kit tokens. `primary` is the shop's product
  accent. `brand` is the amber brand text colour (`--chth-accent-text`). Avoid raw hex and
  physical `left` / `right` in app CSS.
- **Shape scale:** controls `rounded-lg`, cards and panels `rounded-2xl`, pills `rounded-full`.
- **Type scale:** page title `text-2xl sm:text-3xl font-extrabold`, card title
  `text-base sm:text-lg font-bold`, body `text-sm`, captions `text-xs text-muted-foreground`.
- **Status colours** go through `Badge` variants (`success`, `warning`, `info`, `destructive`, `brand`).
- **Feedback:** toasts via `toast` from `@/lib/toast` (the kit); confirmations via `ConfirmButton`
  (never `window.confirm`).
- **Client-only state** (auth, cart) is persisted in localStorage; gate on `useHydrated` /
  `useRequireAuth` before rendering it.
