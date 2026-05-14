/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Outfit"', 'system-ui', 'sans-serif'],
        display: ['"Outfit"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        canvas: {
          DEFAULT: '#06070b',
          card: '#0a0c12',
          raised: '#0f121a',
        },
        ink: {
          DEFAULT: '#e9ecf4',
          soft: '#a7b0c4',
          faint: '#6b7588',
        },
        accent: {
          DEFAULT: '#8b9bff',
          muted: '#5c6ad6',
          surface: 'rgba(139, 155, 255, 0.12)',
          line: 'rgba(139, 155, 255, 0.35)',
        },
        frost: 'rgba(255, 255, 255, 0.04)',
      },
      boxShadow: {
        lift: '0 24px 80px -32px rgba(0, 0, 0, 0.65)',
        innerline: 'inset 0 1px 0 rgba(255, 255, 255, 0.06)',
        card: '0 18px 60px -28px rgba(3, 5, 12, 0.75)',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
        spring: 'cubic-bezier(0.32, 0.72, 0, 1)',
      },
      keyframes: {
        'pulse-ring': {
          '0%, 100%': { opacity: '0.35', transform: 'scale(1)' },
          '50%': { opacity: '0.9', transform: 'scale(1.04)' },
        },
        drift: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(12px, -18px, 0)' },
        },
        'loader-bar': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(200%)' },
        },
      },
      animation: {
        'pulse-ring': 'pulse-ring 2.6s cubic-bezier(0.32, 0.72, 0, 1) infinite',
        drift: 'drift 14s ease-in-out infinite',
        'loader-bar': 'loader-bar 1.1s cubic-bezier(0.32, 0.72, 0, 1) infinite',
      },
    },
  },
  plugins: [],
}
