const colors = require('tailwindcss/colors')

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./public/index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    // Page uses the full screen width up to 1536px, then stays centered
    container: { screens: { wide: '1536px' } },
    extend: {
      colors:{
        // Neutral grays instead of Tailwind's blue-tinted ones
        gray: colors.zinc,
        // Values live in src/index.css (light and dark)
        page: 'rgb(var(--page) / <alpha-value>)',
        alt: 'rgb(var(--alt) / <alpha-value>)',
        card: 'rgb(var(--card) / <alpha-value>)',
        inset: 'rgb(var(--inset) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
        primary: 'rgb(var(--primary) / <alpha-value>)',
        'on-primary': 'rgb(var(--on-primary) / <alpha-value>)',
      },
      fontFamily: {
        apple: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'Oxygen',
          'Ubuntu',
          'Cantarell',
          '"Helvetica Neue"',
          'sans-serif'
        ],
      },
    },
  },
  darkMode: 'class',
  plugins: [],
}
