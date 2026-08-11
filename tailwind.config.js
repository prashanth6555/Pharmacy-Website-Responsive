/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        pine: {
          50: "#EAF4F1",
          100: "#CFE6DE",
          200: "#9FCDBD",
          300: "#6FB49C",
          400: "#3E9B7B",
          500: "#0F6B5C",
          600: "#0C5A4D",
          700: "#0A4A40",
          800: "#073A33",
          900: "#052A26",
        },
        mint: {
          50: "#F5FAF8",
          100: "#F1F7F4",
        },
        coral: {
          400: "#FF9478",
          500: "#FF7A59",
          600: "#E85F3E",
        },
        ink: {
          900: "#14231F",
          700: "#2B3B36",
          500: "#5B6D68",
          300: "#93A29D",
        },
        gold: "#F5A623",
      },
      fontFamily: {
        display: ["Sora", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
      boxShadow: {
        card: "0 2px 10px rgba(7, 58, 51, 0.06)",
        cardHover: "0 12px 28px rgba(7, 58, 51, 0.14)",
        pop: "0 20px 45px rgba(7, 58, 51, 0.18)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      keyframes: {
        dashMove: {
          "0%": { strokeDashoffset: "1000" },
          "100%": { strokeDashoffset: "0" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        dashMove: "dashMove 3.5s linear infinite",
        floatSlow: "floatSlow 5s ease-in-out infinite",
        fadeUp: "fadeUp 0.6s ease-out both",
      },
    },
  },
  plugins: [],
};
