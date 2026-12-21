/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F3EFE9',
        sand: '#E9E2D8',
        stone: '#D8D0C4',
        ink: '#211D19',
        charcoal: '#3A352F',
        taupe: '#8C8175',
        mist: '#FAF8F4',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Jost"', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.35em',
      },
    },
  },
  plugins: [],
}
