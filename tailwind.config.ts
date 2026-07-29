import type { Config } from "tailwindcss";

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
      },
      animation: {
        rise: "rise 0.8s ease-out both",
        "rise-delay": "rise 0.8s ease-out 0.15s both",
        "rise-delay-2": "rise 0.8s ease-out 0.3s both",
        fade: "fade 1.2s ease-out both",
        sweep: "sweep 0.9s ease-out 0.4s both",
      },
    },
  },
  plugins: [],
};
export default config;
