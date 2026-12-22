/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./Pages/**/*.{html,js}",
    "./script.js",
    "./Ai/**/*.js"
  ],
  theme: {
    extend: {}
  },
  plugins: [],
  safelist: [
    "hidden",
    "flex",
    "opacity-0",
    "opacity-100",
    "translate-x-full",
    "translate-x-0",
    "pointer-events-none",
    "pointer-events-auto"
  ]
};
