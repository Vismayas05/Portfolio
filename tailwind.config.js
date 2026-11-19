/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        graphite: {
          void: '#050506',
          abyss: '#080809',
          deep: '#0D0D10',
          base: '#131316',
          surface: '#18181C',
          card: '#1F1F24',
          border: '#2A2A30',
        },
        softwhite: {
          DEFAULT: '#F5F5F7',
          pure: '#FFFFFF',
          dim: '#E5E5EA',
          muted: '#A1A1A6',
          subtle: '#6E6E73',
        },
        gold: {
          DEFAULT: '#C4A477',
          light: '#DEC097',
          shimmer: '#E8D3B3',
          dark: '#A68455',
          muted: '#8A6D44',
        },
        silver: {
          DEFAULT: '#C0C5CC',
          light: '#E2E5E9',
          muted: '#8E9297',
          dark: '#4B4F56',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        widest: '.25em',
        mega: '.35em',
        ultra: '.5em',
      },
    },
  },
  plugins: [],
}
