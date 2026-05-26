# Extractable Components

## GameHeader
- Source: `components/GameHeader.tsx`
- Category: layout
- Description: Sticky top header with hamburger menu, ZOING logo, and RP badge
- Extractable props: showRP (boolean, default: true), currentRP (number, default: 500)
- Hardcoded: Logo text "ZOING", "by zomato" subtitle, hamburger icon, Trophy icon, all CSS

## BottomNav
- Source: `components/BottomNav.tsx`
- Category: layout
- Description: Fixed bottom navigation bar with 5 items, center RP button elevated
- Extractable props: active (string, default: "home"), currentLevel (number, default: 1)
- Hardcoded: Nav items (Home, Levels, RP, Messages, Profile), icons, all CSS

## MissionProgress
- Source: `components/MissionProgress.tsx`
- Category: layout
- Description: Progress bar strip below header with label and fraction
- Extractable props: label (string, default: "MISSION START"), current (number, default: 1), total (number, default: 7)
- Hardcoded: Color zred, bar style, all CSS

## CTAButton
- Source: `components/CTAButton.tsx`
- Category: basic
- Description: Primary action button with 3 variants (primary red, secondary, ghost)
- Extractable props: label (string, default: "Continue"), variant (string, default: "primary"), disabled (boolean, default: false)
- Hardcoded: Arrow icon, border radius, colors, all CSS

## ObjectiveCard
- Source: `components/ObjectiveCard.tsx`
- Category: basic
- Description: Colored info card with icon for objectives/missions
- Extractable props: title (string, default: "OBJECTIVE"), variant (string, default: "purple"), content (string, default: "Complete the mission.")
- Hardcoded: Icon selection per variant, color schemes, border radius, all CSS
