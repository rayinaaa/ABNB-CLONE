# AI Workflow: Component Design Prompts

This document compiles the prompt templates used to build modular components, listing summaries, date grids, guest selector popovers, and reviewer cards.

---

## 1. Sticky Reservation Card Prompt
Use this prompt to build the price calculation and details sidebar widget:

```markdown
Role: Component Architect
Task: Create a sticky booking aside widget component.
Requirements:
1. Wrap values in a card container with rounded borders (`rounded-2xl`) and shadow elevations (`shadow-airbnb-card`).
2. Implement date interval selection fields using grid inputs. Derive check-in and checkout night counts synchronously to prevent useEffect re-render cascades.
3. Calculate itemized price rows (price * nights, cleaning fee, service fee, and total sum) dynamically.
4. Design a brand red-gradient Reserve trigger button (`bg-gradient-to-r from-brand to-brand-dark`).
Ensure all interactive outline rings match focus design tokens.
```

---

## 2. Interactive Guest Selector Dropdown Prompt
Use this prompt to generate the guest counter overlay:

```markdown
Role: UI Widget Developer
Task: Implement an interactive guest selector count dropdown popover.
Guidelines:
1. Control popover toggle parameters with standard ARIA tags (`aria-expanded`, `aria-controls`).
2. Add counter rows for Adults, Children, Infants, and Pets.
3. Configure counter circular buttons (`-` and `+`) with disabled states based on maximum limit rules (e.g. max 16 total guests, min 1 adult).
4. Restrict dropdown element visibility boundaries to absolute overlay positions directly underneath the input field.
```
