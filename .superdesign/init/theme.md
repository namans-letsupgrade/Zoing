# Theme

## Framework
- Next.js 14 (App Router)
- React 18
- Tailwind CSS
- Framer Motion for animations
- GSAP for imperative animations

## Tailwind Config

```ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        zred: '#FF3008',
        'zred-light': '#FFF0EE',
        'zred-bg': '#FFF8F5',
        zdark: '#1A1A1A',
        zgray: '#666666',
        zmuted: '#999999',
        zborder: '#EEEEEE',
        zsurface: '#FFFFFF',
        zgreen: '#1A7A3A',
        'zgreen-bg': '#F0FFF4',
        zyellow: '#D4900A',
        'zyellow-bg': '#FFFBEE',
        zpurple: '#5B4FCF',
        'zpurple-bg': '#F0EEFF',
        zblue: '#1A5CB5',
        'zblue-bg': '#EEF3FF',
      },
      fontFamily: {
        display: ['var(--font-barlow)', 'Barlow Condensed', 'sans-serif'],
        body: ['var(--font-dm-sans)', 'DM Sans', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};
export default config;
```

## globals.css

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

* {
  -webkit-tap-highlight-color: transparent;
}

html {
  overscroll-behavior: none;
}

body {
  font-family: 'DM Sans', sans-serif;
  background: #FFF8F5;
  max-width: 430px;
  margin: 0 auto;
  padding-bottom: env(safe-area-inset-bottom);
}

.font-display {
  font-family: 'Barlow Condensed', sans-serif;
}

@keyframes botFloat {
  0% { transform: translateY(-6px); }
  50% { transform: translateY(0); }
  100% { transform: translateY(-6px); }
}
.animate-botFloat {
  animation: botFloat 2s ease-in-out infinite;
}
```

## Color Palette Summary
- Primary Red: `#FF3008` (zred) — brand color, CTAs, logo
- Dark: `#1A1A1A` (zdark) — text, headings
- Gray: `#666666` (zgray) — secondary text
- Muted: `#999999` (zmuted) — placeholder, disabled
- Border: `#EEEEEE` (zborder)
- Background: `#FFF8F5` (zred-bg) — warm off-white
- Green: `#1A7A3A` (zgreen) — success
- Purple: `#5B4FCF` (zpurple) — objectives/missions
- Blue: `#1A5CB5` (zblue) — info

## Typography
- Display / Headers: `Barlow Condensed` (font-display), weights 700/800/900
- Body: `DM Sans` (font-body), weights 400/500/600/700
- Mono: `JetBrains Mono` (font-mono)

## Layout
- Max width: 430px (mobile-first, centered)
- Mobile app design
