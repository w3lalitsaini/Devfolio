/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        inter: ["Inter", "sans-serif"],
      },
      colors: {
        primary: "var(--green)",

        base: "var(--text-base)",
        muted: "var(--text-muted)",

        background: "var(--background)",
        surface: "var(--surface)",
        border: "var(--border)",
      },
    },
  },
  plugins: [],
};
