# AI Workflow: Accessibility & WCAG Prompts

This document compiles the prompt templates used to enforce screen reader landmark support, custom focus outlines, keyboard listeners, focus traps, and focus restoration.

---

## 1. Focus Restoration & Dialog Landmark Prompt
Use this prompt to secure modal dialog accessibility specs:

```markdown
Role: Accessibility Auditor & Frontend Developer
Task: Implement focus trapping and restoration on a modal dialog.
Requirements:
1. When the modal mounts, record the currently focused trigger element (`document.activeElement`) in a ref.
2. When the modal unmounts, restore focus to the recorded trigger element to assist keyboard-only users.
3. Restrict tab navigation inside the active dialog by capturing the `KeyDown` Tab event. Cycle focus exclusively between close and navigation button arrays.
4. Set role attributes: `role="dialog"`, `aria-modal="true"`, and `aria-label` detailing modal context.
```

---

## 2. Keyboard Hotkey Listeners Prompt
Use this prompt to bind navigation controls to keyboard keys:

```markdown
Role: W3C Accessibility Expert
Task: Bind native keyboard hotkey listeners to interactive widgets.
Guidelines:
1. Add a window event listener for keydown events when the component is active.
2. Map `Escape` keys to trigger close callbacks (`onClose`). Ensure event propagation is stopped (`e.stopPropagation`) to prevent nested modals from closing together.
3. Map `ArrowLeft` and `ArrowRight` arrows to trigger slide decrement and increment callbacks inside carousel cards.
4. Add cleanup callbacks inside useEffect returns to unbind listeners and prevent event leaks.
```
