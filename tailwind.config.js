/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#070A0E',
          900: '#0C1118',
          850: '#111822',
          800: '#161F2C',
          700: '#223044',
        },
        brass: {
          200: '#F5E4B8',
          300: '#E9CA7A',
          400: '#D4A84E',
          500: '#B8892F',
          600: '#8E651E',
        },
        jade: {
          300: '#6EE7B7',
          400: '#34D399',
          500: '#10B981',
          950: '#052E22',
        }
      },
      fontFamily: {
        sans: ['Be Vietnam Pro', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        'tactical': '0 16px 40px -16px rgba(0, 0, 0, 0.75)',
        'brass-glow': '0 0 28px -8px rgba(212, 168, 78, 0.35)',
      }
    },
  },
  plugins: [],
};
