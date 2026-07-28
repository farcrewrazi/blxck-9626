# Phase 4 — Themes & Audio

**Goal:** Identity. Theme switching feels instant; music is part of gameplay, not decoration.
**Blueprint refs:** §5, §6, §20, §22, §23
**Agents:** `design-agent` (lead — theme tokens, typography, CRT, motion) · `audio-agent` (lead — soundtracks, SFX, dynamic layers) · `web-agent` (configurator wiring)

## Tasks

- [ ] Theme system: `ThemeId` → CSS variable token sets; ship **Arcade 96** + **one more** (Cyber 2026 or Game Boy)
- [ ] Typography per §20: pixel display font (GAME OVER, PLAY, LEVEL) + clean grotesk/mono UI font
- [ ] CRT/scanline/phosphor-glow effect component for Arcade 96 (toggleable)
- [ ] `SoundtrackPlayer` in configurator: cassette-style cards with preview (§6); ship 2 tracks
- [ ] Howler SFX: move, rotate, land, soft drop, hard drop, line clear, quad clear, level up, game over, button click (§23)
- [ ] Volume settings (MUSIC / SFX / MUTE) persisted to localStorage (§23)
- [ ] Dynamic music intensity: at least 2 layers crossfading by level (§6)
- [ ] Motion per §22: line-clear flash, hard-drop screen shake, level-up board pulse, animated score roll

## Definition of Done

- Changing theme in configurator restyles preview + game instantly
- Music intensifies on level up
- SFX/music volumes persist and are independent
- Rule honored: gameplay feedback dramatic, navigation animation subtle
