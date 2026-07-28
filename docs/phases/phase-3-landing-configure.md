# Phase 3 — Landing + Configure

**Goal:** Strong first impression; gameplay reachable in 1–2 clicks (pillar: Instant Play).
**Blueprint refs:** §2, §3, §4
**Agents:** `web-agent` (lead — routes, configurator logic, config persistence) · `design-agent` (hero animation, landing sections, preview styling)

## Tasks

- [x] Routes per §2 IA: `/`, `/play`, `/game/:sessionId`, `/result/:sessionId`, `/leaderboard` (placeholder ok)
- [x] Landing hero: animated falling blocks background, title `BLXCK//9626`, tagline, `[ PLAY NOW ]` `[ CONFIGURE GAME ]`, top-scores strip
- [x] **PLAY NOW** starts a guest solo game immediately — no auth, no config step
- [x] Landing sections: "Choose your arena" (theme previews), "Choose your battle" (Solo / VS CPU / Multiplayer cards)
- [x] Configurator `/play`: step-based — `01 LOOK` `02 SOUND` `03 MODE` `04 STAGE` with a live mini game preview that reacts to selections (§4)
- [x] Persist `GameConfig` to localStorage; pass into game session
- [x] Mobile: preview becomes a small sticky window above controls (§4)

## Definition of Done

- [x] Landing → game in one click via PLAY NOW
- [x] Configure → game respects every selected option
- [x] Config survives page refresh
