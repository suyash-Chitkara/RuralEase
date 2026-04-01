/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f2f7f2',
          100: '#e1ede1',
          200: '#c5dbc5',
          300: '#9dbf9d',
          400: '#6f9c6f',
          500: '#4d7d4d',
          600: '#3a633a',
          700: '#2d5a27', // Forest Green
          800: '#284128',
          900: '#223822',
          950: '#0f1f0f',
        },
        terracotta: {
          50: '#fbf5f3',
          100: '#f5e8e3',
          200: '#ebcfc6',
          300: '#daa899',
          400: '#c05e3d', // Terracotta
          500: '#ac4d30',
          600: '#943d26',
          700: '#7b3120',
          800: '#662a1d',
          900: '#56261c',
          950: '#2e120c',
        },
        earth: {
          50: '#fdfbf7', // Off-White/Cream
          100: '#f9f5ed',
          200: '#f1e6d4',
          300: '#e5d0b1',
          400: '#d4b387',
          500: '#c59a66',
          600: '#b4814f',
          700: '#966741',
          800: '#7a5439',
          900: '#644733',
          950: '#352419',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'shimmer': 'shimmer 2s infinite linear',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
