import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#0f172a",
          sea: "#0d9488",
          sand: "#f5e6c8"
        }
      }
    }
  },
  plugins: []
};

export default config;
