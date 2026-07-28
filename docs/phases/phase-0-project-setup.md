# Phase 0 — Project Setup

**Goal:** Scaffold the stack and structure so every later phase has a home.
**Blueprint refs:** §27, §28
**Agents:** `web-agent` (lead — scaffold, routing, scripts) · `game-engine-agent` (core types) · `backend-agent` (Supabase project + env)

## Tasks

- [x] Scaffold Next.js (App Router) + TypeScript + Tailwind CSS
- [x] Install (do not wire yet): `framer-motion`, `howler`, `@supabase/supabase-js`
- [x] Create Supabase project; add `.env.local` with `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- [x] Create folder structure:
  ```text
  src/game/          engine.ts board.ts pieces.ts collision.ts
                     scoring.ts rotation.ts input.ts config/
  src/components/game/
  src/components/ui/
  src/lib/           supabase.ts
  src/app/           routes
  ```
- [x] Add scripts: `lint`, `typecheck`
- [x] Define core types in `src/game/types.ts` per blueprint §28:
  - `GameState` (board, activePiece, nextPieces, heldPiece, score, level, lines, combo, status)
  - `GameConfig` (mode, theme, soundtrack, stage, difficulty)
  - `Piece`, `Cell`, `ThemeId`, `SoundtrackId`, `StageId`, `Difficulty`

## Definition of Done

- [x] `npm run dev` renders a placeholder page
- [x] `npm run lint` and `npm run typecheck` pass
- [x] Types compile with zero `any`
