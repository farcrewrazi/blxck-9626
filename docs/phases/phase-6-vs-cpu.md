# Phase 6 — VS CPU

**Goal:** Competitive tension against bots with distinct personalities.
**Blueprint refs:** §8, §10 · Difficulty: `docs/difficulty-system.md`
**Agents:** `game-engine-agent` (lead — CPU AI, garbage system) · `design-agent` (attack feedback, VS layout) · `audio-agent` (attack bass hits)

## Tasks

- [ ] CPU controller driving a second engine instance, parameterized by `CpuProfile` (see difficulty-system.md)
- [ ] Three personalities: `ROOKIE BOT`, `NEON AI`, `TERMINATOR` — selectable with stat bars (§8)
- [ ] Simple heuristic placement AI: score all (position × rotation) candidates on lines/height/holes; `mistakeChance` picks a suboptimal move
- [ ] Garbage system per §10: double +1, triple +2, tetris +4, combo x3 +2 bonus
- [ ] VS layout: your board + opponent mini board + incoming garbage indicator (§10)
- [ ] Exaggerated attack feedback: `QUAD DROP!` flash, bass hit, blocks fly toward opponent (§10, §22)
- [ ] Win/lose detection + results screen with rematch option

## Definition of Done

- Full match playable against all 3 bots
- Garbage flows both directions and can cause losses
- ROOKIE BOT is beatable; TERMINATOR is not (verify by playtest)
