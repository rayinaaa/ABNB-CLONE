# AI Workflow: Testing & Verification Prompts

This document compiles the prompt templates used to write unit, integration, and e2e tests verifying dates math, pricing tallies, guest selections, and focus behaviors.

---

## 1. Unit Testing Date Intervals & Pricing Prompt
Use this prompt to generate boundary tests for booking card pricing metrics:

```markdown
Role: Software Developer in Test (SDET)
Task: Write Vitest / Testing Library unit tests for the BookingCard.
Requirements:
1. Verify the component calculates correct nights between selected dates (e.g. 5 nights between check-in today and checkout 5 days from now).
2. Validate that shifting checkout date automatically recalibrates total costs (nights * rate + cleaning fee + service fee).
3. Test check-in and checkout date boundary rules (e.g., checkout cannot be set before check-in).
4. Stub static pricing props (`pricePerNight={185}`, `cleaningFee={65}`, `serviceFee={40}`) for mock parameter controls.
```

---

## 2. Interactive Dialog Integration Test Prompt
Use this prompt to write integration tests for modal overlays and keyboard cycles:

```markdown
Role: Integration QA Automation Engineer
Task: Write integration tests verifying modal focus trapping and keyboard shortcuts.
Guidelines:
1. Test that clicking the gallery button successfully draws the PhotoTour portal wrapper.
2. Verify close actions (clicking chevron left close, or pressing Esc keys) removes the portal elements from the DOM.
3. Assert that keyboard focus is directed to the Close button immediately upon modal mount.
4. Verify that pressing Tab key on the last focusable element loops focus back to the first Close button.
```
