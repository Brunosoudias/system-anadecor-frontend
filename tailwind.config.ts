import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        brand: {
          surface: "#FDFBF9",
          brown: {
            DEFAULT: "#7B5C4E",
            dark: "#6A4E42",
            light: "#9A7B6E",
          },
          gold: {
            DEFAULT: "#C5A04D",
            dark: "#A8873F",
            light: "#D4B56A",
          },
          text: {
            DEFAULT: "#332D2B",
            muted: "#6B635F",
          },
          footer: "#EAE7E4",
          primary: {
            DEFAULT: "#E7B1A1",
            50: "#FDF6F4",
            100: "#FAEBE6",
            200: "#F5D6CD",
            300: "#EFC1B4",
            400: "#E7B1A1",
            500: "#D99584",
            600: "#C97A66",
            700: "#A85F4D",
            800: "#874C3E",
            900: "#6B3F34",
            950: "#4A2B23",
          },
          secondary: {
            DEFAULT: "#D4AF37",
            50: "#FBF8EB",
            100: "#F5EFD0",
            200: "#EBDEA1",
            300: "#E0CD72",
            400: "#D4AF37",
            500: "#B8952E",
            600: "#947625",
            700: "#6F581C",
            800: "#4F3F14",
            900: "#352B0E",
            950: "#1F1908",
          },
          neutral: {
            DEFAULT: "#1A1A1A",
            50: "#F6F6F6",
            100: "#E7E7E7",
            200: "#D1D1D1",
            300: "#B0B0B0",
            400: "#888888",
            500: "#6D6D6D",
            600: "#5D5D5D",
            700: "#4F4F4F",
            800: "#3D3D3D",
            900: "#2A2A2A",
            950: "#1A1A1A",
          },
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 24px rgba(51, 45, 43, 0.08)",
      },
    },
  },
  plugins: [],
};
export default config;
