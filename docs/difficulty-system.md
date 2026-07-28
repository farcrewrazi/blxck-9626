# Difficulty System

**Short answer: no custom algorithm for the MVP.** Difficulty here is three separate, data-driven concerns. Keep all constants in one file: `src/game/config/difficulty.ts`.

---

## 1. Level progression (gravity speed)

Use the well-known guideline-style curve — one formula, zero AI:

```ts
// seconds per cell drop
const gravity = (level: number) =>
  Math.pow(0.8 - (level - 1) * 0.007, level - 1);
```

- Level up every **10 lines cleared**.
- Cap at level 20.
- This is the industry-standard shape; don't reinvent it.

## 2. Player-selectable difficulty

A thin modifier layer on top of the curve:

| Difficulty | Start level | Speed multiplier |
|---|---:|---:|
| Chill | 1 | 0.8 |
| Normal | 1 | 1.0 |
| Hard | 5 | 1.25 |
| Insane | 10 | 1.5 |

Stored in `GameConfig.difficulty` (blueprint §28).

## 3. CPU AI difficulty (VS mode)

Personality profiles — plain config objects, not an algorithm:

```ts
type CpuProfile = {
  dropDelayMs: number;     // placement speed
  mistakeChance: number;   // 0–1, picks suboptimal placement
  clearEfficiency: number; // 0–1, weight on line-clearing moves
  aggression: number;      // 0–1, prefers tetris builds / garbage sends
  reactionMs: number;      // delay before responding to garbage
};
```

| Bot | dropDelay | mistakes | aggression |
|---|---:|---:|---:|
| ROOKIE BOT | 900ms | 0.35 | 0.1 |
| NEON AI | 500ms | 0.12 | 0.5 |
| TERMINATOR | 200ms | 0.02 | 0.9 |

**Placement AI:** brute-force score every (position × rotation) candidate with a weighted heuristic:

```text
score = clearedLines×W1 − aggregateHeight×W2 − holes×W3 − bumpiness×W4
```

~100 lines, no ML, well-documented approach. `mistakeChance` occasionally selects a random non-top move — this is what makes ROOKIE BOT feel human.

## When to build something smarter (stretch only)

- **Rule-based DDA:** player wins 3 in a row → silently bump bot up one profile tier. A few `if` statements, not a project.
- **Never** for a hackathon: ML / neural-net agents, reinforcement learning.

## Tuning workflow

1. Ship with the tables above.
2. Playtest: ROOKIE must be beatable, TERMINATOR must feel unfair-but-fair.
3. Adjust numbers in `difficulty.ts` only — no logic changes.
