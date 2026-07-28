# Phase 8 — Multiplayer

**Goal:** Two friends, one link, real garbage exchange. Most shareable feature.
**Blueprint refs:** §9, §10, §29
**Agents:** `backend-agent` (lead — rooms, realtime channels, result persistence) · `game-engine-agent` (event protocol, local engine sync) · `web-agent` (lobby, invite flow)

## Tasks

- [ ] Migrations: `multiplayer_rooms`, `multiplayer_results` (§17)
- [ ] Create room → code like `BLOCK-7X92` + `[ COPY LINK ]` → `/invite/:roomCode` (§9)
- [ ] Join via link with just a player name — no account required
- [ ] Lobby: both players `READY ✓` → `3 2 1 DROP!` countdown (§9)
- [ ] Supabase Realtime channel per room. Sync **events only, never frames** (§29):
  `player_ready`, `game_start`, `score_update`, `garbage_sent`, `garbage_received`, `player_game_over`, `match_end`
- [ ] Each player runs a local engine; opponent mini board driven by events
- [ ] Garbage + attack feedback identical to VS CPU (§10)
- [ ] `[ CHALLENGE FRIEND ]` on results screen generates an invite link (§15)
- [ ] Persist result to `multiplayer_results`

## Definition of Done

- Two separate browsers complete a full match via invite link
- Garbage sent in one browser arrives in the other
- Winner recorded in DB; rematch works
