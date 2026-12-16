/** @type {import('tailwindcss').Config} */
// shades of the pink in the logo (#F80060)
const brand = {
  50: "#FFF1F6", 100: "#FFE0EC", 200: "#FFC2D9", 300: "#FF8FB9", 400: "#FB4D92",
  500: "#F80060", 600: "#D60052", 700: "#AE0043", 800: "#870035", 900: "#5C0025",
};

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        rose: brand,
        pink: brand,
        primary: { DEFAULT: brand[600], dark: brand[700] },
        ivory: { DEFAULT: "#FFF8F9", dark: "#FDEDF2" },
        gold: "#B8893B",
      },
      fontFamily: { serif: ['"Cormorant Garamond"', "Georgia", "serif"] },
    },
  },
  plugins: [],
};
