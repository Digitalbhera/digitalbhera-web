/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          deep: "#0A1A4A",
          mid: "#0B2A7A",
          card: "#0F1D4A",
          border: "#1E3A8A",
        },
        royal: {
          DEFAULT: "#1D4ED8",
          bright: "#2563EB",
          hover: "#1E40AF",
          soft: "#EEF4FF",
        },
        amberBrand: {
          DEFAULT: "#F59E0B",
          hover: "#D97706",
          soft: "#FEFCE8",
        },
        surface: {
          light: "#F4F7FC",
          white: "#FFFFFF",
        },
      },
      fontFamily: {
        heading: ["Poppins", "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        script: ["Caveat", "cursive"],
      },
      maxWidth: {
        site: "1200px",
      },
      borderRadius: {
        card: "24px",
      },
      boxShadow: {
        soft: "0 10px 35px -10px rgba(10, 26, 74, 0.08)",
        elevated: "0 20px 50px -15px rgba(10, 26, 74, 0.14)",
        glass: "0 18px 40px -12px rgba(2, 6, 23, 0.45)",
        nav: "0 8px 30px -10px rgba(10, 26, 74, 0.12)",
      },
      backgroundImage: {
        "navy-gradient": "linear-gradient(135deg, #0A1A4A 0%, #0B2A7A 100%)",
        "navy-vertical": "linear-gradient(180deg, #0A1A4A 0%, #0B2A7A 100%)",
        "royal-gradient": "linear-gradient(135deg, #1D4ED8 0%, #2563EB 100%)",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(22px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.85", transform: "scale(1.04)" },
        },
      },
      animation: {
        "fade-up": "fadeUp 0.65s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "pulse-soft": "pulseSoft 2.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};