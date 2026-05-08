/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // This covers everything inside src
  ],
  theme: {
    extend: {
      colors: {
        travio: {
          orange: '#c84b1e',
          cream: '#faf6ef',
          dark: '#12100e',
          tan: '#7c7265',
        }
      }
    },
  },
  plugins: [],
}