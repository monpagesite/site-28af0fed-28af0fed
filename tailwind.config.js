/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#C17B68',
        secondary: '#8B6F5C',
        accent: '#D4A574',
        background: '#FBF8F3',
        surface: '#FFFFFF',
        text: '#2D2420',
        'text-muted': '#6B5D56',
        border: '#E8DED5',
      },
      fontFamily: {
        heading: ['Cormorant Garamond', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tighter: '-0.02em',
      },
      boxShadow: {
        'lg': '0 10px 40px rgba(193, 123, 104, 0.12)',
        'xl': '0 20px 50px rgba(193, 123, 104, 0.15)',
        '2xl': '0 25px 60px rgba(193, 123, 104, 0.18)',
      },
    },
  },
  plugins: [],
}
