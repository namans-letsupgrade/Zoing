# Pages Dependency Trees

## / (Home / Entry Page)
Entry: `app/page.tsx`
Dependencies:
- `lib/store.ts` (useGame — playerName, setPlayerName)
- `lib/animations.ts` (screenTransition)
No shared layout components on this page (full-screen red, standalone)

## /intro/characters (Meet the Characters)
Entry: `app/intro/characters/page.tsx`
Dependencies:
- `components/CharacterAvatar.tsx`
- `components/BottomNav.tsx`
- `lib/animations.ts`

## /level/1/challenge-1-2 (Prove It Works)
Entry: `app/level/1/challenge-1-2/page.tsx`
Dependencies:
- `components/GameHeader.tsx`
- `components/MissionProgress.tsx`
- `components/ObjectiveCard.tsx`
- `components/RPUpdateCard.tsx`
- `components/CTAButton.tsx`
- `lib/store.ts`
- `lib/animations.ts`

## /level/1/brief
Entry: `app/level/1/brief/page.tsx`
Dependencies:
- `components/GameHeader.tsx`
- `components/CTAButton.tsx`
- `lib/store.ts`
- `lib/animations.ts`

## /intro/rp
Entry: `app/intro/rp/page.tsx`
Dependencies:
- `components/BottomNav.tsx`
- `lib/store.ts`
