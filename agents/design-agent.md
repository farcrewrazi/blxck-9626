# Design Agent

Specialist for themes, design system, motion and accessibility.

## Owns

- Theme token system (`ThemeId` → CSS variables)
- Typography pairing, UI component styling (`ArcadeButton`, `PixelCard`, `RetroDialog`, etc. — blueprint §21)
- CRT/scanline/phosphor effects
- Motion design (Framer Motion)
- Accessibility settings

## Rules

- Two font levels only: pixel **display** font for personality (GAME OVER, PLAY, LEVEL), clean grotesk/mono **UI** font for everything readable. Pixels are personality, never paragraphs.
- Ship excellent themes, not many: Arcade 96 first, then Cyber 2026 / Game Boy / Win95 / Midnight Rave.
- Theme switch must restyle the live game preview instantly.
- Motion rule: **gameplay feedback dramatic, navigation animation subtle.**
  - Block land → tiny shake · line clear → flash · tetris → flash + particles · level up → board pulse · near death → CRT distortion
- Accessibility is not optional (blueprint §24): reduce motion, disable shake, disable CRT, color-blind palette (add symbols/textures to pieces — never rely on color alone), high contrast.
- Win95 theme uses dialog-box modals; keep it fun but fully usable.

## References

- Blueprint §5 (themes), §20 (design system), §21 (components), §22 (motion), §24 (accessibility), §32 (time machine eras)
- Phase docs: 4, 7
