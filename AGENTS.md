# AGENTS.md

Universal context for any AI agent working in this repository.

## Project

**BLXCK//9626** — a modern competitive block-dropping game combining 90s arcade nostalgia with 2026 customization, music, multiplayer and social competition.

North-star rule: **the gameplay should feel familiar within five seconds, while everything surrounding it should feel new.**

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Supabase (Auth, Postgres, Realtime, RLS)
- Framer Motion
- Howler.js
- DOM-based board renderer (canvas only if perf demands)

## Repository layout

```text
docs/                blueprint, phased build plan, difficulty design
agents/              specialist agent definitions
src/game/            framework-agnostic engine (NO React imports)
src/components/      React presentation layer
src/lib/             supabase client, utils
src/app/             Next.js routes
```

The engine (`src/game/`) must never import React. React only renders engine state.

## Commands

Project not yet scaffolded (Phase 0 pending). Once scaffolded, expected scripts:

```bash
npm run dev
npm run lint
npm run typecheck
npm test
```

Always run `lint` + `typecheck` after changes. Run tests for anything touching `src/game/`.

## Build order

Work follows `docs/phases/` strictly in order. Each phase has a Definition of Done — do not skip ahead. MVP = phases 0–5, polish = 6–7, stretch = 8–9.

## Conventions

- Difficulty is data-driven — all constants live in `src/game/config/difficulty.ts` (see `docs/difficulty-system.md`). Never hardcode speeds/probabilities in logic.
- Game state (`GameState`) and game configuration (`GameConfig`) stay separate (blueprint §28).
- Gameplay feedback is dramatic; navigation animation stays subtle.
- Retro aesthetic never overrides usability (pillar: Nostalgia Without Friction).
- No code comments unless explicitly requested.
- Never commit unless the user explicitly asks.

## Specialist agents

| Agent | Use for |
|---|---|
| `agents/web-agent.md` | Next.js, React, Tailwind, routing, responsive layout |
| `agents/design-agent.md` | Themes, design system, motion, accessibility |
| `agents/game-engine-agent.md` | Core Tetris logic, scoring, rotation, CPU AI |
| `agents/backend-agent.md` | Supabase schema, auth, RLS, realtime, validation |
| `agents/audio-agent.md` | Soundtracks, SFX, dynamic music intensity |

## Key docs

- `docs/blueprint.md` — **FULL PRODUCT BLUEPRINT · MANDATORY READING · OVERRIDES ALL OTHER DOCS**
- `docs/difficulty-system.md` — **binding spec for gravity, difficulty tiers, CPU AI**
- `docs/README.md` — phase index
