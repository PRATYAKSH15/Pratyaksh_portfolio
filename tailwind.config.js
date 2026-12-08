/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        canvas: "#08090B",
        "canvas-secondary": "#0D0F13",
        surface: "#12151B",
        card: "#141820",
        "text-primary": "#F5F7FA",
        "text-secondary": "#9299A6",
        "text-muted": "#656D7A",
        accent: {
          violet: "#8B7CFF",
          cyan: "#55D6E8",
        },
      },
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        display: ["Space Grotesk", "Inter", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      screens: {
        xs: "450px",
      },
      boxShadow: {
        surface: "0 1px 0 0 rgba(255, 255, 255, 0.04) inset, 0 20px 40px -24px rgba(0, 0, 0, 0.7)",
        "card-hover": "0 1px 0 0 rgba(255, 255, 255, 0.07) inset, 0 24px 48px -20px rgba(0, 0, 0, 0.8)",
        modal: "0 24px 80px -12px rgba(0, 0, 0, 0.85), 0 0 0 1px rgba(255, 255, 255, 0.08)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        pulseSubtle: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.55" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        "pulse-subtle": "pulseSubtle 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
