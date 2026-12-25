/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      keyframes: {
        spinSlow: { to: { transform: "rotate(360deg)" } },
      },
      animation: { spinSlow: "spinSlow 18s linear infinite" },
      colors: {
        canvas: "rgb(var(--color-canvas) / <alpha-value>)",
        card: "rgb(var(--color-card) / <alpha-value>)",
        ink: "rgb(var(--color-ink) / <alpha-value>)",
        slate: "rgb(var(--color-slate) / <alpha-value>)",
        line: "rgb(var(--color-line) / <alpha-value>)",
        amber: {
          DEFAULT: "rgb(var(--color-amber) / <alpha-value>)",
          soft: "rgb(var(--color-amber-soft) / <alpha-value>)",
          deep: "rgb(var(--color-amber-deep) / <alpha-value>)",
        },
        charcoal: "rgb(var(--color-charcoal) / <alpha-value>)",
      },
      fontFamily: {
        display: ["Sora", "sans-serif"],
        body: ["Archivo", "sans-serif"],
      },
      boxShadow: {
        card: "var(--shadow-card)",
        lift: "var(--shadow-lift)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};
