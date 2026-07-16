# Airbnb Listing Page Clone Workspace

This project is a production-grade, enterprise-architected React 19 web application initialized with Vite, TypeScript, and TailwindCSS v4. It is pre-configured and optimized specifically for building a desktop-centric Airbnb Listing Page clone.

---

## 🛠️ Technology Stack

- **React 19** & **React DOM 19**: Standard UI environment utilizing modern rendering APIs and features.
- **Vite 8**: Built for rapid development and optimization.
- **TypeScript**: Strict compile-time typing.
- **TailwindCSS v4**: Native CSS-compiled utility styling with theme variables.
- **Framer Motion**: Powerful animation support.
- **React Aria Components**: Reusable accessibility layer.
- **Lucide React**: Vector design system icons.
- **ESLint v9 & Prettier**: Quality and formatting standard guidelines.

---

## 📂 Project Structure & Architecture

The workspace is organized to support scalable enterprise development:

```
Airbnb Clone/
├── .ai/                       # AI-related configurations and context prompts
├── .cursor/                   # Cursor editor rules and context configs
├── docs/                      # General project technical documentation
├── public/                    # Raw static files, favicon, etc.
└── src/
    ├── assets/                # Static images, svg vectors, fonts
    ├── components/            # Component design system hierarchy
    │   ├── ui/                # Smallest primitives (buttons, inputs, key icons)
    │   ├── common/            # Shared page layouts (header, footer shells)
    │   └── listing/           # Specific listing detail modules (gallery, booking card)
    ├── layouts/               # High-level layouts and page structures
    ├── pages/                 # Full view-level layouts
    ├── hooks/                 # Reusable custom React hooks
    ├── contexts/              # Custom providers for global or shared state
    ├── services/              # Data fetching, mock clients, and API layers
    ├── utils/                 # General helpers and pure formatting tools
    ├── types/                 # Standard TypeScript interfaces and schemas
    ├── styles/                # Styling variables, design tokens, and base imports
    │   ├── tokens.css         # Theme overrides and Airbnb design tokens
    │   └── main.css           # Global stylesheet and Tailwind setup
    ├── data/                  # Static mock listing detail datasets
    ├── App.tsx                # Main entry view component
    └── main.tsx               # Application bootstrap logic
```

---

## 🎨 Reusable Design Tokens (`src/styles/tokens.css`)

We have mapped standard Airbnb Brand details into CSS custom variables within TailwindCSS v4's `@theme` framework. You can use these tokens directly as utility classes:

| Class/Token | Raw Value | Semantic Description |
| :--- | :--- | :--- |
| `bg-brand` | `#FF385C` | Airbnb Red (Primary Accent) |
| `bg-brand-hover` | `#E61E4D` | Pressed state for primary actions |
| `bg-brand-dark` | `#BD1E59` | Gradient focal point for Booking Card |
| `text-neutral-900` | `#222222` | Dark charcoal for primary text readability |
| `text-neutral-700` | `#717171` | Medium grey for subtitles and metadata |
| `text-neutral-500` | `#B0B0B0` | Light grey for dividers, borders, and inactive icons |
| `border-neutral-200` | `#DDDDDD` | Default border style for container elements |
| `border-neutral-100` | `#EBEBEB` | Thin dividers between content sections |
| `shadow-airbnb-card` | `0 6px 16px rgba(0,0,0,0.12)` | Elevation for Booking Card |
| `shadow-airbnb-search`| `0 1px 2px ...` | Static header search bar shadow |
| `rounded-airbnb-lg` | `12px` | Border radius for main cards and galleries |
| `rounded-airbnb-md` | `8px` | Border radius for inputs and date pickers |
| `transition-airbnb` | `0.2s cubic-bezier...` | Standard transition curve for all hover states |

---

## 📦 Import Configurations (Aliases)

Absolute paths are configured out-of-the-box. Import components and helpers from the root using `@/` alias prefix:

```tsx
import Button from '@/components/ui/Button'
import { formatCurrency } from '@/utils/formatter'
import '@/styles/main.css'
```

Resolutions are configured in `vite.config.ts` and `tsconfig.app.json`.

---

## 🚀 Run & Verify Scripts

Verify formatting, linting rules, and production bundle builds with the following commands:

- **Start Dev Server**:
  ```bash
  npm run dev
  ```
- **Lint Codebase**:
  ```bash
  npm run lint
  ```
- **Fix Linting Violations**:
  ```bash
  npm run lint:fix
  ```
- **Format Codebase**:
  ```bash
  npm run format
  ```
- **Compile Production Bundle**:
  ```bash
  npm run build
  ```
