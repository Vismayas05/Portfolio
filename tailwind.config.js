/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pond: {
          abyss: '#04140E',
          void: '#061C14',
          deep: '#08261B',
          forest: '#0C3526',
          emerald: '#124835',
          moss: '#1A5C44',
          sage: '#5E8C76',
          border: '#1E4D3B',
        },
        gold: {
          DEFAULT: '#D4A853',
          light: '#E7C882',
          muted: '#A6833F',
          warm: '#DF9B4A',
        },
        koi: {
          DEFAULT: '#D95B26',
          light: '#EE7A44',
          amber: '#E89B54',
          deep: '#A83F16',
        },
        softwhite: {
          DEFAULT: '#F2F5F3',
          pure: '#FFFFFF',
          dim: '#D6E2DC',
          muted: '#9AB3A7',
          subtle: '#6A8578',
        },
        sage: {
          DEFAULT: '#B9CCC2',
          light: '#DFECE5',
          muted: '#89A396',
          dark: '#3B594B',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Manrope"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        widest: '.22em',
        mega: '.32em',
      },
    },
  },
  plugins: [],
}
