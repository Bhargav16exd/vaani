export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: "#F8F7E8",
          50: "#FDFCF3",
          100: "#F8F7E8",
          200: "#F1EFD8",
          300: "#E9E6C4",
        },
        ink: {
          950: "#141311",
          900: "#1B1A17",
          700: "#3A3833",
          500: "#6B685F",
          300: "#9C998E",
        },
        lavender: {
          200: "#EDE5FC",
          300: "#DECBFB",
          400: "#CDB4F7",
          500: "#B99CF2",
        },
        peach: {
          300: "#F6C69B",
          400: "#F0A868",
          500: "#EA8F3E",
        },
        sage: {
          400: "#93A889",
          500: "#7C9370",
        },
        rose: {
          300: "#E9B4B0",
          400: "#DE968F",
        },
        blush: {
          300: "#F6C1DC",
          400: "#F0A6CB",
        },
        wine: {
          500: "#7C3548",
          600: "#5F2438",
        },
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.6" },
          "80%, 100%": { transform: "scale(1.6)", opacity: "0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        "pulse-ring": "pulse-ring 1.8s cubic-bezier(0.4,0,0.6,1) infinite",
      },
      boxShadow: {
        sticker: "4px 4px 0 0 #141311",
        "sticker-sm": "3px 3px 0 0 #141311",
      },
    },
  },
  plugins: [],
};
