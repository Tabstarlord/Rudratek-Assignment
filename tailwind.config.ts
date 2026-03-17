import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        base: {
          950: "#070A12",
          900: "#0B1020",
          800: "#121A2E",
          700: "#1B2640",
          200: "#C9D2F0"
        }
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(120, 119, 198, 0.25), 0 18px 60px rgba(0,0,0,.55)"
      }
    }
  },
  plugins: []
} satisfies Config;

