import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#07111f",
        panel: "#0b1728",
        panelSoft: "#102036",
        cyanMed: "#23d6e8",
        blueMed: "#3b82f6",
        greenMed: "#2dd4bf",
        amberMed: "#f59e0b",
        redMed: "#ef4444"
      },
      boxShadow: {
        panel: "0 18px 48px rgba(0, 0, 0, 0.35)",
        glow: "0 0 0 1px rgba(35, 214, 232, 0.2), 0 0 42px rgba(35, 214, 232, 0.12)"
      },
      keyframes: {
        flowDash: {
          "0%": { strokeDashoffset: "120" },
          "100%": { strokeDashoffset: "0" }
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "1" }
        },
        monitorSlide: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-46%)" }
        },
        alertPulse: {
          "0%, 100%": { boxShadow: "0 0 0 rgba(239, 68, 68, 0)" },
          "50%": { boxShadow: "0 0 28px rgba(239, 68, 68, 0.4)" }
        }
      },
      animation: {
        flowDash: "flowDash 2.1s linear infinite",
        pulseSoft: "pulseSoft 2.6s ease-in-out infinite",
        monitorSlide: "monitorSlide 3.5s linear infinite",
        alertPulse: "alertPulse 1.2s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
