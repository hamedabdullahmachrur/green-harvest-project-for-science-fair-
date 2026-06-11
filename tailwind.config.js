/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary:   { DEFAULT: '#2E7D32', dark: '#1B5E20', light: '#4CAF50' },
        secondary: { DEFAULT: '#66BB6A' },
        accent:    { DEFAULT: '#FBC02D', dark: '#F9A825' },
        surface:   { DEFAULT: '#F8FFF8' },
        ink:       { DEFAULT: '#1B1B1B', muted: '#5A7A5C', border: '#D8EDD8' },
      },
      fontFamily: {
        sans: ['Inter', 'Hind Siliguri', 'sans-serif'],
        heading: ['Poppins', 'Hind Siliguri', 'sans-serif'],
      },
      boxShadow: {
        card:        '0 4px 24px rgba(0,0,0,0.07)',
        'card-hover':'0 12px 40px rgba(46,125,50,0.15)',
        green:       '0 4px 20px rgba(46,125,50,0.3)',
        'green-lg':  '0 8px 28px rgba(46,125,50,0.4)',
      },
    },
  },
  plugins: [],
}
