import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#000000",
        charcoal: "#0a0a0a",
        graphite: "#111111",
        panel: "#151515",
        panel2: "#1b1b1d",
        ink: "#ffffff",
        mist: "#b2b7c0",
        muted: "#777d87",
        red: "#8f111c",
        redBright: "#c3172d",
        blue: "#2563ff",
        blueBright: "#5c8dff",
        line: "rgba(255,255,255,0.08)"
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"]
      },
      backgroundImage: {
        "red-radial": "radial-gradient(circle at top, rgba(195, 23, 45, 0.18), transparent 42%)",
        "blue-radial": "radial-gradient(circle at top, rgba(37, 99, 255, 0.16), transparent 38%)",
        "ink-grid": "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
        "panel-sheen": "linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.01))"
      },
      boxShadow: {
        "glow-red": "0 18px 60px rgba(195, 23, 45, 0.18)",
        "glow-blue": "0 18px 60px rgba(37, 99, 255, 0.16)",
        panel: "0 24px 80px rgba(0, 0, 0, 0.45)"
      },
      maxWidth: {
        "8xl": "90rem"
      }
    }
  },
  plugins: []
};

export default config;
