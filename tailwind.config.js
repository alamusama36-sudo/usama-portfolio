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
        base: "#0A1220",
        card: "#111C30",
        ink: "#F1F5F9",
        slate: "#9FB0C8",
        line: "#1E2D47",
        amber: {
          DEFAULT: "#38BDF8",
          soft: "#0F2740",
          deep: "#7DD3FC",
        },
        charcoal: "#0A1220",
      },
      fontFamily: {
        display: ["Sora", "sans-serif"],
        body: ["Archivo", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(0,0,0,0.35), 0 10px 30px -14px rgba(0,0,0,0.6)",
        lift: "0 2px 4px rgba(0,0,0,0.4), 0 24px 48px -18px rgba(0,0,0,0.7)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};
