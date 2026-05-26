# Shared UI Components

## CTAButton
File: `components/CTAButton.tsx`
Primary action button. Variants: primary (red), secondary (white/border), ghost (text only).

```tsx
"use client";
export default function CTAButton({ label, onClick, variant = "primary", icon, disabled = false }) {
  if (variant === "ghost") {
    return (
      <button className="w-full py-3 text-center text-zred font-body font-medium text-[14px] hover:underline">
        {label}
      </button>
    );
  }
  const isPrimary = variant === "primary";
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      className={clsx(
        "relative w-full h-[52px] rounded-[14px] font-body font-semibold text-[16px] flex items-center justify-center gap-2",
        isPrimary ? "bg-zred text-white" : "bg-white border-[1.5px] border-zdark text-zdark",
      )}
    >
      {icon && <span>{icon}</span>}
      <span>{label}</span>
      {isPrimary && <span className="absolute right-5">&rarr;</span>}
    </motion.button>
  );
}
```

## ObjectiveCard
File: `components/ObjectiveCard.tsx`
Colored card with icon for challenge objectives. Variants: purple, blue, green.

```tsx
<div className="border rounded-[14px] p-4 flex items-start gap-3 bg-[#F0EEFF] border-[#D8D0FF]">
  <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[#D8D0FF] text-zpurple">
    <Target className="w-5 h-5" />
  </div>
  <div className="flex-1">
    <span className="font-body font-bold text-[11px] tracking-wider uppercase text-zpurple">OBJECTIVE</span>
    <div className="font-body text-[14px] text-zdark leading-[1.7]">{children}</div>
  </div>
</div>
```

## RPUpdateCard
File: `components/RPUpdateCard.tsx`
Animated RP change card showing from → to with green shield icon.

```tsx
<div className="bg-white border border-[#EEEEEE] rounded-[14px] p-4 mx-4 flex items-center gap-3">
  <div className="w-8 h-8 text-zgreen bg-[#E8F8EE] rounded-full flex items-center justify-center">
    <Shield className="w-5 h-5 fill-zgreen/10" />
  </div>
  <div>
    <span className="font-body font-bold text-[11px] text-zgreen tracking-wider uppercase">{label}</span>
    <div className="flex items-center gap-2 mt-1">
      <span className="font-display font-bold text-[20px] text-zdark">{from} RP</span>
      <span>&rarr;</span>
      <span className="font-display font-black text-[24px] text-zgreen">{to} RP</span>
    </div>
  </div>
</div>
```

## GameHeader
File: `components/GameHeader.tsx`
See layouts.md for full code.

## BottomNav
File: `components/BottomNav.tsx`
See layouts.md for full code.

## MissionProgress
File: `components/MissionProgress.tsx`
See layouts.md for full code.
