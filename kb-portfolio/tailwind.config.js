import colors from 'tailwindcss/colors.js';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      backgroundColor: {
        base: '#080808',
        secondary: '#101010',
        card: '#141414',
        'card-elevated': '#191919',
      },
      ringOffsetColor: {
        base: '#080808',
      },
      colors: {
        void: '#080808',
        surface: '#101010',
        card: '#141414',
        'card-hover': '#1A1A1A',
        ink: {
          primary: '#F5F5F5',
          secondary: '#969696',
          muted: '#666666',
          accent: '#C4C4C4',
        },
        accent: {
          DEFAULT: '#C4C4C4',
          light: '#F5F5F5',
          dim: '#7A7A7A',
        },
        neutral: {
          ...colors.neutral,
        },
      },
      fontFamily: {
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'blink': 'blink 1s step-end infinite',
        'scroll-line': 'scrollLine 2.2s cubic-bezier(0.65, 0, 0.35, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        scrollLine: {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '35%': { opacity: '1' },
          '100%': { transform: 'translateY(100%)', opacity: '0' },
        },
      },
      boxShadow: {
        'surface': '0 1px 0 rgba(255,255,255,0.06), 0 12px 36px rgba(0,0,0,0.65)',
        'surface-hover': '0 1px 0 rgba(255,255,255,0.14), 0 20px 48px rgba(0,0,0,0.8)',
        'subtle-glow': '0 0 60px rgba(255,255,255,0.06)',
      },
    },
  },
  plugins: [],
};
