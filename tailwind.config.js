/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: '#F4EBDD',
          light: '#FAF6EE',
          dark: '#E2D4C1',
          muted: '#C8B8A2',
        },
        espresso: {
          DEFAULT: '#34251F',
          light: '#4E3830',
          dark: '#211713',
          deep: '#150E0C',
          abyss: '#0D0807',
        },
        gold: {
          DEFAULT: '#C4A477',
          light: '#DEC097',
          dark: '#A68455',
          shimmer: '#E8D3B3',
        },
        bronze: {
          DEFAULT: '#9B7560',
          light: '#B28C76',
          dark: '#7D5C4A',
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
      },
      animation: {
        'spin-slow': 'spin 30s linear infinite',
        'pulse-subtle': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
}
