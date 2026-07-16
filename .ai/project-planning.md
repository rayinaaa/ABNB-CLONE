# AI Workflow: Project Planning Prompts

This document compiles the prompt templates and guidelines used for initial project planning, directory mapping, configuration alignments, and technical specifications design.

---

## 1. Initial Project Scaffolding Prompt
Use this prompt when initializing new frontend codebases with Vite, TypeScript, and TailwindCSS:

```markdown
Role: Principal Frontend Architect
Task: Initialize a scalable React 19 + TypeScript + Vite + TailwindCSS v4 workspace.
Requirements:
1. Map out an enterprise folder hierarchy containing:
   - src/components (ui, common, listing)
   - src/pages, src/layouts, src/hooks, src/contexts, src/services, src/utils, src/types, src/styles
2. Setup absolute imports path aliases (`@/*` mapping to `src/*`) in tsconfig.app.json and vite.config.ts.
3. Configure ESLint (flat config) and Prettier class-sorting rules.
4. Establish brand color custom theme tokens in styles/tokens.css via Tailwind v4 @theme directives.
5. Create a detailed README.md overview.
Do not write components yet. Confirm configurations compile cleanly first.
```

---

## 2. Technical Specification Prompt
Use this prompt to perform architectural visual analyses of reference apps before styling:

```markdown
Role: Senior Visual Designer & Frontend Engineer
Task: Analyze the target reference layout at [URL] and write a comprehensive `reference-analysis.md` specification.
Analyze and document:
1. Page grid containers, content alignment widths, and gutters.
2. Spacing scale, typography hierarchies (weights, leading values, tracking).
3. Visual decorations (rounded borders, shadow elevations, gradients).
4. Interactive widget behavior (sticky offsets, modal overlays, dropdown anchors).
5. Accessibility features (landmarks, focus states, screen reader guides).
Use these observations to define strict token values for the design system.
```
