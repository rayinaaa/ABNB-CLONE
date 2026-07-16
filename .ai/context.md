# AI Context Metadata

This folder holds contextual metadata for generative AI models working on the Airbnb Listing Page Clone.

## Project Stack
- React 19
- Vite
- TypeScript
- TailwindCSS v4
- Framer Motion
- React Aria Components
- Lucide React

## Architecture Overview
- **Absolute imports**: `@/*` resolves to `src/*`.
- **Design Tokens**: Declared in `src/styles/tokens.css` using CSS custom properties via Tailwind v4 `@theme`, imported by `src/styles/main.css`.
- **Directory Structure**: Scalable enterprise setup:
  - `src/components/ui/` - Primitives and atom components.
  - `src/components/common/` - Shell and generic template components.
  - `src/components/listing/` - Component features specific to the listing details and booking card.
  - `src/styles/` - Theme configurations and global stylesheet.
