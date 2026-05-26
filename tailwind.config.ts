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
