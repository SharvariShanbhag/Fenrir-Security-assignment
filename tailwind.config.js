/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        apsTeal: "#14E0B8",
        apsDark: "#0E0E0E",
        apsCard: "#FFFFFF",
        apsGray: "#8A8A8A",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};