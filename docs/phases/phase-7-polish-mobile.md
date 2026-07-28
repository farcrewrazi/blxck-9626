# Phase 7 — Polish & Mobile

**Goal:** Feels like a real mobile game; accessible; extra themes.
**Blueprint refs:** §12, §22, §24, §25
**Agents:** `web-agent` (lead — gestures, touch controls, responsive breakpoints) · `design-agent` (accessibility settings, remaining themes)

## Tasks

- [ ] Mobile portrait layout per §12: top bar (SCORE/LVL/NEXT), board, touch controls (rotate, ←↓→, HARD DROP)
- [ ] Gestures: tap = rotate CW, swipe L/R = move, swipe down = soft drop, fast swipe down = hard drop, swipe up = hold (§12)
- [ ] Visible controls remain as an accessibility fallback
- [ ] Responsive breakpoints per §25: `<640px` mobile game · `640–1024px` compact · `>1024px` full arcade
- [ ] Accessibility settings per §24: reduce motion, disable screen shake, disable CRT, color-blind palette (symbols/textures on pieces), high contrast, keyboard remapping
- [ ] First-game controls hint overlay with `[ DON'T SHOW AGAIN ]` (§26)
- [ ] Ship remaining themes if time: Windows 95 (dialog-style modals), Midnight Rave

## Definition of Done

- Full game playable on a phone using gestures only
- Every accessibility toggle visibly works
- No layout breakage at 360px, 768px, 1440px widths
