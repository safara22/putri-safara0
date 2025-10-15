/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'playfair': ['Playfair Display', 'serif'],
        'poppins': ['Poppins', 'sans-serif'],
      },
      colors: {
        'pink-soft': '#F8C8DC',
        'purple-gray': '#E6E6FA',
        'green-soft': '#6B8E72',
      },
    },
  },
  plugins: [],
}