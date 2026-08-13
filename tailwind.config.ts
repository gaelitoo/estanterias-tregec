import type { Config } from "tailwindcss";

// AGC: Paleta industrial (acero + ambar) y animaciones usadas por header, galeria y reveals.
const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        steel: {
          950: "#0e1116",
          900: "#14181f",
          800: "#1c232e",
          700: "#2a3340",
          600: "#3d4a5c",
          400: "#7a8a9e",
          200: "#c5ccd6",
          100: "#e4e7ec",
        },
        ember: {
          DEFAULT: "#e08a2b",
          soft: "#f0b06a",
          deep: "#b86a18",
        },
        concrete: "#cfc9c0",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-body)", "sans-serif"],
      },
      boxShadow: {
        panel: "0 24px 60px -30px rgba(0, 0, 0, 0.9)",
        ember: "0 18px 45px -20px rgba(224, 138, 43, 0.55)",
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fade: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        sweep: {
          "0%": { transform: "scaleX(0)" },
          "100%": { transform: "scaleX(1)" },
        },
        "slide-down": {
          "0%": { opacity: "0", transform: "translateY(-8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "zoom-in": {
          "0%": { opacity: "0", transform: "scale(0.96)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "ken-burns": {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.08)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(1)", opacity: "0.6" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
      },
      animation: {
        rise: "rise 0.8s ease-out both",
        "rise-delay": "rise 0.8s ease-out 0.15s both",
        "rise-delay-2": "rise 0.8s ease-out 0.3s both",
        "rise-delay-3": "rise 0.8s ease-out 0.45s both",
        fade: "fade 1.2s ease-out both",
        sweep: "sweep 0.9s ease-out 0.4s both",
        "slide-down": "slide-down 0.22s ease-out both",
        "zoom-in": "zoom-in 0.25s ease-out both",
        "ken-burns": "ken-burns 18s ease-out both",
        "pulse-ring": "pulse-ring 2.4s ease-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
