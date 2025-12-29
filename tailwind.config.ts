import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#2982BA",
          50: "#E8F4FA",
          100: "#D1E9F5",
          200: "#A3D3EB",
          300: "#75BDE1",
          400: "#47A7D7",
          500: "#2982BA",
          600: "#216895",
          700: "#194E70",
          800: "#10344A",
          900: "#081A25",
        },
        gold: {
          DEFAULT: "#FFAD00",
          50: "#FFF5E0",
          100: "#FFEBC2",
          200: "#FFD785",
          300: "#FFC347",
          400: "#FFAD00",
          500: "#CC8A00",
          600: "#996700",
          700: "#664500",
          800: "#332200",
          900: "#1A1100",
        },
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.5s ease-out",
        "count-up": "countUp 1s ease-out",
        "pulse-soft": "pulseSoft 2s infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        countUp: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.8" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
