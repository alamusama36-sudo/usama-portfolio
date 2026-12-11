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
        canvas: "#0B100E",
        card: "#121916",
        ink: "#F2F4EE",
        slate: "#9CA8A1",
        line: "#27332D",
        amber: {
          DEFAULT: "#C2EF85",
          soft: "#202C23",
          deep: "#C2EF85",
        },
        charcoal: "#0B100E",
      },
      fontFamily: {
        display: ["Sora", "sans-serif"],
        body: ["Archivo", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(0,0,0,0.35), 0 12px 30px -18px rgba(0,0,0,0.8)",
        lift: "0 2px 4px rgba(0,0,0,0.4), 0 24px 48px -18px rgba(0,0,0,0.75)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};
