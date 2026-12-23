/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./Pages/**/*.{html,js}",
    "./script.js",
    "./Ai/**/*.js"
  ],
  theme: {
    extend: {
      fontFamily: {
        mohave: ["Mohave", "sans-serif"],
        inter: ["Inter", "sans-serif"],
        custom: ["CustomFont", "sans-serif"]
      },
      fontSize: {
        md: "1rem"
      },
      spacing: {
        13: "3.25rem",
        34: "8.5rem",
        54: "13.5rem"
      },
      width: {
        "1/9": "11.111111%",
        "3/7": "42.857143%",
        "4/7": "57.142857%",
        "5/8": "62.5%",
        "3/8": "37.5%"
      },
      transitionDuration: {
        400: "400ms"
      },
      transitionProperty: {
        left: "left"
      }
    }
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
    "pointer-events-auto",
    "scrollbar-y-hide"
  ]
};
