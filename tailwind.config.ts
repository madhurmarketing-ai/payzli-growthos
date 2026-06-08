import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#090c2c",
        midnight: "#10133a",
        panel: "#151946",
        payzliBlue: "#2c84f4",
        payzliCyan: "#22d3ee",
        payzliOrange: "#ff7b39",
        payzliGold: "#ffc857"
      },
      boxShadow: {
        glow: "0 0 48px rgba(34, 211, 238, 0.18)",
        orange: "0 18px 54px rgba(255, 123, 57, 0.26)"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" }
        },
        pulseLine: {
          "0%": { width: "0%", opacity: "0.4" },
          "70%": { width: "100%", opacity: "1" },
          "100%": { width: "100%", opacity: "0.45" }
        },
        scan: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" }
        }
      },
      animation: {
        float: "float 5s ease-in-out infinite",
        pulseLine: "pulseLine 2.8s ease-in-out infinite",
        scan: "scan 2.4s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
