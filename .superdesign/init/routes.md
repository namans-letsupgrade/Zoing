# Routes

## App Router (Next.js 14)

| URL | File | Description |
|-----|------|-------------|
| `/` | `app/page.tsx` | Entry — name input, begin mission |
| `/intro` | `app/intro/page.tsx` | Intro hub |
| `/intro/context` | `app/intro/context/page.tsx` | Story context |
| `/intro/characters` | `app/intro/characters/page.tsx` | Meet the characters roster |
| `/intro/rp` | `app/intro/rp/page.tsx` | RP system explanation |
| `/intro/endings` | `app/intro/endings/page.tsx` | Endings overview |
| `/onboarding/welcome` | `app/onboarding/welcome/page.tsx` | Welcome / messages |
| `/onboarding/video` | `app/onboarding/video/page.tsx` | Onboarding video |
| `/level/1/brief` | `app/level/1/brief/page.tsx` | Level 1 brief |
| `/level/1/challenge-1-1` | `app/level/1/challenge-1-1/page.tsx` | Challenge 1.1 — Pick your weapon |
| `/level/1/challenge-1-2` | `app/level/1/challenge-1-2/page.tsx` | Challenge 1.2 — Prove it works (screenshot upload) |
| `/level/1/manager-call` | `app/level/1/manager-call/page.tsx` | Level 1 manager call |
| `/level/1/complete` | `app/level/1/complete/page.tsx` | Level 1 complete |
| `/level/[2-7]/...` | similar pattern | Levels 2-7 with brief, challenges, manager-call, complete |
| `/ending/ppo` | `app/ending/ppo/page.tsx` | PPO ending |
| `/ending/rejected` | `app/ending/rejected/page.tsx` | Rejected ending |
| `/ending/extended` | `app/ending/extended/page.tsx` | Extended ending |
