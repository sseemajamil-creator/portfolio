/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
      },
      colors: {
        ink: '#071426',
        panel: '#0c1d33',
        line: '#1d3552',
        accent: '#63d5c3',
        soft: '#a9b9cc',
      },
      boxShadow: {
        glow: '0 0 60px rgba(99, 213, 195, 0.12)',
      },
    },
  },
  plugins: [],
}