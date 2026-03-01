import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#F5F0E8',
          dark: '#EBE5D9',
        },
        ink: {
          DEFAULT: '#1A1A1A',
          light: '#6B6459',
          muted: '#A39E93',
        },
        paper: '#FDFCFA',
        terracotta: {
          DEFAULT: '#C75B3F',
          light: '#D4806A',
          dark: '#A84832',
        },
        forest: {
          DEFAULT: '#2D6A4F',
          light: '#52B788',
          dark: '#1B4332',
        },
        copper: {
          DEFAULT: '#B87333',
          light: '#D4A574',
          dark: '#8B5E2F',
        },
        slate: {
          DEFAULT: '#2C3E50',
          deep: '#1B2838',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Source Sans 3', 'system-ui', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
      boxShadow: {
        'card': '0 1px 3px rgba(0,0,0,0.04)',
        'card-hover': '0 4px 12px rgba(0,0,0,0.08)',
        'elevated': '0 8px 24px rgba(0,0,0,0.06)',
      },
      borderRadius: {
        'card': '10px',
      },
    },
  },
  plugins: [],
} satisfies Config
