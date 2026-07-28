# Phase 1 — Core Engine

**Goal:** A fully playable solo Tetris engine, framework-agnostic and testable headlessly.
**Blueprint refs:** §14, §26, §28 · Difficulty: `docs/difficulty-system.md`
**Agents:** `game-engine-agent` (lead — sole owner of `src/game/`)

## Tasks

- [ ] `pieces.ts` — all 7 tetrominoes with rotation states
- [ ] `board.ts` — 10×20 grid, piece spawn, lock, line detection
- [ ] `collision.ts` — bounds + overlap checks
- [ ] `rotation.ts` — SRS rotation with wall kicks
- [ ] `pieces.ts` — 7-bag randomizer for piece generation
- [ ] `scoring.ts` — per blueprint §14:
  | Action | Points |
  |---|---:|
  | Single | 100 × level |
  | Double | 300 × level |
  | Triple | 500 × level |
  | Tetris | 800 × level |
  | Soft drop | +1 / cell |
  | Hard drop | +2 / cell |
  - plus combo, back-to-back, perfect clear bonuses
- [ ] `engine.ts` — gravity loop, level up every 10 lines, status transitions (`ready | playing | paused | game-over`), hold piece (once per drop)
- [ ] `input.ts` — keyboard mapping per §26: `← →` move, `↓` soft drop, `Space` hard drop, `↑/X` rotate right, `Z` rotate left, `C` hold, `Esc` pause
- [ ] Gravity speed driven by `config/difficulty.ts` (see difficulty-system.md)
- [ ] Unit tests (vitest) for scoring, collision, rotation, line clear

## Definition of Done

- Engine completes a full game headlessly (scripted inputs → game over)
- All tests pass
- No React imports anywhere in `src/game/`
