# AI Workflow: Motion & Animation Prompts

This document compiles the prompt templates used to build Framer Motion triggers, backdrop overlays, slide-up modal panels, image crossfades, and button click feedback.

---

## 1. Fullscreen Overlay Slide-up Prompt
Use this prompt to build the entry animation for fullscreen overlays (e.g. Photo Tour):

```markdown
Role: Motion Choreographer
Task: Add slide-up entry and exit animations to a fullscreen overlay component.
Requirements:
1. Wrap the overlay container inside Framer Motion's `<AnimatePresence>` to support exit transitions.
2. Animate the modal sheet to slide up from the bottom:
   - Initial state: `opacity: 0`, `y: 60px` translation offset.
   - Animate state: `opacity: 1`, `y: 0px` translation offset.
   - Exit state: `opacity: 0`, `y: 60px` translation offset.
3. Configure the timing parameters: duration `350ms`, easing curve `cubic-bezier(0.2, 0, 0, 1)` matching reference timing specs.
```

---

## 2. Image Crossfade & Slide Zoom Prompt
Use this prompt to build the image transition effects inside the Lightbox slideshow:

```markdown
Role: Transitions Specialist
Task: Design image crossfades inside a slideshow carousel.
Guidelines:
1. Set the image element key to the active index (`key={currentIndex}`) so React triggers mount transitions on index updates.
2. Emport AnimatePresence with `mode="popLayout"` to prevent slides from snapping layouts on change.
3. Configure the scale-fade animation:
   - Initial: `opacity: 0`, `scale: 0.95`.
   - Animate: `opacity: 1`, `scale: 1`.
   - Exit: `opacity: 0`, `scale: 0.95`.
4. Keep the duration brisk (`200ms`) with an ease-out curve to ensure immediate feedback.
```
