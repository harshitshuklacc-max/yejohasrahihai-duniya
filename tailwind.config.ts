import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#0a1628", light: "#0f2744", dark: "#050d18" },
        midnight: "#0d1b2a",
        accent: { cyan: "#4fc3f7", blue: "#64b5f6" },
      },
      backgroundImage: {
        "gradient-premium": "linear-gradient(135deg, #050d18 0%, #0a1628 50%, #0f2744 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
