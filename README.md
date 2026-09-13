# kodebin

Production-ready frontend scaffold for a scalable React application using Vite, TypeScript, TailwindCSS, and Supabase.

## Stack

- React + Vite
- TypeScript
- TailwindCSS
- Supabase (Auth, DB, Storage)
- React Query + Zustand

## Applied Architecture

- Hybrid structure:
  - Feature-based modules for business logic
  - Atomic design for reusable UI kit
- Shared vs feature-specific logic is clearly separated
- Feature depth is kept shallow (2-3 levels)

## Root Structure

.
├─ public/ # Static assets served as-is
├─ supabase/ # Supabase CLI project (migrations, seed, functions)
├─ src/ # Application source
├─ .env.example # Environment variable template
├─ index.html # Vite HTML entry
├─ package.json # Scripts and dependencies
├─ tsconfig.json # TypeScript configuration
├─ vite.config.ts # Vite configuration
├─ tailwind.config.ts # Tailwind configuration
└─ postcss.config.js # PostCSS configuration

## src Structure

src/
├─ app/ # Application shell and composition root
├─ design-system/ # Product design system package (tokens/theme/components)
├─ pages/ # Route-level page composition
├─ features/ # Domain modules (courses, auth, billing)
├─ shared/ # Cross-feature reusable layer
├─ integrations/ # External service adapters
├─ state/ # Lightweight client state stores
├─ styles/ # Global styles and design tokens
└─ tests/ # Test setup and utilities

## Example Feature Module: courses

src/features/courses/
├─ pages/ # Feature pages
├─ components/ # Feature-specific UI
├─ api/ # React Query queries/mutations
├─ services/ # Domain orchestration/business rules
├─ model/ # Types and mapping
├─ hooks/ # Feature-local hooks
├─ constants/ # Feature constants
└─ index.ts # Feature public exports

## Atomic UI Structure

src/shared/ui/
├─ atoms/ # Primitive components
├─ molecules/ # Composed controls
├─ organisms/ # Section-level components
├─ templates/ # Optional layout templates
└─ index.ts # Public UI exports

## Supabase Integration Location

src/integrations/supabase/
├─ client.ts # Supabase client singleton
├─ auth.ts # Auth adapters
├─ db.ts # DB adapters
├─ storage.ts # Storage adapters
├─ realtime.ts # Realtime helpers
└─ types.ts # Generated DB types location

## Naming Conventions

- Folders: kebab-case
- Components: kebab-case.tsx
- Pages: \*.page.tsx
- Hooks: use-\*.ts
- Query files: feature.queries.ts and feature.mutations.ts
- Types: \*.types.ts
- Mappers: \*.mapper.ts
- Keep barrel exports only at clear boundaries (feature root and shared UI root)

## Design System (Implemented)

src/design-system/
├─ tokens/ # Colors, typography, spacing, radius, shadows, z-index, layout, states
├─ theme/ # Tailwind preset + CSS variable themes (light + dark class)
├─ components/ # Atomic contracts (atoms, molecules, organisms)
├─ patterns/ # Empty/loading/form-validation patterns
├─ utils/ # Class helpers, variant resolver, accessibility guidance
├─ docs/ # Principles, usage guide, changelog
└─ index.ts # Public exports

### Theme Switching Strategy

- Light mode is default through :root variables
- Dark mode is enabled with the .theme-dark class
- Tailwind utilities map to semantic variables via tailwind preset

### Key Integration Points

- Tailwind preset: src/design-system/theme/tailwind-preset.ts
- Theme variables: src/design-system/theme/css-variables.css
- Global stylesheet import: src/styles/index.css
- Path alias: @design-system/\* in tsconfig.json

## Next Step

Install dependencies and run development mode:

- npm install
- npm run dev

## Environment

- `VITE_API_URL`: Backend origin. Leave empty when using the local Vite proxy.
- `VITE_API_PROXY_TARGET`: Local proxy target, defaulting to `http://localhost:3001`.
- `VITE_CONSULTATION_URL`: External destination for the performance analyzer consultation CTA.
