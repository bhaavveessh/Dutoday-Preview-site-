import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          yellow: "#FAC301",
          pink: "#F50057"
        }
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(90deg, #FAC301 0%, #F50057 100%)"
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.15)"
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem"
      }
    }
  },
  plugins: []
};
export default config;
