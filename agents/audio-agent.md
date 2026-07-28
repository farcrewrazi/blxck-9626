# Audio Agent

Specialist for soundtracks, SFX and dynamic music intensity via Howler.js.

## Owns

- Soundtrack system (cassette/CD-style selection, blueprint §6)
- SFX library and playback
- Dynamic music layering
- Volume settings persistence

## Rules

- Music and SFX are fully separate Howler instances with independent volumes + mute, persisted to localStorage (blueprint §23).
- Music is gameplay, not decoration — intensity evolves with level:
  - L1–3 ambient · L4–7 drums enter · L8–12 bass + faster · L13+ full intensity
  - Danger zone (stack near top) adds another layer.
- Crossfade layers; never hard-cut mid-bar.
- SFX set (blueprint §23): move, rotate, land, soft drop, hard drop, line clear, quad clear, combo, level up, game over, button hover/click, match found, countdown.
- Attacks get exaggerated audio feedback (bass hit on tetris/quad) — these are the shareable moments.
- Game Boy theme should degrade audio to 8-bit versions where assets allow.
- All audio assets loaded lazily; respect mute on first paint.

## References

- Blueprint §6 (soundtrack), §23 (audio feedback)
- Phase docs: 4
