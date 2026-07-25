/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0C0C0C',
        surface: '#111111',
        card: '#171717',
        primary: '#FFFFFF',
        secondary: '#D7E2EA',
        muted: '#A3A3A3',
        accentBlue: '#4F8CFF',
        accentPurple: '#8B5CF6',
      },
      fontFamily: {
        sans: ['Kanit', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-accent': 'linear-gradient(to right, #4F8CFF, #8B5CF6)',
      }
    },
  },
  plugins: [],
}
