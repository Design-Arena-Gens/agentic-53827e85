/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        pastel: {
          pink: '#F8BBD0',
          purple: '#E1BEE7',
          blue: '#BBDEFB',
          cream: '#FFF8E1',
          peach: '#FFCCBC',
        },
      },
      fontFamily: {
        sans: ['Open Sans', 'sans-serif'],
      },
      spacing: {
        '8': '8px',
        '16': '16px',
        '24': '24px',
        '32': '32px',
        '40': '40px',
        '48': '48px',
      },
    },
  },
  plugins: [],
}
