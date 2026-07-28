# BLXCK//9626 — Build Plan

Phased breakdown of `docs/blueprint.md` into agent-executable tasks.

## How to use with an AI agent

1. Execute phases **in order**. Each phase is self-contained.
2. Hand the agent **one phase file at a time**.
3. Every task has acceptance criteria — the agent must verify before moving on.
4. Do not start phase N+1 until phase N's **Definition of Done** passes.
5. Difficulty handling is defined separately in `difficulty-system.md`.

## Phase map

| Phase | Name | Scope | Blueprint § |
|---|---|---|---|
| 0 | Project Setup | scaffold, stack, folder structure, core types | 27, 28 |
| 1 | Core Engine | tetris logic, scoring, keyboard, solo loop | 14, 26, 28 |
| 2 | Game UI | board renderer, HUD, results screen | 11, 15, 25 |
| 3 | Landing + Configure | landing page, configurator, routing | 2, 3, 4 |
| 4 | Themes & Audio | theme system, fonts, music, SFX, motion | 5, 6, 20, 22, 23 |
| 5 | Supabase & Leaderboard | auth, tables, score saving, leaderboard | 16, 17, 18, 19 |
| 6 | VS CPU | AI personalities, garbage system | 8, 10 |
| 7 | Polish & Mobile | gestures, responsive, accessibility, CRT | 12, 22, 24, 25 |
| 8 | Multiplayer | rooms, invites, realtime sync | 9, 10, 29 |
| 9 | Stretch | daily challenge, profiles, time machine | 31, 32, 33 |

## Milestones (per blueprint §31)

- **MVP** = Phases 0–5
- **Submission polish** = Phases 6–7
- **Stretch goals** = Phases 8–9

> Biggest risk: building multiplayer before the core game feels excellent. Solo + VS CPU polished is already a compelling submission.
