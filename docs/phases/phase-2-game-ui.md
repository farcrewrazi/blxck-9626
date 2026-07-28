# Phase 2 — Game UI

**Goal:** Play a complete solo game in the browser: start → play → game over → results → replay.
**Blueprint refs:** §11, §15, §25
**Agents:** `web-agent` (lead — board renderer, layout, engine→React wiring) · `design-agent` (HUD styling, score animation)

## Tasks

- [ ] `GameBoard.tsx` — render `GameState.board` + active piece + ghost piece (DOM + Tailwind; canvas only if perf demands)
- [ ] Wire engine → React via `requestAnimationFrame` in `/game/:sessionId`
- [ ] Desktop layout per §11: left panel (Hold, Score, Lines) · board · right panel (Next, Level, Combo)
- [ ] `NextPiece.tsx`, `HoldPiece.tsx`, animated `ScoreCounter`
- [ ] Pause overlay (`Esc`)
- [ ] Results screen `/result/:sessionId` per §15: score, lines, level, max combo, time, `NEW PERSONAL BEST` flag, `[ PLAY AGAIN ]` `[ CHANGE MODE ]`
- [ ] Board scales by viewport height: `boardHeight = min(78vh, availableWidth * boardRatio)` (§25)

## Definition of Done

- Full solo loop playable end-to-end in browser
- Board never clipped on a 13" laptop
- `lint` + `typecheck` pass
