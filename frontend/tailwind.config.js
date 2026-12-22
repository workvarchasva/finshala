/** @type {import('tailwindcss').Config} */
export default {
  blocklist: ["overline"],
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      screens: {
        "3xl": "1800px",
      },
      fontFamily: {
        sans: ["Manrope", "Inter", "system-ui", "sans-serif"],
      },
      colors: {
        forest: "#0D3A57",
        pine: "#12496B",
        mint: { DEFAULT: "#35A9D6", dark: "#1E8FBE", soft: "#8FD4EF" },
        mintlight: "#C3E9F8",
        cream: "#EDF7FC",
        ink: "#0E3248",
        sage: "#7E9AAB",
        foam: "#A9C7D8",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        border: "hsl(var(--border))",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "pulse-dot": {
          "0%,100%": { opacity: 1, transform: "scale(1)" },
          "50%": { opacity: 0.45, transform: "scale(0.8)" },
        },
      },
      animation: {
        "pulse-dot": "pulse-dot 1.6s ease-in-out infinite",
      },
    },
  },
};
