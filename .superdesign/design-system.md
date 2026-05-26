# Zoing Design System

## Product Context
Zoing is a mobile-first gamified internship simulation app by Zomato. Players survive 7 days as a Zomato intern, completing challenges, managing Reputation Points (RP), and avoiding getting fired. The app is designed to feel like a real mobile game — intense, dramatic, and engaging.

## Key Pages & Features
- Entry screen: full-screen red brand splash with name input
- Intro/onboarding: story context, character roster, RP explanation
- Level challenges: objective cards, screenshot upload, AI review
- Manager calls: simulated phone call UI
- Endings: PPO offer, rejected, extended offer

## Brand Identity
- Name: ZOING (by Zomato)
- Tone: Bold, dramatic, startup-energy, gamified
- Voice: Urgent, exciting, slightly stressful (like a real internship)
- Logo: "ZOING" in Barlow Condensed Black, red on white or white on red

## Color Palette
| Token | Hex | Usage |
|-------|-----|-------|
| zred | #FF3008 | Primary brand, CTAs, logo, alerts |
| zred-light | #FFF0EE | Red tint backgrounds |
| zred-bg | #FFF8F5 | Page background (warm off-white) |
| zdark | #1A1A1A | Primary text, headings |
| zgray | #666666 | Secondary text |
| zmuted | #999999 | Placeholder, disabled |
| zborder | #EEEEEE | Borders, dividers |
| zsurface | #FFFFFF | Cards, surfaces |
| zgreen | #1A7A3A | Success, approval, positive RP |
| zgreen-bg | #F0FFF4 | Success card backgrounds |
| zyellow | #D4900A | Warning |
| zyellow-bg | #FFFBEE | Warning backgrounds |
| zpurple | #5B4FCF | Objectives, missions, challenge headers |
| zpurple-bg | #F0EEFF | Objective card backgrounds |
| zblue | #1A5CB5 | Info, LinkedIn, external |
| zblue-bg | #EEF3FF | Info card backgrounds |

## Typography
- **Display (Barlow Condensed)**: Headings, logo, RP numbers, level names. Bold/Black weight. Uppercase.
- **Body (DM Sans)**: All body text, labels, descriptions, buttons.
- **Mono (JetBrains Mono)**: Code, technical elements.

### Font Size Scale
- Logo: 24-72px display
- Page title: 28-36px display, uppercase
- Section label: 10-12px body, bold, uppercase, tracked
- Body text: 13-15px body
- Caption: 11-12px body
- RP numbers: 18-28px display, tabular

## Spacing & Layout
- Max width: 430px (mobile)
- Page padding: 16px horizontal (px-4)
- Card padding: 16px (p-4)
- Border radius: cards 14px, buttons 14px, pills 999px (rounded-full)
- Gap between elements: 12-16px typical

## Components

### Button (CTAButton)
- Primary: bg-zred, white text, h-52px, rounded-14px, arrow on right
- Secondary: white bg, zdark border, zdark text
- Ghost: text-only zred link

### Cards
- White bg, border zborder, rounded-14px, p-4, shadow-sm
- Objective cards: colored bg per variant (purple/blue/green)
- Status cards: success=zgreen-bg, error=zred-light, warning=zyellow-bg

### Header
- Sticky, h-64px, white bg, zborder bottom
- Logo centered, hamburger left, RP badge right

### Bottom Nav
- Fixed, h-64px, white bg, zborder top
- 5 items, center item elevated red circle

## Motion / Animation
- Framer Motion for all page-level animations
- Entry: opacity 0→1, y 20→0, ~0.4-0.6s easeOut
- Stagger children: 0.06s delay between items
- Spring physics: stiffness 400, damping 22-30 for toasts/modals
- GSAP for floating RP change badges

## Entry Page Specific (app/page.tsx)
- Full screen zred (#FF3008) background
- ZOING logo 72px white Barlow Condensed Black
- "by zomato" subtitle in white/60 opacity
- White card with name input and CTA button
- Decorative dots/circles scattered in background
- Radial glow effect in center
- Bottom fine print in white/50
