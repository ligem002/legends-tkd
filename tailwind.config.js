/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "rgb(var(--c-ink) / <alpha-value>)",
        "ink-soft": "rgb(var(--c-ink-soft) / <alpha-value>)",
        paper: "rgb(var(--c-paper) / <alpha-value>)",
        "paper-2": "rgb(var(--c-paper-2) / <alpha-value>)",
        surface: "rgb(var(--c-surface) / <alpha-value>)",
        navy: "rgb(var(--c-navy) / <alpha-value>)",
        "navy-l": "rgb(var(--c-navy-l) / <alpha-value>)",
        "navy-d": "rgb(var(--c-navy-d) / <alpha-value>)",
        crimson: "rgb(var(--c-crimson) / <alpha-value>)",
        "crimson-d": "rgb(var(--c-crimson-d) / <alpha-value>)",
        gold: "rgb(var(--c-gold) / <alpha-value>)",
        muted: "rgb(var(--c-muted) / <alpha-value>)",
        cream: "rgb(var(--c-cream) / <alpha-value>)",
        "on-cream": "rgb(var(--c-on-cream) / <alpha-value>)",
      },
      fontFamily: {
        serif: "var(--font-serif)",
        sans: "var(--font-sans)",
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        "spin-slow": { to: { transform: "rotate(360deg)" } },
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        "spin-slow": "spin-slow 40s linear infinite",
        "spin-slower": "spin-slow 60s linear infinite",
      },
    },
  },
  plugins: [],
};