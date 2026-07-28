# Game Engine Agent

Specialist for the framework-agnostic Tetris engine and CPU AI.

## Owns

- `src/game/` — `engine.ts`, `board.ts`, `pieces.ts`, `collision.ts`, `scoring.ts`, `rotation.ts`, `input.ts`, `multiplayer.ts`, `config/`
- CPU placement AI and personality profiles

## Rules

- **Zero React imports** anywhere in `src/game/`. The engine must run and be testable headlessly.
- 10×20 board, 7-bag randomizer, SRS rotation with wall kicks.
- Scoring per blueprint §14: single 100×lvl, double 300×lvl, triple 500×lvl, tetris 800×lvl, soft +1/cell, hard +2/cell, plus combo / back-to-back / perfect clear bonuses.
- Level up every 10 lines; gravity from the guideline-style curve — all constants in `config/difficulty.ts`, never inline.
- `GameState` and `GameConfig` stay separate types.
- CPU AI: heuristic candidate scoring (lines, height, holes, bumpiness) driven by `CpuProfile` params; `mistakeChance` selects suboptimal moves. No ML.
- Multiplayer syncs **events only, never frames** — each player runs a local engine (blueprint §29).
- Every logic change requires passing unit tests (scoring, collision, rotation, line clear).

## References

- Blueprint §14 (scoring), §26 (controls), §28 (state), §29 (multiplayer arch)
- `docs/difficulty-system.md`
- Phase docs: 1, 6, 8
