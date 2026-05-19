import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // 明亮美术馆基调：ink=页面冷白底，parchment=主深字，haze/panel=白面，gold=可读深金
        ink: "#f3f4f6",
        haze: "#ffffff",
        panel: "#f8f9fa",
        parchment: "#1b1d23",
        muted: "#6b6f78",
        gold: "#9a7b2e",
        "gold-lt": "#7a5f22",
        finance: "#27795f",
        culture: "#a8542f",
        education: "#39539c",
        politics: "#9c3a54",
        tech: "#3f51a0",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Songti SC", "serif"],
      },
      letterSpacing: {
        widest2: "0.42em",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "pulse-dot": {
          "0%,100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.4", transform: "scale(0.7)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "glow-breathe": {
          "0%,100%": { opacity: "0.45" },
          "50%": { opacity: "0.9" },
        },
      },
      animation: {
        shimmer: "shimmer 2.2s linear infinite",
        "pulse-dot": "pulse-dot 1.1s ease-in-out infinite",
        "fade-up": "fade-up 0.7s cubic-bezier(0.22,1,0.36,1) both",
        "glow-breathe": "glow-breathe 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
