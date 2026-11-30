/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        tea: {
          50: '#f4f6f1',
          100: '#e5ebd9',
          200: '#cbdab2',
          300: '#aac184',
          400: '#8ba65d',
          500: '#6c8642',
          600: '#536834',
          700: '#41522b',
          800: '#354325',
          900: '#2d3821',
        }
      }
    },
  },
  plugins: [],
}
