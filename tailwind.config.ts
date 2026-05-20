import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "Segoe UI", "sans-serif"],
        mono: ["JetBrains Mono", "SFMono-Regular", "Consolas", "monospace"]
      },
      colors: {
        ink: "#050608",
        panel: "#111317",
        mist: "#F5F7FB",
        line: "rgba(148, 163, 184, 0.22)",
        gain: "#11C884",
        loss: "#FF5470",
        signal: "#43B5F4",
        caution: "#F6B84B"
      },
      boxShadow: {
        glow: "0 24px 80px rgba(17, 200, 132, 0.14)"
      }
    }
  },
  plugins: []
};

export default config;
