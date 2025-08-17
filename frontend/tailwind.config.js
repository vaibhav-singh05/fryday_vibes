/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Forum"', 'serif']
      },
      colors: {
        brand: {
          50: '#fff7e6',
          100: '#ffebbf',
          200: '#ffd980',
          300: '#ffc246',
          400: '#f5b52b',
          500: '#e0a014',
          600: '#b67f0f',
          700: '#8c600b',
          800: '#634307',
          900: '#3b2704'
        },
        accent: {
          50: '#ffe9ec',
          100: '#ffd1d7',
          200: '#f9a8b0',
          300: '#ef6c79',
          400: '#d64252',
          500: '#b1293a',
          600: '#8a1f2d',
          700: '#651821',
          800: '#411015',
          900: '#26090c'
        }
      }
    },
  },
  plugins: [],
}


