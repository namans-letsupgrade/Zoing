# Layout Components

## Root Layout
File: `app/layout.tsx`

```tsx
import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import RPAlertSystem from "@/components/RPAlertSystem";
import ToingProvider from "@/components/ToingProvider";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} ${barlowCondensed.variable} ${jetbrainsMono.variable} antialiased`}>
        {children}
        <RPAlertSystem />
        <ToingProvider />
      </body>
    </html>
  );
}
```

## GameHeader
File: `components/GameHeader.tsx`
Sticky top header with logo, hamburger menu, and RP badge.

```tsx
"use client";
export default function GameHeader({ showRP = true }) {
  return (
    <header className="sticky top-0 z-50 w-full h-[64px] bg-white border-b border-[#EEEEEE] px-4 flex items-center justify-between select-none">
      <button className="flex flex-col justify-between w-5 h-3.5 focus:outline-none" aria-label="Menu">
        <span className="w-full h-[2px] bg-[#1A1A1A] rounded"></span>
        <span className="w-full h-[2px] bg-[#1A1A1A] rounded"></span>
        <span className="w-full h-[2px] bg-[#1A1A1A] rounded"></span>
      </button>
      <div className="flex flex-col items-center justify-center">
        <span className="font-display font-black text-[24px] text-zred tracking-tight leading-none">ZOING</span>
        <span className="font-body font-medium text-[12px] text-zgray mt-[-2px] leading-none">by zomato</span>
      </div>
      <div className="min-w-[60px] flex justify-end">
        {showRP && (
          <div className="flex items-center gap-1 px-2.5 py-1.5 rounded-full">
            <Trophy className="w-[18px] h-[18px] text-zred fill-zred" />
            <span className="font-body font-bold text-[15px] text-zred leading-none">{displayedRP}</span>
            <span className="font-body font-medium text-[13px] text-zgray leading-none">RP</span>
          </div>
        )}
      </div>
    </header>
  );
}
```

## BottomNav
File: `components/BottomNav.tsx`
Fixed bottom navigation with 5 items: Home, Levels, RP (center elevated), Messages, Profile.

```tsx
"use client";
export default function BottomNav({ active }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto h-[64px] bg-white border-t border-[#EEEEEE] flex items-center justify-around z-50 select-none shadow-[0_-2px_10px_rgba(0,0,0,0.03)]">
      {/* Home, Levels, RP (center floating red circle), Messages, Profile */}
    </nav>
  );
}
```

## MissionProgress
File: `components/MissionProgress.tsx`
Progress bar strip below header showing level progress.

```tsx
<div className="w-full bg-white border-b border-[#EEEEEE] px-4 py-2 flex items-center gap-2 select-none">
  <span className="font-body font-bold text-[10px] text-zred tracking-[0.1em] uppercase">{label}</span>
  <div className="w-1.5 h-1.5 bg-zred rounded-full"></div>
  <div className="flex-1 mx-2 bg-zborder h-1 rounded-full overflow-hidden">
    <div className="bg-zred h-full rounded-full" style={{width: `${percentage}%`}} />
  </div>
  <span className="font-body text-[12px] text-zmuted shrink-0">{current}/{total}</span>
</div>
```
