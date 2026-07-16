# AI Workflow: Layout Generation Prompts

This document compiles the prompt templates used to build semantic layout wrappers, navigation columns, dual-column aside grids, and responsive content margins.

---

## 1. Page Frame Layout Prompt
Use this prompt when building the page container, navbar, and footer grids:

```markdown
Role: Senior Layout Engineer
Task: Create a semantic, responsive desktop-first page layout wrapper.
Guidelines:
1. Use HTML5 structural landmarks: `<header>` for navigation, `<main>` for primary elements, `<footer>` for footer directories.
2. Configure a center-aligned main container (`container-airbnb`) matching custom grid widths.
3. Incorporate responsive spacing offsets: `px-6` for normal screens, scaling up to `px-20` on large viewport widths.
4. Establish clean section dividers (`<hr className="divider-airbnb">`) between modules.
Exclude micro-animations and component contents. Focus purely on spacing metrics and outer borders.
```

---

## 2. Two-Column Details & Aside Grid Prompt
Use this prompt when setting up split details columns and sticky aside cards:

```markdown
Role: CSS Grid Specialist
Task: Build a split two-column content grid container.
Requirements:
1. Divide columns using a 3-column desktop layout grid (`grid-cols-1 lg:grid-cols-3`).
2. Map the main details wrapper to span 2 columns (`lg:col-span-2`), with the booking card taking the remaining column.
3. Configure responsive gutters (`gap-12 lg:gap-20`) to match reference spacing.
4. Set the booking card column parent to support sticky aside widget tracking (`sticky top-[100px] z-10`).
Verify column dimensions collapse cleanly on smaller screens.
```
