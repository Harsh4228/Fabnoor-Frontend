/** @type {import('tailwindcss').Config} */
const brand = {
  50: "#FDF2F6", 100: "#FBE3EC", 200: "#F6C3D6", 300: "#EE93B4", 400: "#E45A8C",
  500: "#C81D5E", 600: "#AB154F", 700: "#8C1141", 800: "#6E1423", 900: "#4E0E19",
};

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        rose: brand,
        pink: brand,
        maroon: { DEFAULT: "#6E1423", dark: "#4E0E19" },
        ivory: { DEFAULT: "#FBF6EE", dark: "#F3EADC" },
        gold: "#B8893B",
      },
      fontFamily: { serif: ['"Cormorant Garamond"', "Georgia", "serif"] },
    },
  },
  plugins: [],
};
