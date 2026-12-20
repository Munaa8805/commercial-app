/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#EEF0F3",
        table: "#E1E5EA",
        ink: "#18212C",
        steel: "#5B6675",
        rule: "#CDD3DB",
        signal: { DEFAULT: "#2A3BD1", deep: "#1E2BA3" },
        marker: "#FFE45C",
        alert: "#B42318",
        ok: "#1F7A4D",
      },
      fontFamily: {
        sans: ['"Archivo"', "system-ui", "sans-serif"],
      },
      maxWidth: { page: "84rem" },
    },
  },
  plugins: [],
};
