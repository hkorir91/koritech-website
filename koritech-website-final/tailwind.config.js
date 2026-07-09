/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#060F26",
          900: "#0A1A3C",
          800: "#10254F",
          700: "#1A3468",
          100: "#DCE4F5",
          50: "#F2F5FC",
        },
        gold: {
          600: "#A8841B",
          500: "#C9A227",
          400: "#DDBC4E",
          100: "#F7EFD3",
        },
        brand: {
          red: "#C8102E",
        },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "ruled-paper":
          "repeating-linear-gradient(to bottom, transparent 0px, transparent 39px, rgba(220,228,245,0.07) 39px, rgba(220,228,245,0.07) 40px)",
        "ruled-paper-light":
          "repeating-linear-gradient(to bottom, transparent 0px, transparent 39px, rgba(10,26,60,0.05) 39px, rgba(10,26,60,0.05) 40px)",
      },
    },
  },
  plugins: [],
};
