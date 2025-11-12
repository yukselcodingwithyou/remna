import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#a8d0e6",
        "background-light": "#f6f7f8",
        "background-dark": "#131b1f",
        "splash-bg": "#F7F5F2",
        "logo-icon": "#A9A9A9",
        "animation-accent": "#FADAB4",
        "pastel-peach": "#FFD7C2",
        "pastel-sage": "#C7E5C8",
        "pastel-coral": "#FFB3AB",
        "text-primary": "#2E3A2F",
        "text-secondary": "#6B6B6B",
      },
      fontFamily: {
        "display": ["Inter", "sans-serif"],
        "poppins": ["Poppins", "sans-serif"]
      },
      borderRadius: {
        "DEFAULT": "0.5rem",
        "lg": "1rem",
        "xl": "1.5rem",
        "full": "9999px"
      },
      keyframes: {
        gentleGlow: {
          '0%, 100%': {
            boxShadow: '0 0 15px 5px rgba(250, 218, 180, 0.2), 0 0 30px 15px rgba(250, 218, 180, 0.1)',
            opacity: '0.8'
          },
          '50%': {
            boxShadow: '0 0 25px 10px rgba(250, 218, 180, 0.4), 0 0 50px 25px rgba(250, 218, 180, 0.2)',
            opacity: '1'
          },
        }
      },
      animation: {
        gentleGlow: 'gentleGlow 4s ease-in-out infinite',
      }
    },
  },
  plugins: [],
};
export default config;
