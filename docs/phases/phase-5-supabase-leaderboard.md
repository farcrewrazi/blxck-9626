# Phase 5 — Supabase & Leaderboard

**Goal:** Scores persist, guests convert, leaderboard works.
**Blueprint refs:** §16, §17, §18, §19
**Agents:** `backend-agent` (lead — migrations, RLS, auth, validation) · `web-agent` (leaderboard page, conversion prompt)

## Tasks

- [ ] SQL migrations with RLS for: `profiles`, `game_sessions`, `leaderboard_scores` (schemas in §17)
- [ ] Anonymous Supabase auth on first visit (§18)
- [ ] Save session on game over (mode, theme, soundtrack, stage, difficulty, score, lines, level, max_combo, duration_ms)
- [ ] Post-game conversion prompt: "You scored X. Save your score?" → sign up → attach anonymous history (§3, §18)
- [ ] Basic server-side validation: reject impossible score/lines/duration/level combinations (§19)
- [ ] `/leaderboard` page: tabs `TODAY / THIS WEEK / ALL TIME`, mode filter `SOLO / VS CPU / MULTIPLAYER` (§16)
- [ ] Always highlight the user's own row, even far down the list ("YOU are #84")

## Definition of Done

- Guest plays → score saved → appears on leaderboard with rank highlight
- Account creation attaches prior guest sessions
- Bogus submission (999999999 pts / 4s) is rejected
- RLS verified: users cannot insert scores for other player IDs
