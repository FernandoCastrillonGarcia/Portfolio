import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0d0d0d",
        "bg-cool": "#0c0f12",
        "bg-warm": "#110e0c",
        surface: "#161616",
        accent: "#CC2936",
        "accent-cool": "#4DB8E8",
        "accent-warm": "#E8A23A",
        success: "#3FB97A",
        offwhite: "#E8E8E8",
        muted: "#888888",
        border: "#2a2a2a",
        "badge-bg": "#1a1a1a",
      },
      fontFamily: {
        serif: ["var(--font-jetbrains)", "JetBrains Mono", "monospace"],
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "JetBrains Mono", "monospace"],
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "drift": "drift 14s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        drift: {
          "0%, 100%": { transform: "translate(0,0)" },
          "50%": { transform: "translate(-12px,-8px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
