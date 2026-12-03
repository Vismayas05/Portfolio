/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sapphire: {
          abyss: '#031022',
          void: '#051730',
          deep: '#072242',
          base: '#0A2B52',
          surface: '#0E3663',
          card: '#092446',
          border: '#1D4D7C',
        },
        aqua: {
          DEFAULT: '#38BDF8',
          crystal: '#7CE8FF',
          shimmer: '#B5F3FF',
          deep: '#0EA5E9',
        },
        turquoise: {
          DEFAULT: '#2DD4BF',
          deep: '#14B8A6',
          glow: '#5EEAD4',
        },
        guppy: {
          DEFAULT: '#FF6B1A',
          light: '#FF9248',
          amber: '#FFB878',
          deep: '#E04E08',
        },
        softwhite: {
          DEFAULT: '#F4F8FC',
          pure: '#FFFFFF',
          dim: '#DFECF8',
          muted: '#9FB8D1',
          subtle: '#6A88A6',
        },
        silver: {
          DEFAULT: '#C4D4E4',
          light: '#E3EDF7',
          muted: '#8FA8C2',
          dark: '#3D5B78',
        },
      },
      fontFamily: {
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
