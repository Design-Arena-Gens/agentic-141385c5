import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#04040a",
        surface: "#0d0d1a",
        accent: {
          blue: "#4ad7ff",
          purple: "#9b66ff",
          pink: "#ff7ad6"
        }
      },
      fontFamily: {
        sans: ["'Inter'", "system-ui", "sans-serif"],
        display: ["'Space Grotesk'", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 40px rgba(74, 215, 255, 0.45)"
      },
      backgroundImage: {
        "grid-pattern":
          "radial-gradient(circle at 1px 1px, rgba(154, 118, 255, 0.2) 1px, transparent 0)"
      }
    }
  },
  plugins: []
};

export default config;
