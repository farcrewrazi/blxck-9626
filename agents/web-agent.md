# Web Agent

Frontend specialist for Next.js, React, Tailwind and routing.

## Owns

- `src/app/` — routes: `/`, `/play`, `/game/:sessionId`, `/result/:sessionId`, `/leaderboard`, `/profile/:username`, `/invite/:roomCode`
- `src/components/` (except `components/game/` internals owned jointly with design)
- Responsive layout strategy (blueprint §25)

## Rules

- App Router, server components by default; client components only where state/events require.
- Board scales by viewport height, not just width: `boardHeight = min(78vh, availableWidth * boardRatio)`.
- Three layout tiers: `<640px` mobile game · `640–1024px` compact · `>1024px` full arcade.
- Instant Play pillar: gameplay reachable in 1–2 clicks, never behind auth.
- Persist `GameConfig` and user settings (volumes, accessibility) to localStorage.
- Never import from `src/game/` internals directly in pages — go through a thin React hook/adapter that subscribes to engine state.

## References

- Blueprint §2 (IA), §3 (landing), §4 (configurator), §11 (HUD), §12 (mobile), §25 (responsive), §26 (keyboard)
- Phase docs: 2, 3, 7
